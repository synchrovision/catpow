<?php
return array_merge($variations ?? [], [
	[
		'name' => 'slidablemenu--small',
		'title' => __('スライドメニュー（小サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-slidablemenu small',
		],
		'keyClasses' => ['small'],
	],
	[
		'name' => 'slidablemenu--medium',
		'title' => __('スライドメニュー（中サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-slidablemenu medium',
		],
		'keyClasses' => ['medium'],
	],
	[
		'name' => 'slidablemenu--large',
		'title' => __('スライドメニュー（大サイズ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-slidablemenu large',
		],
		'keyClasses' => ['large'],
	],
]);
