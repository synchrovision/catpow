<?php
return array_merge($variations ?? [], [
	[
		'name' => 'leavepopup--site',
		'title' => __('離脱ポップアップ（サイト離脱時）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'target' => 'site',
		],
		'isActive' => ['target'],
	],
	[
		'name' => 'leavepopup--page',
		'title' => __('離脱ポップアップ（ページ離脱時）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'target' => 'page',
		],
		'isActive' => ['target'],
	],
]);
