<?php
return array_merge($variations ?? [], [
	[
		'name' => 'pricecard--unit-before',
		'title' => __('価格カード（単位を価格の前に表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-pricecard is-level3 has-content-width has-item-size-medium has-image has-title has-spec has-unit-before',
		],
		'keyClasses' => ['has-unit-before'],
	],
	[
		'name' => 'pricecard--unit-after',
		'title' => __('価格カード（単位を価格の後に表示）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-pricecard is-level3 has-content-width has-item-size-medium has-image has-title has-spec has-unit-after',
		],
		'keyClasses' => ['has-unit-after'],
	],
]);
