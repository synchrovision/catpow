<?php
return array_merge($variations ?? [], [
	[
		'name' => 'breadcrumb--home',
		'title' => __('パンくずリスト（ホームから表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'homeName' => __('ホーム', 'catpow'),
		],
		'isActive' => ['homeName'],
	],
	[
		'name' => 'breadcrumb--top',
		'title' => __('パンくずリスト（トップから表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'homeName' => __('トップ', 'catpow'),
		],
		'isActive' => ['homeName'],
	],
]);
