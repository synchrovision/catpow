<?php
return array_merge($variations ?? [], [
	[
		'name' => 'image--snap',
		'title' => __('画像（スナップ）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-snap',
		],
		'keyClasses' => ['is-style-snap'],
	],
	[
		'name' => 'image--circle',
		'title' => __('画像（丸型）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-circle',
		],
		'keyClasses' => ['is-style-circle'],
	],
	[
		'name' => 'image--cover',
		'title' => __('画像（カバー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-cover',
		],
		'keyClasses' => ['is-style-cover'],
	],
]);
