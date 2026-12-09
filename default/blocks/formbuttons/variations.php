<?php
return array_merge($variations ?? [], [
	[
		'name' => 'formbuttons--small',
		'title' => __('フォームボタン（小サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-formbuttons cp-buttons is-level3 has-content-width has-spacing-type-block has-item-size-small',
		],
		'keyClasses' => ['has-item-size-small'],
	],
	[
		'name' => 'formbuttons--medium',
		'title' => __('フォームボタン（中サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-formbuttons cp-buttons is-level3 has-content-width has-spacing-type-block has-item-size-medium',
		],
		'keyClasses' => ['has-item-size-medium'],
	],
	[
		'name' => 'formbuttons--large',
		'title' => __('フォームボタン（大サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-formbuttons cp-buttons is-level3 has-content-width has-spacing-type-block has-item-size-large',
		],
		'keyClasses' => ['has-item-size-large'],
	],
]);
