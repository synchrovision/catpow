<?php
return array_merge($variations ?? [], [
	[
		'name' => 'div--block',
		'title' => __('ボックス（ブロック）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-div is-type-block',
		],
		'keyClasses' => ['is-type-block'],
	],
	[
		'name' => 'div--frame',
		'title' => __('ボックス（フレーム）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-div is-type-frame has-thin-border',
		],
		'keyClasses' => ['is-type-frame'],
	],
	[
		'name' => 'div--columns',
		'title' => __('ボックス（カラム）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-div is-type-columns',
		],
		'keyClasses' => ['is-type-columns'],
	],
]);
