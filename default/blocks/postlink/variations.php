<?php
return array_merge($variations ?? [], [
	[
		'name' => 'postlink--text',
		'title' => __('投稿リンク（テキスト）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 is-type-text',
		],
		'keyClasses' => ['is-type-text'],
	],
	[
		'name' => 'postlink--button',
		'title' => __('投稿リンク（ボタン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'is-level3 is-type-button',
		],
		'keyClasses' => ['is-type-button'],
	],
]);
