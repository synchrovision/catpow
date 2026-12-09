<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-banners--two-columns',
		'title' => __('メール用バナー一覧（2列）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'columns' => 2,
		],
		'isActive' => ['columns'],
	],
	[
		'name' => 't-banners--three-columns',
		'title' => __('メール用バナー一覧（3列）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'columns' => 3,
		],
		'isActive' => ['columns'],
	],
]);
