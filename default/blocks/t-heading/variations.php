<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-heading--header',
		'title' => __('メール用見出し（ヘッダー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-heading has-text-align-left has-font-weight-medium has-font-size-middle has-heading-type has-heading-type-header',
		],
		'keyClasses' => ['has-heading-type-header'],
	],
	[
		'name' => 't-heading--headline',
		'title' => __('メール用見出し（ヘッドライン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-heading has-text-align-left has-font-weight-medium has-font-size-middle has-heading-type has-heading-type-headline',
		],
		'keyClasses' => ['has-heading-type-headline'],
	],
	[
		'name' => 't-heading--catch',
		'title' => __('メール用見出し（キャッチ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-heading has-text-align-left has-font-weight-medium has-font-size-middle has-heading-type has-heading-type-catch',
		],
		'keyClasses' => ['has-heading-type-catch'],
	],
]);
