<?php
namespace Catpow\api\ai;
use Catpow\AI\Agent;
use WordPress\AiClient\Files\DTO\File;

/**
* サイトに定義されているAI agentを取得、またはプロンプト・スキルを実行して結果を取得。
*/
class agents extends \Catpow\api{
	private const MEDIA_DIR='catpow-ai-agent-tmp';

	public static
		$method=false,
		$check_nonce=false,
		$capability='administrator';

	public static function call($req,$res){
		$agent_name=$req['tmp']??$req['tmp_name']??'';
		if($agent_name===''){
			$res->set_data(Agent::get_agents());
			return;
		}

		$skill_name=$req['action']??'';
		$params=$req['params']??[];
		$prompt=$req['prompt']??null;
		if(
			!is_string($agent_name) || !preg_match('/\A[\w-]+\z/',$agent_name) ||
			!is_string($skill_name) || ($skill_name!=='' && !preg_match('/\A[\w-]+\z/',$skill_name)) ||
			!is_array($params) || !is_array($params['agent']??[]) || !is_array($params['skill']??[]) ||
			(isset($params['agent']['data_path']) && !is_string($params['agent']['data_path'])) ||
			($skill_name==='' && (!is_string($prompt) || trim($prompt)===''))
		){
			self::set_error($res,new \WP_Error('catpow_agent_invalid_request',__('エージェント、スキル、パラメーター、またはプロンプトが無効です。','catpow')),400);
			return;
		}

		$agent=Agent::get($agent_name,$params['agent']??[]);
		if(is_wp_error($agent)){
			self::set_error($res,$agent,$agent->get_error_code()==='catpow_agent_not_found'?404:500);
			return;
		}

		$type=$agent->settings['output']??'text';
		if($skill_name!==''){
			$type=$agent->get_skill_settings($skill_name)['output']??$type;
			$result=$agent->skill($skill_name,$params['skill']??[]);
		}
		else{
			$result=$agent->generate($prompt);
		}
		if(is_wp_error($result)){
			self::set_error($res,$result,$result->get_error_code()==='catpow_agent_invalid_skill'?404:502);
			return;
		}

		$file=$result->toFiles()[0]??null;
		if($file!==null && ($file->isImage() || $file->isVideo() || $file->isAudio())){
			$type=$file->isImage()?'image':($file->isVideo()?'video':'speech');
			$data=self::save_media($file);
			if(is_wp_error($data)){
				self::set_error($res,$data,500);
				return;
			}
			$res->set_data(['type'=>$type]+$data);
			return;
		}

		$text=$result->toTexts()[0]??null;
		if($text===null || in_array($type,['image','video','speech'],true)){
			self::set_error($res,new \WP_Error('catpow_agent_missing_output',__('生成結果に指定された形式のデータがありません。','catpow')),502);
			return;
		}
		if($type==='json'){
			$data=json_decode($text);
			if(json_last_error()!==JSON_ERROR_NONE){
				self::set_error($res,new \WP_Error('catpow_agent_invalid_json',__('生成結果が有効なJSONではありません。','catpow')),502);
				return;
			}
			$res->set_data(['type'=>'json','data'=>$data]);
			return;
		}
		$res->set_data(['type'=>'text','data'=>$text]);
	}

	private static function set_error($res,\WP_Error $error,int $status): void{
		$res->set_status($status);
		$res->set_data(['code'=>$error->get_error_code(),'message'=>$error->get_error_message(),'data'=>['status'=>$status]]);
	}

	private static function save_media(File $file): array|\WP_Error{
		$mime_type=$file->getMimeType();
		$extension=wp_get_default_extension_for_mime_type($mime_type);
		$uploads=wp_get_upload_dir();
		$directory=$uploads['basedir'].'/'.self::MEDIA_DIR;
		$error=new \WP_Error('catpow_agent_media_save_failed',__('生成したメディアを一時ファイルに保存できませんでした。','catpow'));
		if(!$extension || $extension==='svg' || !empty($uploads['error']) || !wp_mkdir_p($directory)){
			return $error;
		}

		$name=wp_generate_uuid4().'.'.$extension;
		$path=$directory.'/'.$name;
		if($file->isRemote()){
			require_once ABSPATH.'wp-admin/includes/file.php';
			$download=download_url($file->getUrl());
			if(is_wp_error($download)){return $download;}
			$saved=copy($download,$path);
			wp_delete_file($download);
		}
		else{
			$contents=base64_decode($file->getBase64Data(),true);
			$saved=$contents!==false && $contents!=='' && file_put_contents($path,$contents)===strlen($contents);
		}
		if(!$saved){
			wp_delete_file($path);
			return $error;
		}
		return ['url'=>$uploads['baseurl'].'/'.self::MEDIA_DIR.'/'.$name,'mimeType'=>$mime_type];
	}

	public static function delete_expired_media(): void{
		$uploads=wp_get_upload_dir();
		$expires_before=time()-DAY_IN_SECONDS;
		foreach(glob($uploads['basedir'].'/'.self::MEDIA_DIR.'/*',GLOB_NOSORT)?:[] as $path){
			if(is_file($path) && filemtime($path)<$expires_before){wp_delete_file($path);}
		}
	}
}
