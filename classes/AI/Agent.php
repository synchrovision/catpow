<?php
namespace Catpow\AI;

use Catpow\CP;
use WordPress\AiClient\Messages\DTO\Message;
use WordPress\AiClient\Messages\DTO\MessagePart;
use WordPress\AiClient\Messages\DTO\UserMessage;
use WordPress\AiClient\Results\DTO\GenerativeAiResult;
use WordPress\AiClient\Tools\DTO\WebSearch;
use WP_AI_Client_Ability_Function_Resolver;
use WP_AI_Client_Prompt_Builder;
use WP_Error;

class Agent {
    private const MAX_ABILITY_ROUNDS = 10;

    public readonly string $name;
    public readonly  ?string $instruction;
    public readonly  array $settings;
    public readonly  ?string $data_path;
    public readonly  array $abilities;

    private WP_AI_Client_Ability_Function_Resolver $resolver;

    public function __construct(array $settings,array $params=[]) {
        $this->name = $settings['name'] ?? uniqid('cpai-agent-');
        $this->instruction = $settings['instruction'] ?? null;
        $this->settings = $settings;
        $this->data_path = $params['data_path'] ?? null;
        $abilities = [];
        foreach(array_values(array_filter($settings['abilities'] ?? [])) as $ability_name){
            if(substr($ability_name,-3)==='--*'){
                foreach(wp_get_abilities([
                    'namespace'=>'catpow',
                    'category'=>substr($ability_name,0,-3)
                ]) as $ability){
                    $abilities[]=$ability->get_name();
                }
            }
            else{
                $abilities[]=$ability_name;
            }
        }
        $this->abilities = $abilities;
        $this->resolver = new WP_AI_Client_Ability_Function_Resolver(...$this->abilities);
    }

    public static function get(string $name, array $params = []): self|WP_Error {
        $settings_path = CP::get_file_path("agents/{$name}/settings.json");
        if (empty($settings_path)) {
            return new WP_Error('catpow_agent_not_found', "Agent {$name} was not found.");
        }

        $settings = wp_json_file_decode($settings_path, ['associative' => true]);
        if (!is_array($settings)) {
            return new WP_Error('catpow_agent_invalid_settings', "Could not load settings for agent {$name}.");
        }

        $settings['name'] = $name;
        $instructions_path = CP::get_file_path("agents/{$name}/AGENTS.md");
        if ($instructions_path) {
            $instruction = file_get_contents($instructions_path);
            if ($instruction !== false) {
                $settings['instruction'] = $instruction;
            }
        }

        return new self($settings, $params);
    }
    public static function get_agents(){
        $agents=[];
        foreach(CP::glob('agents/*/settings.json') as $settings_file){
            $name=basename(dirname($settings_file));
            $skills=[];
            foreach(CP::glob("agents/{$name}/skills/*/SKILL.md") as $skill_file){
                $skill_name=basename(dirname($skill_file));
                $skills[]=[
                    'name'=>$skill_name,
                    'settings'=>self::read_skill_json($name,$skill_name,'settings'),
                    'params'=>self::read_skill_json($name,$skill_name,'params'),
                ];
            }
            $agents[]=[
                'name'=>$name,
                'settings'=>wp_json_file_decode($settings_file),
                'skills'=>$skills
            ];
        }
        return $agents;
    }

    private static function read_skill_json(string $agent,string $skill,string $file,bool $associative=false): object|array|null {
        $path = CP::get_file_path("agents/{$agent}/skills/{$skill}/{$file}.json");
        if (!$path) {
            return null;
        }
        $data = wp_json_file_decode($path, ['associative' => $associative]);
        return is_object($data) || is_array($data) ? $data : null;
    }

    public function prompt(string $prompt): WP_AI_Client_Prompt_Builder {
        return $this->get_prompt_builder()->with_text($prompt)->with_history(...$this->get_history());
    }
    public function get_skill_settings(string $skill): array {
        return self::read_skill_json($this->name,$skill,'settings',true) ?? [];
    }
    public function skill(string $skill,array $params = []): GenerativeAiResult|WP_Error {
        $skill_path=CP::get_file_path("agents/{$this->name}/skills/{$skill}/SKILL.md");
        if(empty($skill_path)){
            return new WP_Error('catpow_agent_invalid_skill', "Could not load skill {$skill} from agent {$this->name}.");
        }
        $skill_text=file_get_contents($skill_path);
        if ($skill_text === false) {
            return new WP_Error('catpow_agent_invalid_skill', "Could not read skill {$skill} from agent {$this->name}.");
        }
        $settings=$this->get_skill_settings($skill);
        $skill_params=self::read_skill_json($this->name,$skill,'params',true);
        $skill_text=trim(preg_replace('/\A---\h*\R.*?^---\h*(?:\R|\z)/ms','',$skill_text));
        if(!empty($skill_params)){
            $skill_text=preg_replace_callback(
                '/\{%\s*(\w+)\s*%\}/',
                fn($m)=>(string)($params[$m[1]]??$skill_params['properties'][$m[1]]['default']??''),
                $skill_text
            );
        }
        return $this->generate($skill_text,$settings);
    }

