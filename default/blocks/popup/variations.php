<?php
return array_merge($variations ?? [], [
	[
		'name' => 'popup--compact',
		'title' => __('ポップアップ（狭いポップアップ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-popup has-content-width has-content-width-small',
		],
		'keyClasses' => ['has-content-width-small'],
	],
	[
		'name' => 'popup--wide',
		'title' => __('ポップアップ（広いポップアップ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-popup has-content-width has-content-width-large',
		],
		'keyClasses' => ['has-content-width-large'],
	],
]);
