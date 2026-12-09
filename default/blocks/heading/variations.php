<?php
return [
    [
        "name"=>"heading--header",
        "title"=>__("見出し（ヘッダー）","catpow"),
        "scope"=>['transform'],
        "isDefault"=>false,
        "attributes"=>[
            "level"=>2,
            "className"=>"is-level2 has-heading-type has-heading-type-header"
        ],
        "keyClasses"=>["has-heading-type-header"],
    ],
    [
        "name"=>"heading--headline",
        "title"=>__("見出し（ヘッドライン）","catpow"),
        "scope"=>['transform'],
        "isDefault"=>false,
        "attributes"=>[
            "level"=>2,
            "className"=>"is-level2 has-heading-type has-heading-type-headline"
        ],
        "keyClasses"=>["has-heading-type-headline"],
    ],
    [
        "name"=>"heading--catch",
        "title"=>__("見出し（キャッチ）","catpow"),
        "scope"=>['transform'],
        "isDefault"=>false,
        "attributes"=>[
            "level"=>2,
            "className"=>"is-level2 has-heading-type has-heading-type-catch"
        ],
        "keyClasses"=>["has-heading-type-catch"],
    ]
];