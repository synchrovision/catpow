<?php
return array_merge($variations ?? [], [
	[
		'name' => 'accordion--text',
		'title' => __('アコーディオン（テキスト見出し）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-accordion is-level3',
		],
		'isActive' => ['classes'],
	],
	[
		'name' => 'accordion--image',
		'title' => __('アコーディオン（画像付き見出し）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-accordion is-level3 has-image',
		],
		'keyClasses' => ['has-image'],
	],
]);
