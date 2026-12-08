<?php
namespace Catpow\Ability\BlockEditor;
use Catpow\BlockEditor\BackgroundImageDataGenerator;

class GetBackgroundImageData extends \Catpow\Ability{
	public static
		$label='背景画像のCSS変数を取得',
		$description='指定された背景タイプとパラメーターからattributes.vars用のCSS変数を取得。',
		$input_schema=[
			'type'=>'object',
			'properties'=>[
				'type'=>['type'=>'string'],
				'params'=>['type'=>'object']
			]
		],
		$output_schema=[
			'type'=>'object',
			'properties'=>[
				'--cp-background-image-type'=>['type'=>'string'],
				'--cp-background-image-params'=>['type'=>'string']
			],
			'additionalProperties'=>true
		];

	public static function exec($data){
		return BackgroundImageDataGenerator::get_css_vars($data['type'],$data['params']);
	}
}
