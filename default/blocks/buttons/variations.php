<?php
return array_merge($variations ?? [], [
	[
		'name' => 'buttons--small',
		'title' => __('ボタン（小サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-buttons cp-buttons is-level3 has-content-width has-spacing-type-block has-item-size-small',
		],
		'keyClasses' => ['has-item-size-small'],
	],
	[
		'name' => 'buttons--medium',
		'title' => __('ボタン（中サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-buttons cp-buttons is-level3 has-content-width has-spacing-type-block has-item-size-medium',
		],
		'keyClasses' => ['has-item-size-medium'],
	],
	[
		'name' => 'buttons--large',
		'title' => __('ボタン（大サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-buttons cp-buttons is-level3 has-content-width has-spacing-type-block has-item-size-large',
		],
		'keyClasses' => ['has-item-size-large'],
	],
]);
