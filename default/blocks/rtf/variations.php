<?php
return array_merge($variations ?? [], [
	[
		'name' => 'rtf--level-2',
		'title' => __('リッチテキスト（見出しレベル2）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'level' => 2,
		],
		'isActive' => ['level'],
	],
	[
		'name' => 'rtf--level-3',
		'title' => __('リッチテキスト（見出しレベル3）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'level' => 3,
		],
		'isActive' => ['level'],
	],
	[
		'name' => 'rtf--level-4',
		'title' => __('リッチテキスト（見出しレベル4）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'level' => 4,
		],
		'isActive' => ['level'],
	],
]);
