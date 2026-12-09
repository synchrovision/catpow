<?php
return array_merge($variations ?? [], [
	[
		'name' => 'banners--small',
		'title' => __('バナー一覧（小サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-banners has-content-width has-title is-level3 has-spacing-type-block has-item-size-small',
		],
		'keyClasses' => ['has-item-size-small'],
	],
	[
		'name' => 'banners--medium',
		'title' => __('バナー一覧（中サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-banners has-content-width has-title is-level3 has-spacing-type-block has-item-size-medium',
		],
		'keyClasses' => ['has-item-size-medium'],
	],
	[
		'name' => 'banners--large',
		'title' => __('バナー一覧（大サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-banners has-content-width has-title is-level3 has-spacing-type-block has-item-size-large',
		],
		'keyClasses' => ['has-item-size-large'],
	],
]);
