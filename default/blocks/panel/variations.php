<?php
return array_merge($variations ?? [], [
	[
		'name' => 'panel--tile',
		'title' => __('パネル（タイル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-panel has-grid-size1 has-grid2n has-grid3n is-level3 is-type-tile',
		],
		'keyClasses' => ['is-type-tile'],
	],
	[
		'name' => 'panel--menu',
		'title' => __('パネル（メニュー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-panel has-grid-size1 has-grid2n has-grid3n is-level3 is-type-menu',
		],
		'keyClasses' => ['is-type-menu'],
	],
]);
