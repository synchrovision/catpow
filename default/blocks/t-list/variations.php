<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-list--ordered',
		'title' => __('メール用リスト（番号付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-list has-font-weight-regular has-font-size-middle has-marker-color-main is-ordered',
		],
		'keyClasses' => ['is-ordered'],
	],
	[
		'name' => 't-list--unordered',
		'title' => __('メール用リスト（箇条書き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-list has-font-weight-regular has-font-size-middle has-marker-color-main',
		],
		'isActive' => ['classes'],
	],
]);
