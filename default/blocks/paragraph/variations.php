<?php
return array_merge($variations ?? [], [
	[
		'name' => 'paragraph--heading',
		'title' => __('段落（見出し風）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'has-text-type-heading has-text-type',
		],
		'keyClasses' => ['has-text-type-heading'],
	],
	[
		'name' => 'paragraph--lead',
		'title' => __('段落（リード）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'has-text-type-lead has-text-type',
		],
		'keyClasses' => ['has-text-type-lead'],
	],
	[
		'name' => 'paragraph--paragraph',
		'title' => __('段落（本文）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'has-text-type-paragraph has-text-type',
		],
		'keyClasses' => ['has-text-type-paragraph'],
	],
	[
		'name' => 'paragraph--caption',
		'title' => __('段落（注釈）', 'catpow'),
		'scope' => ['inserter', 'transform'],
		'attributes' => [
			'className' => 'has-text-type-caption has-text-type',
		],
		'keyClasses' => ['has-text-type-caption'],
	],
]);
