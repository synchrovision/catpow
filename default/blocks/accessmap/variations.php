<?php
return array_merge($variations ?? [], [
	[
		'name' => 'accessmap--flat',
		'title' => __('アクセスマップ（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-accessmap is-level3 has-item-size-medium is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
	[
		'name' => 'accessmap--card',
		'title' => __('アクセスマップ（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-accessmap is-level3 has-item-size-medium is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
	[
		'name' => 'accessmap--frame',
		'title' => __('アクセスマップ（フレーム）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-accessmap is-level3 has-item-size-medium is-type-frame',
		],
		'keyClasses' => ['is-type-frame'],
	],
]);
