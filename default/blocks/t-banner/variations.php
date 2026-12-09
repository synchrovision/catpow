<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-banner--full',
		'title' => __('メール用バナー（全幅バナー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'width' => '100%',
		],
		'isActive' => ['width'],
	],
	[
		'name' => 't-banner--half',
		'title' => __('メール用バナー（半幅バナー）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'width' => '50%',
		],
		'isActive' => ['width'],
	],
]);
