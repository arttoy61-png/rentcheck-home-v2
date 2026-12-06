const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const window={};
vm.runInNewContext(fs.readFileSync('data/housing-list-state.js','utf8'),{window,Intl,Date,URL});
const api=window.RentCheckHousingList;
assert.equal(api.today(new Date('2026-10-01T14:59:59Z')),'2026-10-01');
assert.equal(api.today(new Date('2026-10-01T15:00:00Z')),'2026-10-02');
const items=[
  {application_start:'2026-10-01',deadline:'2026-10-02'},
  {application_start:'2026-10-03',deadline:'2026-10-05'},
  {deadline:'2026-09-30'},
  {open_state:'접수중'},
  {application_start:'2026-10-04',deadline:'2026-10-02'},
  {application_start:'2026-02-30',deadline:'2026-10-02'},
];
assert.deepEqual(items.map(i=>api.state(i,'2026-10-02')),['open','upcoming','closed','unknown','unknown','unknown']);
assert.equal(api.counts([]).active,0);
assert.equal(api.counts(Array(80).fill(items[0]),'2026-10-02').open,80);
assert.equal(api.counts(items,'2026-10-02').active,2);
assert.equal(api.state(items[0],'2026-10-03'),'closed');
console.log('Housing state fixtures passed: KST boundary, open/upcoming/closed/unknown, invalid/missing dates, empty and large lists.');

const patches=JSON.parse(fs.readFileSync('public-housing/source-supplements.json','utf8')).items;
const fixture=id=>{const p=patches.find(x=>x.id===id);return {...p,url:p.schedule_evidence.url};};
const star=fixture('SH:seq:314336'), safe=fixture('SH:seq:313843');
const stateAt=(i,s)=>{const now=new Date(s+'+09:00');return api.state(i,api.today(now),now);};
assert.equal(stateAt(star,'2026-12-06T10:00:00'),'upcoming');
assert.equal(stateAt(star,'2026-12-08T17:59:59'),'open');
assert.equal(stateAt(star,'2026-12-08T18:00:00'),'closed');
assert.match(api.scheduleText(star),/18:00 마감.*시작시각 미확인/);
assert.equal(api.normalize({...star,id:'SH:seq:0'}).deadline_at,undefined);
assert.equal(stateAt(safe,'2026-12-14T09:59:59'),'upcoming');
assert.equal(stateAt(safe,'2026-12-14T10:00:00'),'open');
assert.equal(stateAt(safe,'2026-12-16T17:00:00'),'closed');
assert.match(api.scheduleText(safe),/12\/14 10:00~12\/16 17:00/);
console.log('December SH fixtures passed: default visibility, exact endpoints, and no invented start hour.');
