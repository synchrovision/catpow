<?php
namespace Catpow\Ability\BlockEditor;
use \Catpow\CP;


class GetBlockSourceCode extends \Catpow\Ability{

	public static
		$label='ソースコード',
		$description='指定されたブロックのjsx,scssなどのソースコードを取得します。',
		$input_schema=[
			'type'=>'object',
			'properties'=>[
				'block_name'=>[
					'type'=>'string',
					'description'=>'ソースコードを取得したいブロックのディレクトリ名（例: accordion）',
					'pattern'=>'^[a-zA-Z0-9_-]+$',
				],
			],
			'required'=>['block_name'],
			'additionalProperties'=>false,
		],
		$output_schema=[
			'type'=>'object',
			'description'=>'ファイル別のソースコード',
			'properties'=>[
				'editor_script.jsx'=>['type'=>'string'],
				'script.js'=>['type'=>'string'],
				'view_script.js'=>['type'=>'string'],
				'view_script_module.mjs'=>['type'=>'string'],
				'style.scss'=>['type'=>'string'],
			],
		];

	public static function exec($data){
		$block_name=$data['block_name']??null;
		if(!is_string($block_name) || !preg_match('/\A[a-zA-Z0-9_-]+\z/',$block_name)){
			return new \WP_Error('catpow_invalid_block_name','ブロックのディレクトリ名を指定してください。',['status'=>400]);
		}
		$codes=[];
		foreach(array_keys(self::$output_schema['properties']) as $fname){
			if(!emptY($f=CP::get_file_path(sprintf("blocks/%s/%s",$block_name,$fname)))){
				$codes[$fname]=file_get_contents($f);
			}
		}
		return $codes;
	}
}
