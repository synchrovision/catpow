<?php
return array_merge($variations ?? [], [
	[
		'name' => 'comparetable--spec',
		'title' => __('比較表（仕様表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-comparetable has-tags has-header-column do-transposition is-style-spec',
		],
		'keyClasses' => ['is-style-spec'],
	],
	[
		'name' => 'comparetable--sheet',
		'title' => __('比較表（シート）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-comparetable has-tags has-header-column do-transposition is-style-sheet',
		],
		'keyClasses' => ['is-style-sheet'],
	],
	[
		'name' => 'comparetable--plan',
		'title' => __('比較表（プラン表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-comparetable has-tags has-header-column do-transposition is-style-plan',
		],
		'keyClasses' => ['is-style-plan'],
	],
]);
