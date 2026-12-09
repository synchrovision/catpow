<?php
return array_merge($variations ?? [], [
	[
		'name' => 'panes--regular',
		'title' => __('ペイン（標準）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-panes is-level3',
		],
		'isActive' => ['classes'],
	],
	[
		'name' => 'panes--symbol',
		'title' => __('ペイン（シンボル付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-panes is-level3 has-symbol',
		],
		'keyClasses' => ['has-symbol'],
	],
]);
