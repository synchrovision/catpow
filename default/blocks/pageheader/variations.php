<?php
return array_merge($variations ?? [], [
	[
		'name' => 'pageheader--compact',
		'title' => __('ページヘッダー（コンパクト）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-pageheader is-level1 has-color-scheme-inverted is-size-small',
		],
		'keyClasses' => ['is-size-small'],
	],
	[
		'name' => 'pageheader--breadcrumb',
		'title' => __('ページヘッダー（パンくず付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-pageheader is-level1 has-color-scheme-inverted is-size-medium has-breadcrumb',
		],
		'keyClasses' => ['has-breadcrumb'],
	],
]);
