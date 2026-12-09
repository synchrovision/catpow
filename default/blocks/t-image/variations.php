<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-image--full',
		'title' => __('メール用画像（全幅画像）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'width' => '100%',
		],
		'isActive' => ['width'],
	],
	[
		'name' => 't-image--half',
		'title' => __('メール用画像（半幅画像）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'width' => '50%',
		],
		'isActive' => ['width'],
	],
]);
