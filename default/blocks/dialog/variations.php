<?php
return array_merge($variations ?? [], [
	[
		'name' => 'dialog--talk',
		'title' => __('吹き出し（会話）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'items' => [
				[
					'classes' => 'wp-block-catpow-dialog__item has-item-align-left is-type-talk',
					'title' => __('登場人物', 'catpow'),
					'text' => __('ここにセリフを入力します。', 'catpow'),
					'headerImageSrc' => cp::get_file_url('images/dummy.jpg'),
					'headerImageAlt' => '',
				],
			],
		],
	],
	[
		'name' => 'dialog--shout',
		'title' => __('吹き出し（叫び）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'items' => [
				[
					'classes' => 'wp-block-catpow-dialog__item has-item-align-right is-type-shout',
					'title' => __('登場人物', 'catpow'),
					'text' => __('ここにセリフを入力します。', 'catpow'),
					'headerImageSrc' => cp::get_file_url('images/dummy.jpg'),
					'headerImageAlt' => '',
				],
			],
		],
	],
	[
		'name' => 'dialog--think',
		'title' => __('吹き出し（心の声）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'items' => [
				[
					'classes' => 'wp-block-catpow-dialog__item has-item-align-left is-type-think',
					'title' => __('登場人物', 'catpow'),
					'text' => __('ここにセリフを入力します。', 'catpow'),
					'headerImageSrc' => cp::get_file_url('images/dummy.jpg'),
					'headerImageAlt' => '',
				],
			],
		],
	],
]);
