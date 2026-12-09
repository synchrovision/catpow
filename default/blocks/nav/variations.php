<?php
return array_merge($variations ?? [], [
	[
		'name' => 'nav--small',
		'title' => __('ナビゲーション（小サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 has-item-size-small',
		],
		'keyClasses' => ['has-item-size-small'],
	],
	[
		'name' => 'nav--medium',
		'title' => __('ナビゲーション（中サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 has-item-size-medium',
		],
		'keyClasses' => ['has-item-size-medium'],
	],
	[
		'name' => 'nav--large',
		'title' => __('ナビゲーション（大サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 has-item-size-large',
		],
		'keyClasses' => ['has-item-size-large'],
	],
]);
