<?php
namespace Catpow\Ability\Site;
use \Catpow\CP;


class GetSystemConfig extends \Catpow\Ability{
	private const CONFIG_GROUP_SCHEMA=[
		'type'=>'object',
		'additionalProperties'=>[
			'type'=>'object',
			'properties'=>[
				'label'=>['type'=>'string','description'=>'設定項目の表示名'],
				'meta'=>[
					'type'=>'object',
					'description'=>'フィールド名をキーとするカスタムフィールド設定。各フィールドには型固有の設定や子フィールドの設定が含まれます。',
					'additionalProperties'=>['type'=>'object'],
				],
			],
		],
	];

	public static
		$label='システム設定',
		$description='サイトの投稿タイプ・カテゴリ・ユーザー権限・規定ページ・カスタフィールドの設定を取得します。',
		$output_schema=[
			'type'=>'object',
			'description'=>'設定種別ごとに、設定名をキーとしてまとめたサイトのシステム設定。',
			'properties'=>[
				'post_types'=>['description'=>'投稿タイプの設定']+self::CONFIG_GROUP_SCHEMA,
				'static_pages'=>['description'=>'固定ページの設定']+self::CONFIG_GROUP_SCHEMA,
				'page_templates'=>['description'=>'固定ページテンプレートの設定']+self::CONFIG_GROUP_SCHEMA,
				'taxonomies'=>['description'=>'カテゴリーやタグなどのタクソノミー設定']+self::CONFIG_GROUP_SCHEMA,
				'nav_datas'=>['description'=>'ナビゲーションメニューの設定']+self::CONFIG_GROUP_SCHEMA,
				'comment_datas'=>['description'=>'コメント種別の設定']+self::CONFIG_GROUP_SCHEMA,
				'user_datas'=>['description'=>'ユーザー権限グループごとの設定']+self::CONFIG_GROUP_SCHEMA,
				'site_datas'=>['description'=>'サイトデータの設定']+self::CONFIG_GROUP_SCHEMA,
				'view_datas'=>['description'=>'ビューデータの設定']+self::CONFIG_GROUP_SCHEMA,
				'cpdb_datas'=>['description'=>'Catpow のカスタムデータベースの設定']+self::CONFIG_GROUP_SCHEMA,
				'task_datas'=>['description'=>'タスクデータの設定']+self::CONFIG_GROUP_SCHEMA,
			],
			'additionalProperties'=>self::CONFIG_GROUP_SCHEMA,
		];

	public static function exec($data){
		return CP::$config;
	}
}
