<?php
return array_merge($variations ?? [], [
	[
		'name' => 'artframe--compact',
		'title' => __('アートフレーム（コンパクト）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-artframe has-color-scheme-inverted has-padding-inline-small has-padding-top-small has-padding-bottom-small',
		],
		'keyClasses' => ['has-padding-top-small', 'has-padding-bottom-small'],
	],
	[
		'name' => 'artframe--wide',
		'title' => __('アートフレーム（上下余白広め）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-artframe has-color-scheme-inverted has-padding-inline-small has-padding-top-x-large has-padding-bottom-x-large',
		],
		'keyClasses' => ['has-padding-top-x-large', 'has-padding-bottom-x-large'],
	],
]);
