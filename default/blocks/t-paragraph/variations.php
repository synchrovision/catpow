<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-paragraph--small',
		'title' => __('メール用段落（小さな本文）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-paragraph has-font-size-small',
		],
		'keyClasses' => ['has-font-size-small'],
	],
	[
		'name' => 't-paragraph--middle',
		'title' => __('メール用段落（本文）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-paragraph has-font-size-middle',
		],
		'keyClasses' => ['has-font-size-middle'],
	],
	[
		'name' => 't-paragraph--large',
		'title' => __('メール用段落（大きな本文）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-paragraph has-font-size-large',
		],
		'keyClasses' => ['has-font-size-large'],
	],
]);
