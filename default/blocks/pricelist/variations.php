<?php
return array_merge($variations ?? [], [
	[
		'name' => 'pricelist--compact',
		'title' => __('料金表（狭い料金表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-pricelist is-level3 has-content-width has-content-width-small',
		],
		'keyClasses' => ['has-content-width-small'],
	],
	[
		'name' => 'pricelist--wide',
		'title' => __('料金表（広い料金表）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'classes' => 'wp-block-catpow-pricelist is-level3 has-content-width has-content-width-large',
		],
		'keyClasses' => ['has-content-width-large'],
	],
]);
