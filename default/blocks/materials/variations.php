<?php
return array_merge($variations ?? [], [
	[
		'name' => 'materials--regular',
		'title' => __('材料（標準）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-materials is-level3',
			'HeadingTag' => 'h3',
			'SubHeadingTag' => 'h4',
		],
		'keyClasses' => ['is-level3'],
	],
	[
		'name' => 'materials--nested',
		'title' => __('材料（小見出し用）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-materials is-level4',
			'HeadingTag' => 'h4',
			'SubHeadingTag' => 'h5',
		],
		'keyClasses' => ['is-level4'],
	],
]);
