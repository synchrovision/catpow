<?php
return array_merge($variations ?? [], [
	[
		'name' => 'slider--carousel',
		'title' => __('スライダー（カルーセル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-slider is-level3 has-item-size-medium has-texts has-title has-text has-image has-arrows has-dots is-type-carousel',
		],
		'keyClasses' => ['is-type-carousel'],
	],
	[
		'name' => 'slider--card',
		'title' => __('スライダー（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-slider is-level3 has-item-size-medium has-texts has-title has-text has-image has-arrows has-dots is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
	[
		'name' => 'slider--flat',
		'title' => __('スライダー（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-slider is-level3 has-item-size-medium has-texts has-title has-text has-image has-arrows has-dots is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
]);
