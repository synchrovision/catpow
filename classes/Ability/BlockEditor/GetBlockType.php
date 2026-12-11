<?php
namespace Catpow\Ability\BlockEditor;

class GetBlockType extends \Catpow\Ability{
	public static
		$label='ブロックタイプの情報を取得',
		$description='指定されたブロックタイプの情報を取得します。',
		$input_schema=[
			'type'=>'object',
			'properties'=>[
				'block_name'=>[
					'type'=>'string',
					'description'=>'情報を取得したいブロックタイプの登録名（例: catpow/accordion）',
					'minLength'=>1,
				],
			],
			'required'=>['block_name'],
			'additionalProperties'=>false,
		],
		$output_schema=[
			'type'=>'object',
			'properties'=>[
				'name'=>['type'=>'string'],
				'title'=>['type'=>'string'],
				'category'=>['type'=>'string'],
				'description'=>['type'=>'string'],
				'parent'=>['type'=>'array','items'=>['type'=>'string']],
				'ancestor'=>['type'=>'array','items'=>['type'=>'string']],
				'allowed_blocks'=>['type'=>'array','items'=>['type'=>'string']],
				'supports'=>[
					'type'=>'object',
				],
				'attributes'=>[
					'type'=>'object',
					'additionalProperties'=>['type'=>'object'],
				],
				'variations'=>[
					'type'=>'array',
					'items'=>['type'=>'object']
				]
			]
		];

	public static function exec($data){
		$block_name=$data['block_name']??null;
		if(!is_string($block_name) || $block_name===''){
			return new \WP_Error('catpow_invalid_block_type','ブロックタイプの名前を指定してください。',['status'=>400]);
		}
		$block_type=\WP_Block_Type_Registry::get_instance()->get_registered($block_name);
		if(!$block_type){
			return new \WP_Error('catpow_block_type_not_found','指定されたブロックタイプは登録されていません。',['status'=>404]);
		}
		return self::get_summary($block_type)+[
			'supports'=>$block_type->supports ?? [],
			'attributes'=>(object)\Catpow\blocks::get_generation_attributes($block_name),
			'variations'=>$block_type->variations ?? [],
		];
	}

	public static function get_summary(\WP_Block_Type $block_type): array{
		return [
			'name'=>$block_type->name,
			'title'=>$block_type->title ?: $block_type->name,
			'description'=>$block_type->description ?? '',
			'category'=>$block_type->category ?? [],
			'parent'=>$block_type->parent ?? [],
			'ancestor'=>$block_type->ancestor ?? [],
			'allowed_blocks'=>$block_type->allowed_blocks ?? [],
		];
	}
}
