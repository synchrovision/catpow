<?php
return array_merge($variations ?? [], [
	[
		'name' => 'sitefooter--light',
		'title' => __('サイトフッター（明るい配色）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'contentsClasses' => 'wp-block-catpow-sitefooter__contents has-background-color',
		],
		'isActive' => ['contentsClasses'],
	],
	[
		'name' => 'sitefooter--inverted',
		'title' => __('サイトフッター（反転配色）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'contentsClasses' => 'wp-block-catpow-sitefooter__contents has-background-color has-color-scheme-inverted',
		],
		'isActive' => ['contentsClasses'],
	],
]);
