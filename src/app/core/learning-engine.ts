import { ChoiceQuestion, DiagnosticAnswer, DiagnosticResult, ExerciseAnswer, Level, Lesson, LEVEL_ORDER, ProgressState, Skill, Task, rank } from './models';
import { DIAGNOSTIC_BASE, DIAGNOSTIC_EXTRA } from '../data/assessment.data';
import { EXAMS } from '../data/exams.data';
import { LESSONS } from '../data/lessons.data';

export const PASS_THRESHOLD = .8;
export const DIAGNOSTIC_VERSION = 3;
export const DIAGNOSTIC_SKILLS: Skill[] = ['Compreensão','Escuta','Produção escrita'];
export const diagnosticBlockSize = (level:Level) => rank(level)>=3 ? 6 : 3;
export function diagnosticPassed(rows:{skill:Skill;ok:boolean}[], level:Level):boolean {
  const each=diagnosticBlockSize(level)/3;
  return rows.length===diagnosticBlockSize(level)&&DIAGNOSTIC_SKILLS.every(skill=>rows.filter(r=>r.skill===skill).length===each&&rows.filter(r=>r.skill===skill&&r.ok).length===each);
}
export function validPlacement(result:DiagnosticResult|null):boolean {return result?.version===DIAGNOSTIC_VERSION;}
export function calibratedFrontier(state:ProgressState, placement:number):number {
  let next=placement;
  while(next<LEVEL_ORDER.length-1&&state.moduleTests?.[LEVEL_ORDER[next]]?.passed&&moduleReady(state,LEVEL_ORDER[next]))next++;
  return next;
}
export function shuffle<T>(source: readonly T[]): T[] {
  const result = [...source];
  for (let i=result.length-1;i>0;i--) { const j=Math.floor(Math.random()*(i+1)); [result[i],result[j]]=[result[j],result[i]]; }
  return result;
}
export function normalizeWriting(text: string): string {
  return text.replace(/\bi['’]m\b/gi,'I am').replace(/\bi['’]ve\b/gi,'I have').replace(/\bi['’]ll\b/gi,'I will')
    .replace(/\bi['’]d like\b/gi,'I would like').replace(/\bi['’]d\b/gi,'I would')
    .replace(/\byou['’]re\b/gi,'you are').replace(/\bwe['’]re\b/gi,'we are').replace(/\bthey['’]re\b/gi,'they are')
    .replace(/\b(she|he|it)['’]s\b/gi,'$1 is').replace(/\bwe['’]ve\b/gi,'we have')
    .replace(/\bcan['’]t\b/gi,'cannot').replace(/\bcan not\b/gi,'cannot')
    .replace(/\bdon['’]t\b/gi,'do not').replace(/\bdoesn['’]t\b/gi,'does not').replace(/\bdidn['’]t\b/gi,'did not')
    .replace(/\bwon['’]t\b/gi,'will not').replace(/\bwouldn['’]t\b/gi,'would not').replace(/\bwe['’]ll\b/gi,'we will')
    .toLowerCase().replace(/[’']/g,'').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim();
}
export function writeMatches(input: string, task: Task): boolean {
  return [task.answer,...(task.variants ?? [])].some(a=>!!a&&normalizeWriting(a)===normalizeWriting(input));
}
export function choiceTask(q: ChoiceQuestion, skill: Skill, key: string): Task {
  const options=shuffle(q.options);
  return {type:'choice',key,skill,question:q.question,options,correct:options.indexOf(q.options[q.correct]),why:q.why};
}
export function diagnosticItem(row: DiagnosticAnswer): Task {
  return row.item ?? DIAGNOSTIC_BASE[row.level][row.q];
}
export function drawDiagnostic(level: Level, previous: DiagnosticResult|null): Task[] {
  const bank=[...DIAGNOSTIC_BASE[level],...DIAGNOSTIC_EXTRA[level]];
  const past=previous?.adaptive?previous.answers.filter((a): a is DiagnosticAnswer=>typeof a==='object'&&a!==null&&a.level===level).map(diagnosticItem):[];
  return shuffle(DIAGNOSTIC_SKILLS.flatMap(skill=>{
    const group=bank.filter(q=>q.skill===skill);
    const fresh=group.filter(q=>!past.some(p=>p.question===q.question&&p.text===q.text&&p.audio===q.audio&&p.answer===q.answer));
    const count=diagnosticBlockSize(level)/3;
    const candidates=[...shuffle(fresh),...shuffle(group.filter(q=>!fresh.includes(q)))].slice(0,count);
    return candidates.map(task=>{
      if (!task.options) return {...task};
      const options=shuffle(task.options);
      return {...task,options,correct:options.indexOf(task.options[task.correct!])};
    });
  }));
}
export function diagnosticTransition(current:number,direction: -1|0|1,passed:boolean): {next:number;direction:-1|0|1;finished:boolean} {
  if(direction===0) return {next:current+(passed?1:-1),direction:passed?1:-1,finished:(passed&&current===5)||(!passed&&current===0)};
  if(direction===1) return {next:passed?Math.min(5,current+1):Math.max(0,current-1),direction,finished:!passed||current===5};
  return {next:passed||current===0?current:current-1,direction,finished:passed||current===0};
}
export function lessonPasses(state: ProgressState,id:string): number { return Math.min(2,state.mastery[id]?.passes??0); }
export function levelAllowed(state: ProgressState,level: Level): boolean { return (validPlacement(state.assessment)||state.skipped)&&rank(level)>=0&&rank(level)<=state.frontier; }
export function lessonAllowed(state: ProgressState, lesson: Lesson): boolean {
  const list=LESSONS.filter(x=>x.level===lesson.level);const i=list.findIndex(x=>x.id===lesson.id);
  return levelAllowed(state,lesson.level)&&i>=0&&(i===0||lessonPasses(state,list[i-1].id)>=2);
}
export function moduleReady(state: ProgressState,level: Level): boolean {
  return LESSONS.filter(x=>x.level===level).every(x=>lessonPasses(state,x.id)>=2);
}
function listenTask(l: Lesson,i:number,key:string): Task {
  const line=l.dialog[i],options=shuffle(l.dialog.map(x=>x[2]));
  return {type:'listen',skill:'Escuta',key,question:'Ouça a fala e escolha o sentido correto',audio:line[1],audioContext:l.scene+' Você ouve '+(line[0]==='You'?'a sua fala':line[0])+' durante a conversa.',options,correct:options.indexOf(line[2]),why:line[1]+' — '+line[2]};
}
function writeTask(l: Lesson,i:number,key:string):Task {
  const p=l.phrases[i];const line=p[0].includes('…')||p[0].includes('...')?l.dialog[(i+1)%l.dialog.length]:null;
  const answer=line?line[1]:p[0],context=line?line[2]:p[1];
  return {type:'write',skill:'Produção escrita',key,question:'Traduza para o inglês usando a expressão aprendida',context,answer,why:'Uma forma natural de expressar isso é: '+answer};
}
export function generateLesson(l: Lesson,round:number):Task[] {
  const tasks=l.questions.map((q,i)=>choiceTask(q,i===0?'Compreensão':'Estrutura',l.id+'-q'+i));
  const [en,pt]=l.phrases[0],words=en.replace(/[.!?]+$/,'').split(/\s+/);
  if(words.length>1) tasks.push({type:'order',skill:'Estrutura',key:l.id+'-order',question:'Organize a expressão em inglês',context:pt,words:shuffle(words.map((w,i)=>({w,i}))),answer:en,why:'A ordem natural é: '+en});
  const alternatives=shuffle(l.phrases.map(x=>x[0]));
  tasks.push({type:'choice',skill:'Compreensão',key:l.id+'-translate',question:'Como você diria: “'+l.phrases[1][1]+'”?',options:alternatives,correct:alternatives.indexOf(l.phrases[1][0]),why:l.phrases[1].join(' = ')});
  tasks.push(listenTask(l,round%2===0?0:3,l.id+'-listen-'+round));
  tasks.push(writeTask(l,round%2===0?1:2,l.id+'-write-'+round));
  const d=l.dialog[round%2===0?1:3];
  tasks.push({type:'dictation',skill:'Produção escrita',key:l.id+'-dict-'+round,question:'Escreva o que você ouviu',audio:d[1],audioContext:l.scene+' Ouça uma fala do diálogo e escreva o que foi dito.',answer:d[1],why:'A frase que você ouviu: '+d[1]});
  return [...shuffle(tasks),{type:'free',skill:'Conversação',key:l.id+'-free',question:l.prompt,context:l.scene,model:l.model,check:l.check}];
}
export function generateExam(level: Level):Task[] {
  return shuffle(LESSONS.filter(l=>l.level===level).flatMap(l=>[
    choiceTask(EXAMS[l.id][0],'Compreensão',l.id+'-exam-read'),choiceTask(EXAMS[l.id][1],'Estrutura',l.id+'-exam-grammar'),
    listenTask(l,2,l.id+'-exam-listen'),writeTask(l,0,l.id+'-exam-writing')
  ]));
}
export function correctAnswer(t:Task):string { return t.answer??t.options?.[t.correct??-1]??t.model??''; }
export function submittedAnswer(t:Task,a:ExerciseAnswer):string {
  if(t.options) return t.options[a.picked??-1]??'';
  if(t.type==='order') return a.ordered.map(i=>t.words?.find(w=>w.i===i)?.w??'').join(' ');
  return a.input;
}
export function isAnswered(t:Task,a:ExerciseAnswer):boolean {
  if(t.type==='free') return true;
  if(t.options) return a.picked!==undefined;
  if(t.type==='order') return a.ordered.length===(t.words?.length??0);
  return a.input.trim().length>0;
}
export function objectiveCorrect(t:Task,a:ExerciseAnswer):boolean {
  if(t.options) return a.picked===t.correct;
  return writeMatches(submittedAnswer(t,a),t);
}
export function examPassed(rows:{skill:Skill;ok:boolean}[]):boolean {
  return rows.length===12&&rows.filter(x=>x.ok).length/rows.length>=PASS_THRESHOLD&&(['Escuta','Produção escrita'] as Skill[]).every(skill=>rows.filter(x=>x.skill===skill&&x.ok).length>=2);
}
export function nextUnlocked(frontier:number,level:Level,passed:boolean):number {
  return passed&&rank(level)===frontier?Math.min(LEVEL_ORDER.length-1,frontier+1):frontier;
}
