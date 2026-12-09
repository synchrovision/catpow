<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-button--small',
		'title' => __('メール用ボタン（小ボタン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-button has-font-weight-bold is-size-small',
		],
		'keyClasses' => ['is-size-small'],
	],
	[
		'name' => 't-button--medium',
		'title' => __('メール用ボタン（中ボタン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-button has-font-weight-bold is-size-medium',
		],
		'keyClasses' => ['is-size-medium'],
	],
	[
		'name' => 't-button--large',
		'title' => __('メール用ボタン（大ボタン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-button has-font-weight-bold is-size-large',
		],
		'keyClasses' => ['is-size-large'],
	],
]);
