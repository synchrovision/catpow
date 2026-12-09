<?php
return array_merge($variations ?? [], [
	[
		'name' => 'sphere--small',
		'title' => __('スフィア（小サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-sphere is-level3 has-item-size-small',
		],
		'keyClasses' => ['has-item-size-small'],
	],
	[
		'name' => 'sphere--medium',
		'title' => __('スフィア（中サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-sphere is-level3 has-item-size-medium',
		],
		'keyClasses' => ['has-item-size-medium'],
	],
	[
		'name' => 'sphere--large',
		'title' => __('スフィア（大サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-sphere is-level3 has-item-size-large',
		],
		'keyClasses' => ['has-item-size-large'],
	],
]);
