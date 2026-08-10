// Decode payload.b64 into readable JSON:  node decode.mjs > data.json
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';

const b64 = readFileSync(new URL('./payload.b64', import.meta.url), 'utf8').trim();
const db = JSON.parse(gunzipSync(Buffer.from(b64, 'base64')).toString('utf8'));

// db.notice  — how and when this data was modified (Arphic PL §2(a))
// db.box     — paths are Y-down integers on this em box
// db.chars   — { "口": { s: [SVG path strings], n: strokeCount } }
// db.readings, db.primary, db.cascade — pinyin indexes (Unicode Han Database)
process.stdout.write(JSON.stringify(db, null, 1));
