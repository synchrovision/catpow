<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-body--plain',
		'title' => __('メール本文（プレーンテキスト）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'type' => 'plain',
			'isHtmlMail' => false,
		],
		'isActive' => ['type', 'isHtmlMail'],
	],
	[
		'name' => 't-body--html',
		'title' => __('メール本文（HTMLメール）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'type' => 'html',
			'isHtmlMail' => true,
		],
		'isActive' => ['type', 'isHtmlMail'],
	],
]);
