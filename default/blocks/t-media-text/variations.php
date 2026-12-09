<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-media-text--left',
		'title' => __('メール用画像とテキスト（画像を左に配置）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-media-text has-vertical-align-top has-image-left',
		],
		'keyClasses' => ['has-image-left'],
	],
	[
		'name' => 't-media-text--right',
		'title' => __('メール用画像とテキスト（画像を右に配置）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-media-text has-vertical-align-top has-image-right',
		],
		'keyClasses' => ['has-image-right'],
	],
]);
