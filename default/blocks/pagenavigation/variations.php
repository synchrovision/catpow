<?php
return array_merge($variations ?? [], [
	[
		'name' => 'pagenavigation--list',
		'title' => __('ページナビゲーション（リスト）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 has-item-size-medium is-style-list',
		],
		'keyClasses' => ['is-style-list'],
	],
	[
		'name' => 'pagenavigation--card',
		'title' => __('ページナビゲーション（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 has-item-size-medium is-style-card',
		],
		'keyClasses' => ['is-style-card'],
	],
	[
		'name' => 'pagenavigation--grid',
		'title' => __('ページナビゲーション（グリッド）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 has-item-size-medium is-style-grid',
		],
		'keyClasses' => ['is-style-grid'],
	],
]);
