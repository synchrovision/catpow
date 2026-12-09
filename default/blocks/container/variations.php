<?php
return array_merge($variations ?? [], [
	[
		'name' => 'container--horizontal-scroll',
		'title' => __('コンテナ（横スクロール）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-container has-scroll-x',
		],
		'keyClasses' => ['has-scroll-x'],
	],
	[
		'name' => 'container--vertical-scroll',
		'title' => __('コンテナ（縦スクロール）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-container has-scroll-y',
		],
		'keyClasses' => ['has-scroll-y'],
	],
]);
