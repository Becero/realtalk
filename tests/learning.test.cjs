const test = require('node:test');
const assert = require('node:assert/strict');
const engine = require('../.test-build/core/learning-engine.js');
const { LEVEL_ORDER } = require('../.test-build/core/models.js');
const { LESSONS } = require('../.test-build/data/lessons.data.js');
const { DIAGNOSTIC_BASE, DIAGNOSTIC_EXTRA } = require('../.test-build/data/assessment.data.js');

test('course has 18 lessons and 54 diagnostic questions', () => {
  assert.equal(LESSONS.length, 18);
  assert.equal(LEVEL_ORDER.reduce((n,l)=>n+DIAGNOSTIC_BASE[l].length+DIAGNOSTIC_EXTRA[l].length,0),54);
  for (const l of LEVEL_ORDER) {
    assert.equal(LESSONS.filter(x=>x.level===l).length,3);
    assert.equal(new Set(engine.drawDiagnostic(l,null).map(q=>q.skill)).size,3);
  }
});
test('adaptive assessment moves up and down, stopping at a boundary',()=>{
  assert.deepEqual(engine.diagnosticTransition(2,0,true),{next:3,direction:1,finished:false});
  assert.deepEqual(engine.diagnosticTransition(3,1,false),{next:2,direction:1,finished:true});
  assert.deepEqual(engine.diagnosticTransition(2,0,false),{next:1,direction:-1,finished:false});
  assert.equal(engine.diagnosticTransition(5,1,true).finished,true);
});
test('writing accepts equivalent punctuation and contractions',()=>{
  assert.equal(engine.writeMatches("I'm ready!",{answer:'I am ready.'}),true);
  assert.equal(engine.writeMatches('I am not ready',{answer:'I am ready'}),false);
});
test('levels and lessons require placement and mastery',()=>{
  const state={assessment:null,skipped:false,frontier:0,mastery:{}};
  const lessons=LESSONS.filter(l=>l.level==='A1');
  assert.equal(engine.lessonAllowed(state,lessons[0]),false);
  state.skipped=true;
  assert.equal(engine.lessonAllowed(state,lessons[0]),true);
  assert.equal(engine.levelAllowed(state,'A2'),false);
  state.mastery[lessons[0].id]={passes:1};
  assert.equal(engine.lessonAllowed(state,lessons[1]),false);
  state.mastery[lessons[0].id].passes=2;
  assert.equal(engine.lessonAllowed(state,lessons[1]),true);
  for(const l of lessons) state.mastery[l.id]={passes:2};
  assert.equal(engine.moduleReady(state,'A1'),true);
});
test('each module exam has 12 questions and requires audio and writing mastery',()=>{
  for(const l of LEVEL_ORDER) {
    const tasks=engine.generateExam(l); assert.equal(tasks.length,12);
    const all=tasks.map(t=>({skill:t.skill,ok:true}));
    assert.equal(engine.examPassed(all),true);
    const wrong=all.map(x=>({...x})); let n=0;
    for(const x of wrong) if(x.skill==='Produção escrita'&&n++<2)x.ok=false;
    assert.equal(wrong.filter(x=>x.ok).length,10);
    assert.equal(engine.examPassed(wrong),false);
  }
  assert.equal(engine.nextUnlocked(2,'B1',true),3);
  assert.equal(engine.nextUnlocked(2,'B1',false),2);
  assert.equal(engine.nextUnlocked(2,'A1',true),2);
});
test('lesson practice covers context, audio, writing, and free response',()=>{
  for(const l of LESSONS) for(let n=0;n<2;n++){
    const tasks=engine.generateLesson(l,n);
    for(const t of ['choice','listen','write','dictation','free']) assert.ok(tasks.some(x=>x.type===t),l.id+' '+t);
    assert.ok(tasks.every(x=>x.question));
  }
});
test('diagnostic retake avoids previous questions whenever alternatives exist',()=>{
  for(const level of LEVEL_ORDER){
    const first=engine.drawDiagnostic(level,null);
    const result={adaptive:true,answers:first.map((item,q)=>({level,q,item,ok:true}))};
    const next=engine.drawDiagnostic(level,result);
    const duplicates=next.filter(t=>first.some(x=>x.question===t.question&&x.text===t.text&&x.audio===t.audio&&x.answer===t.answer));
    assert.equal(duplicates.length,engine.diagnosticBlockSize(level)===6?3:0);
  }
});

test('placement requires all three independently demonstrated skills',()=>{
  const skills=['Compreensão','Escuta','Produção escrita'];
  const rows=skills.map(skill=>({skill,ok:true}));
  assert.equal(engine.diagnosticPassed(rows,'A2'),true);
  assert.equal(engine.diagnosticPassed(rows.map(x=>({...x,ok:x.skill!=='Produção escrita'})),'A2'),false);
  assert.equal(engine.diagnosticPassed(rows,'C2'),false);
  const six=[...rows,...rows];
  assert.equal(engine.diagnosticPassed(six,'C2'),true);
  assert.equal(engine.diagnosticPassed(six.map((x,i)=>({...x,ok:i!==5})),'C2'),false);
  assert.equal(engine.diagnosticPassed([{skill:'Compreensão',ok:true},{skill:'Compreensão',ok:true},{skill:'Escuta',ok:true}],'A2'),false);
});
test('old C2 placement is invalid, retest can lower the trail without discarding module tests',()=>{
  const state={assessment:{level:'C2'},skipped:false,frontier:5,mastery:{},moduleTests:{}};
  assert.equal(engine.levelAllowed(state,'C2'),false);
  assert.equal(engine.calibratedFrontier(state,1),1);
  state.assessment={level:'A2',version:engine.DIAGNOSTIC_VERSION};
  state.frontier=1;
  assert.equal(engine.levelAllowed(state,'A2'),true);
  assert.equal(engine.levelAllowed(state,'B1'),false);
  state.moduleTests.A2={passed:true};
  for(const l of LESSONS.filter(x=>x.level==='A2'))state.mastery[l.id]={passes:2};
  assert.equal(engine.calibratedFrontier(state,1),2);
  assert.equal(engine.calibratedFrontier(state,0),0);
});
test('audio questions carry descriptions, and advanced diagnostic questions have no repeated items',()=>{
  for(const level of LEVEL_ORDER){
    const tasks=engine.drawDiagnostic(level,null);
    assert.equal(tasks.length,engine.diagnosticBlockSize(level));
    assert.equal(new Set(tasks.map(x=>x.question)).size,tasks.length);
    for(const t of tasks.filter(x=>x.audio))assert.ok(t.audioContext&&!t.audioContext.includes(t.audio));
  }
});
