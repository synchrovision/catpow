<?php
return array_merge($variations ?? [], [
	[
		'name' => 'media-text--card',
		'title' => __('メディアとテキスト（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-card',
		],
		'keyClasses' => ['is-style-card'],
	],
	[
		'name' => 'media-text--frame',
		'title' => __('メディアとテキスト（フレーム）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'is-style-frame',
		],
		'keyClasses' => ['is-style-frame'],
	],
]);
