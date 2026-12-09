<?php
return array_merge($variations ?? [], [
	[
		'name' => 'ranking--card',
		'title' => __('ランキング（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-ranking is-level3 has-content-width has-item-size-medium has-rank has-rate is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
	[
		'name' => 'ranking--flat',
		'title' => __('ランキング（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-ranking is-level3 has-content-width has-item-size-medium has-rank has-rate is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
]);
