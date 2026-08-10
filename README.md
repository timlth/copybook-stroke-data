# Copybook stroke data (modified)

Modified Chinese character stroke data, published to satisfy section 2(b) of
the Arphic Public License. It is the dataset used by the Chinese Copybook
Generator; the application itself is a separate, independent work and is not
covered by this licence or included here.

## Contents

| File | |
|---|---|
| `payload.b64` | The modified data: gzipped JSON, base64-encoded. 3487 characters. |
| `decode.mjs` | `node decode.mjs > data.json` to read it. |
| `ARPHICPL.TXT` | The licence, unaltered. |

## Provenance and modifications

Stroke outlines derived from hanzi-writer-data 2.0.1, which takes them from
the Make Me A Hanzi project, which extracted them from fonts by Arphic
Technology Co., Ltd. Licensed under the Arphic Public License; see
ARPHICPL.TXT, distributed unaltered alongside this file.

Modified on 2026-08-10 by the Copybook Generator build pipeline, as follows:
  1. Y axis flipped from font-style (Y up, em box -124..900) to Y-down,
     via y' = 900 - y.
  2. Coordinates scaled from a 1024 em box to 512 and rounded to integers.
  3. Path commands rewritten from absolute to relative form.
  4. The "medians" field removed from every character.
  5. Character set reduced to 通用规范汉字表 tier 1 (kTGH serial <= 3500)
     having at most 20 strokes and at least one Mandarin reading.
  6. Whitespace stripped from path data.

The complete modified dataset is available from https://github.com/timlth/copybook-stroke-data

## Licence

This data is licensed under the Arphic Public License; see `ARPHICPL.TXT`.
You may copy, modify and redistribute it under those terms.

Pinyin readings and the character list are derived from the Unicode Han
Database (Unihan), used under the Unicode licence. The Unicode Consortium
retains copyright in that data.
