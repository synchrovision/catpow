<?php
namespace Catpow\AI;
use Catpow\CP;
use WP_ERROR;
use WP_AI_Client_Ability_Function_Resolver;

class Agent {
    private $instruction,$abilities,$temperature,$history,$output,$mime_type,$schema,$max_tokens,$messages;

    private WP_AI_Client_Ability_Function_Resolver $resolver;

    public function __construct(array $settings) {
        $this->name=$settings['name']??uniqid('cpai-agent-');
        $this->abilities = $settings['abilities']??null;
        $this->instruction = $settings['instruction']??null;
        $this->temperature = $settings['temperature']??0.2;
        $this->history = $settings['history']??null;
        if(!empty($settings['history'])){
            if($settings['history']==='session'){
                if(empty(session_id())){session_start();}
                $this->messages=$_SESSION[$this->get_history_id()]??[];
                session_write_close();
            }
            elseif($settings['history']==='parmanent'){
                $this->messages=get_option($this->get_history_id(),[]);
            }
        }
        $this->output = $settings['output']??'text';
        $this->mime_type = $settings['mime-type']??null;
        $this->schema = $settings['schema']??null;
        $this->data_path = $settings['data_path']??null;
        $this->resolver =
            new WP_AI_Client_Ability_Function_Resolver(
                ...$this->abilities
            );
    }
    public function __destruct(){
        if($this->history === 'session'){
            if(empty(session_id())){session_start();}
            $_SESSION[$this->get_history_id()]=$this->messages;
            session_write_close();
        }
        elseif($this->history === 'parmanent'){
            update_option($this->get_history_id(),$this->messages);
        }
    }
    public static function get(string $name,array $params){
        $settings_json=CP::get_file_path("agents/{$name}/settings.json");
        if(empty($settings_json)){
            return new WP_ERROR("agent with name {$name} was not found");
        }
        $settings=wp_json_file_decode($settings_json,['associative'=>true]);
        $settings['name']=$name;
        $agents_md=CP::get_file_path("agents/{$name}/AGETNTS.md");
        $settings['instruction']=file_get_contents($agents_md);
        $settings=array_merge($settings,$params);
        return new self($settings);
    }

    public function prompt(string $prompt) {
        $builder=wp_ai_client_prompt($prompt)->using_temperature($this->temperature);
        if(!empty($this->instruction)){$builder->using_system_instruction($this->instruction);}
        if(!empty($this->abilities)){$builder->using_abilities(...$this->abilities);}
        if(!empty($this->history)){$builder->with_history($this->get_history());}
        if(!empty($this->output)){
            switch($this->output){
                case "json":{
                    $builder->as_json_response($this->schema??null);
                    break;
                }
                case 'image':{
                    $builder->as_output_mime_type($this->mime_type??'image/webp');
                    break;
                }
                case 'video':{
                    $builder->as_output_mime_type($this->mime_type??'video/mp4');
                    break;
                }
                case 'speech':{
                    $builder->as_output_mime_type($this->mime_type??'audio/mp3');
                    break;
                }
            }
        }
        return $builder;
    }

    public function has_ability_calls($message): bool {
        return $this->resolver->has_ability_calls($message);
    }

    public function execute_abilities($message) {
        return $this->resolver->execute_abilities($message);
    }

    public function get_history_id(){
        $id=$this->name.'-'.get_current_user_id();
        if(!empty($this->data_path)){$id.='-'.$this->data_path;}
        return $id;
    }
}