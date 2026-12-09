<?php
return array_merge($variations ?? [], [
	[
		'name' => 'picture--regular',
		'title' => __('レスポンシブ画像（画像）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'isTemplate' => false,
		],
		'isActive' => ['isTemplate'],
	],
	[
		'name' => 'picture--template',
		'title' => __('レスポンシブ画像（画像出力コード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'isTemplate' => true,
			'code' => '[output image]',
		],
		'isActive' => ['isTemplate', 'code'],
	],
]);
