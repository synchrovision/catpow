<?php
return array_merge($variations ?? [], [
	[
		'name' => 'datatable--spec',
		'title' => __('データ表（仕様表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-datatable is-level3 has-header-row has-header-column is-style-spec',
		],
		'keyClasses' => ['is-style-spec'],
	],
	[
		'name' => 'datatable--sheet',
		'title' => __('データ表（シート）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-datatable is-level3 has-header-row has-header-column is-style-sheet',
		],
		'keyClasses' => ['is-style-sheet'],
	],
	[
		'name' => 'datatable--plan',
		'title' => __('データ表（プラン表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-datatable is-level3 has-header-row has-header-column is-style-plan',
		],
		'keyClasses' => ['is-style-plan'],
	],
]);
