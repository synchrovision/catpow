<?php
return array_merge($variations ?? [], [
	[
		'name' => 'siteheader--catchphrase',
		'title' => __('サイトヘッダー（キャッチフレーズ付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-siteheader has-catch-phrase',
		],
		'keyClasses' => ['has-catch-phrase'],
	],
	[
		'name' => 'siteheader--menu-icons',
		'title' => __('サイトヘッダー（メニューアイコン付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-siteheader has-icon-in-main-menu',
		],
		'keyClasses' => ['has-icon-in-main-menu'],
	],
]);
