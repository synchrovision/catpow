<?php
return array_merge($variations ?? [], [
	[
		'name' => 'definition--index',
		'title' => __('定義リスト（索引）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-definition is-type-index',
		],
		'keyClasses' => ['is-type-index'],
	],
	[
		'name' => 'definition--spec',
		'title' => __('定義リスト（仕様）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-definition is-type-spec',
		],
		'keyClasses' => ['is-type-spec'],
	],
	[
		'name' => 'definition--info',
		'title' => __('定義リスト（情報）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-definition is-type-info',
		],
		'keyClasses' => ['is-type-info'],
	],
]);
