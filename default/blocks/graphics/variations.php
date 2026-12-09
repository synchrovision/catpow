<?php
return array_merge($variations ?? [], [
	[
		'name' => 'graphics--image-background',
		'title' => __('グラフィックス（背景画像付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-graphics has-base-image',
		],
		'keyClasses' => ['has-base-image'],
	],
	[
		'name' => 'graphics--blank-background',
		'title' => __('グラフィックス（背景画像なし）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-graphics',
		],
		'isActive' => ['classes'],
	],
]);
