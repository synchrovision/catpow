<?php
return array_merge($variations ?? [], [
	[
		'name' => 'progress--input',
		'title' => __('進捗（入力）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'post' => 'default',
			'step' => 0,
		],
		'isActive' => ['post', 'step'],
	],
	[
		'name' => 'progress--review',
		'title' => __('進捗（確認）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'post' => 'default',
			'step' => 1,
		],
		'isActive' => ['post', 'step'],
	],
	[
		'name' => 'progress--send',
		'title' => __('進捗（送信）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'post' => 'default',
			'step' => 2,
		],
		'isActive' => ['post', 'step'],
	],
]);
