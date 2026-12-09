<?php
return array_merge($variations ?? [], [
	[
		'name' => 'tabs--label',
		'title' => __('タブ（ラベル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-tabs is-level3 is-style-flat is-type-label',
		],
		'keyClasses' => ['is-type-label'],
	],
	[
		'name' => 'tabs--bar',
		'title' => __('タブ（バー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-tabs is-level3 is-style-flat is-type-bar',
		],
		'keyClasses' => ['is-type-bar'],
	],
	[
		'name' => 'tabs--panel',
		'title' => __('タブ（パネル）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-tabs is-level3 is-style-flat is-type-panel',
		],
		'keyClasses' => ['is-type-panel'],
	],
]);
