<?php
return array_merge($variations ?? [], [
	[
		'name' => 'recruitinfo--flat',
		'title' => __('求人情報（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-recruitinfo is-level3 is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
	[
		'name' => 'recruitinfo--card',
		'title' => __('求人情報（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-recruitinfo is-level3 is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
	[
		'name' => 'recruitinfo--frame',
		'title' => __('求人情報（フレーム）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-recruitinfo is-level3 is-type-frame',
		],
		'keyClasses' => ['is-type-frame'],
	],
]);
