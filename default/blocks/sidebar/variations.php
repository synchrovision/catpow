<?php
return array_merge($variations ?? [], [
	[
		'name' => 'sidebar--left',
		'title' => __('サイドバー（左サイドバー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-sidebar is-stuck is-stuck-bottom has-item-size-small is-align-left',
		],
		'keyClasses' => ['is-align-left'],
	],
	[
		'name' => 'sidebar--right',
		'title' => __('サイドバー（右サイドバー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-sidebar is-stuck is-stuck-bottom has-item-size-small is-align-right',
		],
		'keyClasses' => ['is-align-right'],
	],
]);
