<?php
return array_merge($variations ?? [], [
	[
		'name' => 'flow--flat',
		'title' => __('フロー（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-flow has-counter is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
	[
		'name' => 'flow--card',
		'title' => __('フロー（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-flow has-counter is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
	[
		'name' => 'flow--timeline',
		'title' => __('フロー（タイムライン）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-flow has-counter is-type-timeline',
		],
		'keyClasses' => ['is-type-timeline'],
	],
]);
