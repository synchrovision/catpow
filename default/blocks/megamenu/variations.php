<?php
return array_merge($variations ?? [], [
	[
		'name' => 'megamenu--main',
		'title' => __('メガメニュー（メインメニュー）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'props' => wp_json_encode([
				'menu' => [
					'main' => [
						'items' => [
							[
								'title' => __('ホーム', 'catpow'),
								'link' => [
									'url' => '/',
								],
							],
						],
					],
				],
			]),
		],
		'isActive' => ['props'],
	],
	[
		'name' => 'megamenu--main-and-primary',
		'title' => __('メガメニュー（メインとプライマリー）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'props' => wp_json_encode([
				'menu' => [
					'main' => [
						'items' => [
							[
								'title' => __('ホーム', 'catpow'),
								'link' => [
									'url' => '/',
								],
							],
						],
					],
					'primary' => [
						'items' => [
							[
								'title' => __('RSSフィード', 'catpow'),
								'link' => [
									'url' => get_bloginfo('rss2_url'),
								],
							],
						],
					],
				],
			]),
		],
		'isActive' => ['props'],
	],
]);
