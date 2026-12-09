<?php
return array_merge($variations ?? [], [
	[
		'name' => 'icons--small',
		'title' => __('アイコン（小アイコン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-icons is-size-small',
		],
		'keyClasses' => ['is-size-small'],
	],
	[
		'name' => 'icons--medium',
		'title' => __('アイコン（中アイコン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-icons is-size-medium',
		],
		'keyClasses' => ['is-size-medium'],
	],
	[
		'name' => 'icons--large',
		'title' => __('アイコン（大アイコン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-icons is-size-large',
		],
		'keyClasses' => ['is-size-large'],
	],
]);
