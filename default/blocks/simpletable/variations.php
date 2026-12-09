<?php
return array_merge($variations ?? [], [
	[
		'name' => 'simpletable--spec',
		'title' => __('シンプルな表（仕様）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-simpletable is-level3 is-type-spec',
		],
		'keyClasses' => ['is-type-spec'],
	],
	[
		'name' => 'simpletable--info',
		'title' => __('シンプルな表（情報）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-simpletable is-level3 is-type-info',
		],
		'keyClasses' => ['is-type-info'],
	],
	[
		'name' => 'simpletable--history',
		'title' => __('シンプルな表（履歴）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-simpletable is-level3 is-type-history',
		],
		'keyClasses' => ['is-type-history'],
	],
	[
		'name' => 'simpletable--inputs',
		'title' => __('シンプルな表（入力情報）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-simpletable is-level3 is-type-inputs',
		],
		'keyClasses' => ['is-type-inputs'],
	],
]);
