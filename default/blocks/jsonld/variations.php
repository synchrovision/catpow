<?php
return array_merge($variations ?? [], [
	[
		'name' => 'jsonld--article',
		'title' => __('構造化データ（記事）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'json' => '{"@context":"https://schema.org/","@type":"Article","headline":""}',
		],
		'isActive' => ['json'],
	],
	[
		'name' => 'jsonld--organization',
		'title' => __('構造化データ（組織）', 'catpow'),
		'scope' => ['inserter'],
		'attributes' => [
			'json' => '{"@context":"https://schema.org/","@type":"Organization","name":""}',
		],
		'isActive' => ['json'],
	],
]);