    private function get_prompt_builder(?array $settings = null): WP_AI_Client_Prompt_Builder {
        $settings=$settings??$this->settings;
        $builder = wp_ai_client_prompt();
        if (!empty($this->instruction)) {
            $builder->using_system_instruction($this->instruction);
        }
        if (!empty($this->abilities)) {
            $builder->using_abilities(...$this->abilities);
        }
        if (isset($settings['temperature'])) {
            $builder->using_temperature($settings['temperature']);
        }
        if (isset($settings['maxTokens'])) {
            $builder->using_max_tokens($settings['maxTokens']);
        }
        if (!empty($settings['webSearch'])) {
            $builder->using_web_search(new WebSearch($settings['allowedDomains'] ?? []));
        }
        if (($settings['output'] ?? null) === 'json') {
            $builder->as_json_response($settings['schema']);
        }
        return $builder;
    }

    public function generate(string $prompt,?array $settings = null): GenerativeAiResult|WP_Error {
        $settings = array_replace($this->settings, $settings ?? []);
        $output = $settings['output'] ?? 'text';
        $mime_type = match ($output) {
            'image' => 'image/webp',
            'video' => 'video/mp4',
            'speech' => 'audio/mpeg',
            default => null,
        };
        if ($mime_type !== null) {
            if ($this->abilities !== []) {
                $instruction = match ($output) {
                    'image' => 'Return only a self-contained prompt for the image generator.',
                    'video' => 'Return only a self-contained prompt for the video generator.',
                    'speech' => 'Return only the words to be spoken, in the language requested or implied by the request. Preserve verbatim text when the user asks for it to be read aloud.',
                };
                $preparation = $this->generate_text(
                    "Prepare the input for {$output} generation. Use the available abilities when the request depends on data they can retrieve. Ground the input in the returned data. {$instruction}\n\nUser request:\n{$prompt}",
                    array_replace($settings, ['output' => 'text']),
                    false
                );
                if (is_wp_error($preparation)) {
                    return $preparation;
                }
                $prompt = $preparation->toTexts()[0] ?? '';
                if (trim($prompt) === '') {
                    return new WP_Error('catpow_agent_empty_media_prompt', 'The model returned no input for media generation.');
                }
            }
            $builder = wp_ai_client_prompt($prompt)->as_output_mime_type($settings['mimeType'] ?? $mime_type);
            return match ($output) {
                'image' => $builder->generate_image_result(),
                'video' => $builder->generate_video_result(),
                'speech' => $builder->convert_text_to_speech_result(),
            };
        }

        return $this->generate_text($prompt, $settings);
    }

    private function generate_text(string $prompt, array $settings, bool $save_history = true): GenerativeAiResult|WP_Error {
        $history = $this->get_history();
        $turn = [new UserMessage([new MessagePart($prompt)])];

        for ($round = 0; ; $round++) {
            $builder = $this->get_prompt_builder($settings)->with_history(...$history, ...$turn);
            $result = $builder->generate_text_result();
            if (is_wp_error($result)) {
                return $result;
            }

            $candidate = $result->getCandidates()[0] ?? null;
            if ($candidate === null) {
                return new WP_Error('catpow_agent_no_candidate', 'The model returned no candidate.');
            }

            $message = $candidate->getMessage();
            $turn[] = $message;
            if (!$this->has_ability_calls($message)) {
                if ($save_history) {
                    $this->add_history(...$turn);
                }
                return $result;
            }
            if ($round >= self::MAX_ABILITY_ROUNDS) {
                return new WP_Error('catpow_agent_ability_limit', 'The model exceeded the ability call limit.');
            }

            $turn[] = $this->execute_abilities($message);
        }
    }

    public function has_ability_calls(Message $message): bool {
        return $this->resolver->has_ability_calls($message);
    }

    public function execute_abilities(Message $message): Message {
        return $this->resolver->execute_abilities($message);
    }

    public function get_history_id(): string {
        $id = $this->name . '-' . get_current_user_id();
        if (!empty($this->data_path)) {
            $id .= '-' . $this->data_path;
        }
        return $id;
    }

    /** @return list<Message> */
    public function get_history(): array {
        $id = $this->get_history_id();
        $history = $this->settings['history'] ?? null;
        if ($history === 'session') {
            $messages = $this->with_session(static fn() => $_SESSION[$id] ?? []);
        } elseif ($history === 'permanent') {
            $messages = get_option($id, []);
        } else {
            return [];
        }

        return array_map(
            static fn($message) => $message instanceof Message ? $message : Message::fromArray($message),
            $messages
        );
    }

    public function add_history(Message ...$messages): void {
        if (empty($messages)) {
            return;
        }

        $id = $this->get_history_id();
        $history = $this->settings['history'] ?? null;
        if ($history === 'session') {
            $this->with_session(static function () use ($id, $messages) {
                $_SESSION[$id] = array_merge($_SESSION[$id] ?? [], self::serialize_messages($messages));
                return [];
            });
        } elseif ($history === 'permanent') {
            update_option($id, array_merge(get_option($id, []), self::serialize_messages($messages)), false);
        }
    }

    private static function serialize_messages(array $messages): array {
        return array_map(static fn(Message $message) => $message->toArray(), $messages);
    }

    private function with_session(callable $callback): array {
        if (session_status() === PHP_SESSION_ACTIVE) {
            return $callback();
        }

        if (!session_start()) {
            return [];
        }

        try {
            return $callback();
        } finally {
            session_write_close();
        }
    }
}
