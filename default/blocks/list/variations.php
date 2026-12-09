<?php
return array_merge($variations ?? [], [
	[
		'name' => 'list--annotation',
		'title' => __('リスト（注釈）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-annotation',
		],
		'keyClasses' => ['is-style-annotation'],
	],
	[
		'name' => 'list--circle',
		'title' => __('リスト（丸）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-circle',
		],
		'keyClasses' => ['is-style-circle'],
	],
	[
		'name' => 'list--caret',
		'title' => __('リスト（矢印）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-caret',
		],
		'keyClasses' => ['is-style-caret'],
	],
	[
		'name' => 'list--square',
		'title' => __('リスト（四角）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-square',
		],
		'keyClasses' => ['is-style-square'],
	],
	[
		'name' => 'list--star',
		'title' => __('リスト（星）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-star',
		],
		'keyClasses' => ['is-style-star'],
	],
	[
		'name' => 'list--check',
		'title' => __('リスト（チェック）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-check',
		],
		'keyClasses' => ['is-style-check'],
	],
	[
		'name' => 'list--caution',
		'title' => __('リスト（注意）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-caution',
		],
		'keyClasses' => ['is-style-caution'],
	],
]);
