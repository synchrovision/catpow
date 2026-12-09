<?php
return array_merge($variations ?? [], [
	[
		'name' => 'contactinfo--lead',
		'title' => __('連絡先（リード付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-contactinfo is-level3 is-size-medium has-title has-lead',
		],
		'keyClasses' => ['has-lead'],
	],
	[
		'name' => 'contactinfo--caption',
		'title' => __('連絡先（キャプション付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-contactinfo is-level3 is-size-medium has-title has-caption',
		],
		'keyClasses' => ['has-caption'],
	],
]);
