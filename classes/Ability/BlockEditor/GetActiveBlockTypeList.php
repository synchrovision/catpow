<?php
namespace Catpow\Ability\BlockEditor;

class GetActiveBlockTypeList extends \Catpow\Ability{
	public static
		$label='利用可能なブロックタイプのリストを取得',
		$description='サイトで利用可能なブロックタイプの基本情報のリストを取得します。',
		$output_schema=[
			'type'=>'array',
			'items'=>[
				'type'=>'object',
				'properties'=>[
					'name'=>['type'=>'string'],
					'title'=>['type'=>'string'],
					'category'=>['type'=>'string'],
					'description'=>['type'=>'string'],
					'parent'=>['type'=>'array','items'=>['type'=>'string']],
					'ancestor'=>['type'=>'array','items'=>['type'=>'string']],
					'allowed_blocks'=>['type'=>'array','items'=>['type'=>'string']]
				]
			]
		];

	public static function exec($data=null){
		return array_map(
			[GetBlockType::class,'get_summary'],
			array_values(\WP_Block_Type_Registry::get_instance()->get_all_registered())
		);
	}
}
