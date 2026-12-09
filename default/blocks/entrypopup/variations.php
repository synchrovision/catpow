<?php
return array_merge($variations ?? [], [
	[
		'name' => 'entrypopup--site',
		'title' => __('入場ポップアップ（サイトで一回）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'target' => 'site',
		],
		'isActive' => ['target'],
	],
	[
		'name' => 'entrypopup--page',
		'title' => __('入場ポップアップ（ページで一回）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'target' => 'page',
		],
		'isActive' => ['target'],
	],
	[
		'name' => 'entrypopup--every',
		'title' => __('入場ポップアップ（毎回表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'target' => 'every',
		],
		'isActive' => ['target'],
	],
]);
