<?php
return array_merge($variations ?? [], [
	[
		'name' => 'lightbox--thumbnail',
		'title' => __('ライトボックス（サムネイル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-lightbox is-level4 has-item-size-medium has-image has-title has-caption is-type-thumbnail',
		],
		'keyClasses' => ['is-type-thumbnail'],
	],
	[
		'name' => 'lightbox--flat',
		'title' => __('ライトボックス（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-lightbox is-level4 has-item-size-medium has-image has-title has-caption is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
	[
		'name' => 'lightbox--card',
		'title' => __('ライトボックス（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-lightbox is-level4 has-item-size-medium has-image has-title has-caption is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
]);
