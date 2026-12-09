<?php
return array_merge($variations ?? [], [
	[
		'name' => 'countdown--compact',
		'title' => __('カウントダウン（小さな表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-countdown has-font-size has-font-size-small',
		],
		'keyClasses' => ['has-font-size-small'],
	],
	[
		'name' => 'countdown--large',
		'title' => __('カウントダウン（大きな表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-countdown has-font-size has-font-size-large',
		],
		'keyClasses' => ['has-font-size-large'],
	],
]);
