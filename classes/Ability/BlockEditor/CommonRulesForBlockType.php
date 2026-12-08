<?php
namespace Catpow\Ability\BlockEditor;

class CommonRulesForBlockType extends \Catpow\Ability{
	public static
		$label='ブロックタイプ共通ルール',
		$description='多くのブロックタイプで共通となるルールを記したマークダウンの文書を取得します。',
		$output_schema=[
			'type'=>'string',
		];
	public static function exec($data=null){
		return file_get_contents(\cp::get_file_path('md/block_type_rules.md'));
	}
}
