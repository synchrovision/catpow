<?php
return array_merge($variations ?? [], [
	[
		'name' => 'instagramfeed--small',
		'title' => __('Instagram（小サムネイル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-instagramfeed is-size-small',
		],
		'keyClasses' => ['is-size-small'],
	],
	[
		'name' => 'instagramfeed--medium',
		'title' => __('Instagram（中サムネイル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-instagramfeed is-size-medium',
		],
		'keyClasses' => ['is-size-medium'],
	],
	[
		'name' => 'instagramfeed--large',
		'title' => __('Instagram（大サムネイル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-instagramfeed is-size-large',
		],
		'keyClasses' => ['is-size-large'],
	],
]);
