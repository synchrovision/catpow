<?php
return array_merge($variations ?? [], [
	[
		'name' => 't-box--regular',
		'title' => __('メール用ボックス（通常背景）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-box has-mail-content-width has-bg-normal',
		],
		'keyClasses' => ['has-bg-normal'],
	],
	[
		'name' => 't-box--strong',
		'title' => __('メール用ボックス（強調背景）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-box has-mail-content-width has-bg-strong',
		],
		'keyClasses' => ['has-bg-strong'],
	],
	[
		'name' => 't-box--achromatic',
		'title' => __('メール用ボックス（白黒背景）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-t-box has-mail-content-width has-bg-achromatic',
		],
		'keyClasses' => ['has-bg-achromatic'],
	],
]);
