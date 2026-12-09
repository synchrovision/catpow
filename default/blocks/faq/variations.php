<?php
return array_merge($variations ?? [], [
	[
		'name' => 'faq--accordion',
		'title' => __('よくある質問（アコーディオン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-faq is-level3 is-accordion',
		],
		'keyClasses' => ['is-accordion'],
	],
	[
		'name' => 'faq--counter',
		'title' => __('よくある質問（連番付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-faq is-level3 has-counter',
		],
		'keyClasses' => ['has-counter'],
	],
	[
		'name' => 'faq--subheading',
		'title' => __('よくある質問（回答見出し付き）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-faq is-level3 has-sub-title',
		],
		'keyClasses' => ['has-sub-title'],
	],
]);
