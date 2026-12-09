<?php
return array_merge($variations ?? [], [
	[
		'name' => 'heroheader--fade',
		'title' => __('ヒーローヘッダー（ぼかし背景）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-heroheader has-layout-overlay is-size-medium is-level1 has-color-scheme-inverted has-text has-buttons has-text-background has-text-background-fade',
		],
		'keyClasses' => ['has-text-background-fade'],
	],
	[
		'name' => 'heroheader--belt',
		'title' => __('ヒーローヘッダー（帯背景）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-heroheader has-layout-overlay is-size-medium is-level1 has-color-scheme-inverted has-text has-buttons has-text-background has-text-background-belt',
		],
		'keyClasses' => ['has-text-background-belt'],
	],
	[
		'name' => 'heroheader--rect',
		'title' => __('ヒーローヘッダー（矩形背景）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-heroheader has-layout-overlay is-size-medium is-level1 has-color-scheme-inverted has-text has-buttons has-text-background has-text-background-rect',
		],
		'keyClasses' => ['has-text-background-rect'],
	],
]);
