<?php
return array_merge($variations ?? [], [
	[
		'name' => 'honeycomb--image',
		'title' => __('ハニカム（画像とタイトル）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'items' => [
				[
					'classes' => 'wp-block-catpow-honeycomb__item has-image has-title',
					'src' => cp::get_file_url('images/dummy.jpg'),
					'title' => __('タイトル', 'catpow'),
					'text' => __('ここに説明を入力します。', 'catpow'),
					'order' => '2 2 2 1,2 2 2 1,2 2 2 1',
				],
			],
		],
	],
	[
		'name' => 'honeycomb--text',
		'title' => __('ハニカム（タイトルと説明）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'items' => [
				[
					'classes' => 'wp-block-catpow-honeycomb__item has-title has-text',
					'src' => cp::get_file_url('images/dummy.jpg'),
					'title' => __('タイトル', 'catpow'),
					'text' => __('ここに説明を入力します。', 'catpow'),
					'order' => '2 2 2 1,2 2 2 1,2 2 2 1',
				],
			],
		],
	],
]);
