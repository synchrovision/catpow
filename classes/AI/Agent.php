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

    private string $name;
    private string $instruction;
    private array $settings;
    private string $data_path;

    private WP_AI_Client_Ability_Function_Resolver $resolver;

    public function __construct(array $settings,array $params=[]) {
        $this->name = $settings['name'] ?? uniqid('cpai-agent-');
        $this->instruction = $settings['instruction'] ?? null;
        $this->settings = $settings;
        $this->data_path = $params['data_path'] ?? null;
        $this->abilities = [];
        foreach(array_values(array_filter($settings['abilities'] ?? [])) as $ability_name){
            if(substr($ability_name,-3)==='--*'){
                foreach(wp_get_abilities([
                    'namespace'=>'catpow',
                    'category'=>substr($ability_name,0,-3)
                ]) as $ability){
                    $this->abilities[]=$ability->name;
                }
            }
            else{
                $this->abilities[]=$ability_name;
            }
        }
        $this->resolver = new WP_AI_Client_Ability_Function_Resolver(...$this->$settings['abilities']);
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

    public function prompt(string $prompt): WP_AI_Client_Prompt_Builder {
        return $this->get_prompt_builder()->with_text($prompt)->with_history(...$this->get_history());
    }
    public function skill(string $skill,array $params = []): GenerativeAiResult|WP_Error {
        $skill_path=CP::get_file_path("agents/{$this->name}/skills/{$skill}/SKILL.md");
        if(empty($skill_path)){
            return new WP_Error('catpow_agent_invalid_skill', "Could not load skill {$skill} from agent {$name}.");
        }
        $settings=wp_json_file_decode(
            CP::get_file_path("agents/{$this->name}/skills/{$skill}/settings.json"),
            ['associative' => true]
        );
        $skill_text=file_get_contents($skill_path);
        $skill_params=wp_json_file_decode(
            CP::get_file_path("agents/{$this->name}/skills/{$skill}/params.json"),
            ['associative' => true]
        );
        if(!empty($skill_params)){
            $skill_text=preg_replace_callback(
                '/{% (?P<key>\w+} %}/',
                fn($m)=>$params[$m[1]]??$skill_params['properties'][$m[1]]['default']??'',
                $skill_text
            );
        }
        return $this->generate($skill_text,$settings);
    }

    private function get_prompt_builder(?array $settings = null): WP_AI_Client_Prompt_Builder {
        $settings=empty($settings)?$this->settings:array_merge($this->$settings,$settings);
        $builder = wp_ai_client_prompt();
        if (!empty($this->instruction)) {
            $builder->using_system_instruction($this->instruction);
        }
        if (!empty($this->abilities)) {
            $builder->using_abilities(...$this->abilities);
        }
        if($settings['temperature']){
            $builder->using_temperature($settings['temperature']);
        }
        if ($settings['maxTokens'] !== null) {
            $builder->using_max_tokens($settings['maxTokens']);
        }
        if ($settings['webSearch']) {
            $builder->using_web_search(new WebSearch($settings['allowedDomains']));
        }
        switch ($settings['output']) {
            case 'json':
                $builder->as_json_response($settings['schema']);
                break;
            case 'image':
                $builder->as_output_mime_type($settings['mimeType'] ?? 'image/webp');
                break;
            case 'video':
                $builder->as_output_mime_type($settings['mimeType'] ?? 'video/mp4');
                break;
            case 'speech':
                $builder->as_output_mime_type($settings['mimeType'] ?? 'audio/mp3');
                break;
        }
        return $builder;
    }

    public function generate(string $prompt,?array $settings = null): GenerativeAiResult|WP_Error {
        $history = $this->get_history();
        $turn = [new UserMessage([new MessagePart($prompt)])];

        for ($round = 0; ; $round++) {
            $builder = $this->get_prompt_builder($settings)->with_history(...$history, ...$turn);
            $result = match ($settings['output']??$this->settings['output']) {
                'image' => $builder->generate_image_result(),
                'video' => $builder->generate_video_result(),
                'speech' => $builder->convert_text_to_speech_result(),
                default => $builder->generate_text_result(),
            };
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
                $this->add_history(...$turn);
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
        if ($this->settings['history'] === 'session') {
            $messages = $this->with_session(static fn() => $_SESSION[$id] ?? []);
        } elseif ($this->settings['history'] === 'permanent') {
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
        if ($this->history === 'session') {
            $this->with_session(static function () use ($id, $messages) {
                $_SESSION[$id] = array_merge($_SESSION[$id] ?? [], self::serialize_messages($messages));
                return [];
            });
        } elseif ($this->history === 'permanent') {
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
