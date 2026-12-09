<?php
return array_merge($variations ?? [], [
	[
		'name' => 'sidebar-articlenav--hierarchy',
		'title' => __('記事内目次（階層表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-sidebar-articlenav',
		],
		'isActive' => ['classes'],
	],
	[
		'name' => 'sidebar-articlenav--top-level',
		'title' => __('記事内目次（最上位の見出しのみ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-sidebar-articlenav is-top-level-only',
		],
		'keyClasses' => ['is-top-level-only'],
	],
]);
