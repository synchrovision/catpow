<?php
namespace Catpow\Ability\BlockEditor;
use \Catpow\CP;


class GetBlockSourceCode extends \Catpow\Ability{

	public static
		$label='ソースコード',
		$description='指定されたブロックのjsx,scssなどのソースコードを取得します。',
		$input_schema=[
			'type'=>'string',
			'description'=>'ソースコードを取得したいブロック',
			'items'=>[
				'type'=>'string'
			]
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

	public static function exec($block_name){
		$codes=[];
		foreach(array_keys(self::$output_schema['properties']) as $fname){
			if(!emptY($f=CP::get_file_path(sprintf("blocks/%s/%s",$block_name,$fname)))){
				$codes[$fname]=file_get_contents($f);
			}
		}
		return $codes;
	}
}
