<?php
return array_merge($variations ?? [], [
	[
		'name' => 'layouttable--spec',
		'title' => __('レイアウト表（仕様表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-layouttable is-level3 is-style-spec',
		],
		'keyClasses' => ['is-style-spec'],
	],
	[
		'name' => 'layouttable--sheet',
		'title' => __('レイアウト表（シート）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-layouttable is-level3 is-style-sheet',
		],
		'keyClasses' => ['is-style-sheet'],
	],
	[
		'name' => 'layouttable--plan',
		'title' => __('レイアウト表（プラン表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-layouttable is-level3 is-style-plan',
		],
		'keyClasses' => ['is-style-plan'],
	],
]);
