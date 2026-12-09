<?php
return array_merge($variations ?? [], [
	[
		'name' => 'listed--card',
		'title' => __('一覧（カード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-listed is-level3 has-content-width has-spacing-type-block has-item-size-medium has-header has-title has-title-caption has-image has-text has-link is-type-card',
		],
		'keyClasses' => ['is-type-card'],
	],
	[
		'name' => 'listed--flat',
		'title' => __('一覧（フラット）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-listed is-level3 has-content-width has-spacing-type-block has-item-size-medium has-header has-title has-title-caption has-image has-text has-link is-type-flat',
		],
		'keyClasses' => ['is-type-flat'],
	],
]);
