<?php
return array_merge($variations ?? [], [
	[
		'name' => 'section--scene',
		'title' => __('セクション（シーン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-section is-level3 is-align-center has-heading-type-catch is-type-scene',
		],
		'keyClasses' => ['is-type-scene'],
	],
	[
		'name' => 'section--article',
		'title' => __('セクション（記事）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-section is-level3 is-align-center has-heading-type-catch is-type-article',
		],
		'keyClasses' => ['is-type-article'],
	],
	[
		'name' => 'section--column',
		'title' => __('セクション（コラム）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-section is-level3 is-align-center has-heading-type-catch is-type-column',
		],
		'keyClasses' => ['is-type-column'],
	],
]);
