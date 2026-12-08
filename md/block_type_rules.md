# BlockType共通ルール

## ブロックの選択と配置

- GetActiveBlockTypeListでサイトに登録されているブロックを確認し、使用するブロックの `attributes`、`supports`、`variations` をGetBlockTypeで確認する。個別のブロック定義を優先する。
- `parent` が指定されている場合は指定ブロックの直下に置き、`ancestor` が指定されている場合は指定ブロックの配下に置く。子ブロックは親の `allowed_blocks` とエディターの `InnerBlocks` の制約に従う。
- 本文を子ブロックとして持つ場合は、対応する位置に子ブロックを順に配置する。例えば `catpow/section` の見出しは `title` に、本文は子ブロックに設定する。`catpow/tabs` では `items` の各タブに対応する `catpow/tabscontent` を同じ順序で置き、`index` を0から設定する。
- バリエーションを使う場合は、定義の `attributes` を初期値として使う。`keyClasses` が指定されている場合は、バリエーションの判定に必要なクラスを保持する。

## attributes

- 属性名は大文字小文字も含めて定義どおりに指定する。構造や表示に必要な既定値を保ち、タイトル・本文・画像・リンクなどのサンプル値は記事用の内容に置き換える。
- 生成器に属性を渡す際は、`source` が指定された属性も入力に含める。保存形式を組み立てる場合、通常は `source` のない永続属性をブロックコメントのJSONに、`source` のある属性を保存HTMLに反映する。`html` は要素の内部HTML、`text` はテキスト、`attribute` は指定のHTML属性に対応する。個別の `gen.php` や `save` に従って保存する。
- リッチテキストは属性定義と既定値に沿った形式で渡す。インライン装飾を入れる場合は必要なHTMLタグを使う。

### classes

- `classes` は空白区切りのクラス文字列。コアブロックでは、対応する属性がある場合は `className` を使う。
- 既定値に `wp-block-*` や `cp-buttons` などの構造用クラスが含まれる場合は保持する。`bodyClasses` や項目の `classes` など、部位ごとの属性でも同様に必要な構造用クラスを保持する。
- `supports.level` が有効なら、記事内の階層に合わせて `is-level1` から `is-level6` のいずれか1つを指定する。レベルを変える際は既存のレベルクラスを置き換える。
- `supports.color` が有効で色を指定する場合は、共通の色選択が出力する形式を使う。例えば `has-color2` は絶対指定、`has-color_2` は相対指定、`has-color--2` は固定指定。色コンテキスト用の `color` 属性を持つブロックでは、クラスと対応する値を設定する。
- `selectiveClasses` の選択肢に従う。同じ設定の排他的な選択肢は1つに絞り、親の選択に依存する設定は対応する親クラスと組み合わせる。例えば `catpow/listed` のタイトルとキャプションを表示するには `has-header has-title has-title-caption` を設定する。本文・画像・リンクなども、データと表示用クラスをそろえる。

### vars

- `vars` はインラインスタイルに反映されるオブジェクト。CSSカスタムプロパティは `--cp-size-i-custom` のように定義されたキーをそのまま使い、長さには必要な単位を付ける。
- カスタム設定は対応するクラスと組み合わせる。例えばカスタムのアイテムサイズは `has-item-size-custom` と `vars` の `--cp-size-i-custom` を対応させる。ヘッダーや本文のスタイルは、ブロックの定義に従って `headerVars` や `bodyVars` などに設定する。

### HeadingTag

- `HeadingTag` を持つブロックでは、記事の見出し階層に合わせて `h1` から `h6` を指定する。レベルクラスも使う場合はタグと番号をそろえる。例えば `HeadingTag: "h2"` には `is-level2` を使う。
- `SubHeadingTag` が定義されている場合は、副見出しの階層に合わせて設定する。`core/heading` では見出しレベルを数値の `level` で指定する。

### items・rowsなどの繰り返し属性

- `source: "query"` または `type: "query"` の値は、`query` に定義されたキーを持つオブジェクトの配列。表示する順に並べる。表の `rows[].cells[]` のような入れ子も同じ規則に従う。
- リンクやボタンのキーは個別の属性定義に従う。共通フィルターが追加する例として、リンク先の `linkHref`、リンクボタンのラベル `buttonText` とリンク先 `buttonHref` がある。
- 画像は対象部位の属性にURLと代替テキストを設定する。例えば `src` と `alt`、ヘッダー画像なら `headerImageSrc` と `headerImageAlt` を使う。
- 固定の項目を持つ記事では `items` や `rows` に必要な内容を設定する。`doLoop` や `isTemplate` は、動的な取得やテンプレート機能を使う場合に、そのブロックの定義に沿って設定する。
