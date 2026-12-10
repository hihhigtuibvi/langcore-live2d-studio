import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { PNG } from 'pngjs';
const read = p => JSON.parse(fs.readFileSync(new URL('../'+p, import.meta.url), 'utf8'));
const rig = read('public/characters/deino/rig.json');
test('Deino pack uses matching registry and public manifests', () => {
  assert.deepEqual(read('src/characters/deino/pack.json'), read('public/characters/deino/pack.json'));
  assert.equal(rig.schema,2);
  assert.equal(rig.parts.length,5);
  assert.equal(new Set(rig.parts.map(p=>p.id)).size,rig.parts.length);
});
test('Each texture decodes and matches its mesh bounds', () => {
  const ids = new Set(rig.parts.map(p=>p.id));
  for (const p of rig.parts) {
    const png = PNG.sync.read(fs.readFileSync(new URL('../public/'+p.src.replace(/^\.\//,''), import.meta.url)));
    assert.equal(png.width,p.bounds.w,p.id);
    assert.equal(png.height,p.bounds.h,p.id);
    assert.ok(p.bounds.x>=0 && p.bounds.y>=0 && p.bounds.x+p.bounds.w<=rig.canvasWidth && p.bounds.y+p.bounds.h<=rig.canvasHeight,p.id);
    assert.ok(p.meshRows>0 && p.meshCols>0,p.id);
    if (p.clipBy) assert.ok(ids.has(p.clipBy),p.id);
  }
});
test('Surface mouth overlays draw above and clip to the head', () => {
  const head=rig.parts.find(p=>p.id==='face_base');
  for (const id of ['mouth_cavity_surface','mouth_pout_surface']) {
    const p=rig.parts.find(p=>p.id===id);
    assert.ok(p.zIndex>head.zIndex);
    assert.equal(p.clipBy,head.id);
    assert.ok(p.bounds.x>=head.bounds.x && p.bounds.y>=head.bounds.y && p.bounds.x+p.bounds.w<=head.bounds.x+head.bounds.w && p.bounds.y+p.bounds.h<=head.bounds.y+head.bounds.h);
  }
});
