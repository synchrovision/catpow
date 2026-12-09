<?php
return array_merge($variations ?? [], [
	[
		'name' => 'code--javascript',
		'title' => __('コード（JavaScript）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'js',
		],
		'keyClasses' => ['js'],
	],
	[
		'name' => 'code--css',
		'title' => __('コード（CSS）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'css',
		],
		'keyClasses' => ['css'],
	],
	[
		'name' => 'code--scss',
		'title' => __('コード（SCSS）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'scss',
		],
		'keyClasses' => ['scss'],
	],
	[
		'name' => 'code--php',
		'title' => __('コード（PHP）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'php',
		],
		'keyClasses' => ['php'],
	],
	[
		'name' => 'code--html',
		'title' => __('コード（HTML）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'html',
		],
		'keyClasses' => ['html'],
	],
]);
