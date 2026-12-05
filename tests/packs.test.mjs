import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
const read=p=>JSON.parse(readFileSync(new URL('../'+p,import.meta.url),'utf8'));
const packs=read('packs/index.json');
const schema=read('schema.json');
test('all approved packs are present, complete and use only bounded palette data',()=>{
assert.equal(packs.length,10);assert.equal(new Set(packs.map(p=>p.id)).size,10);
assert.equal(readdirSync(new URL('../packs/',import.meta.url)).filter(p=>p.endsWith('.json')).length,11);
for(const p of packs){assert.deepEqual(p,read('packs/'+p.id+'.json'));assert.deepEqual(Object.keys(p).sort(),schema.required.slice().sort());assert.equal(p.schemaVersion,1);assert.match(p.id,/^[a-z0-9][a-z0-9-]{0,47}$/);assert.ok(schema.properties.style.enum.includes(p.style));assert.deepEqual(Object.keys(p.colors).sort(),schema.properties.colors.required.slice().sort());for(const colors of Object.values(p.colors)){assert.deepEqual(Object.keys(colors).sort(),['accent','dark','ink','light']);for(const value of Object.values(colors))assert.match(value,/^#[a-f0-9]{6}$/i);}}
});
test('gallery embeds the exact manifest collection and retains original marks',()=>{const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');const embedded=html.match(/const manifests=(\[.*\]);/);assert.ok(embedded);assert.deepEqual(JSON.parse(embedded[1]),packs);const original=read('reference/tsugi-original/inventory.json');assert.equal(original.labels.length,17);for(const row of original.labels)assert.ok(html.includes(row.label));});
