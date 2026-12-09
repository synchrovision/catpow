<?php
return array_merge($variations ?? [], [
	[
		'name' => 'showcase--flat',
		'title' => __('ショーケース（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-showcase is-level3 has-content-width has-content-width-medium has-title-caption has-counter has-link is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
	[
		'name' => 'showcase--card',
		'title' => __('ショーケース（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-showcase is-level3 has-content-width has-content-width-medium has-title-caption has-counter has-link is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
	[
		'name' => 'showcase--frame',
		'title' => __('ショーケース（フレーム）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-showcase is-level3 has-content-width has-content-width-medium has-title-caption has-counter has-link is-type-frame',
		],
		'keyClasses' => ['is-type-frame'],
	],
]);
