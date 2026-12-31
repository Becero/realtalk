import { Injectable, inject, signal, computed } from '@angular/core';
import { AnswerRow, day, ExerciseAnswer, Level, StudySession, Task } from './models';
import { correctAnswer, examPassed, generateExam, generateLesson, isAnswered, nextUnlocked, objectiveCorrect, PASS_THRESHOLD, submittedAnswer } from './learning-engine';
import { LESSONS } from '../data/lessons.data';
import { ProgressService } from './progress.service';
const blank=():ExerciseAnswer=>({input:'',ordered:[]});
@Injectable({providedIn:'root'})
export class StudyService {
  private readonly progress=inject(ProgressService);
  readonly session=signal<StudySession|null>(null);
  readonly task=computed(()=>{let s=this.session();return s?.tasks[s.i]??null});
  private begin(mode:StudySession['mode'],id:string,level:Level,tasks:Task[],teach=false):void{
    this.session.set({mode,id,level,stage:teach?'teach':'task',tasks,baseLength:tasks.length,i:0,answer:blank(),checked:false,showModel:false,ai:'',firsts:[],rows:[],retry:[],fixed:{}})
  }
  startLesson(id:string):boolean{const l=LESSONS.find(x=>x.id===id);if(!l||!this.progress.lessonAllowed(id))return false;const round=this.progress.passes(id);this.begin('lesson',id,l.level,generateLesson(l,round),round===0);return true}
  startExam(level:Level):boolean{if(!this.progress.allowed(level)||!this.progress.moduleReady(level))return false;this.begin('exam',LESSONS.find(x=>x.level===level)!.id,level,generateExam(level));return true}
  startReview():boolean{const entries=this.progress.due();if(!entries.length)return false;this.begin('review',entries[0].lesson,this.progress.state().level,entries.map(e=>e.task));return true}
  startGenerated(task:Task):boolean{if(!this.progress.placed())return false;this.begin('generated',this.progress.currentLessons()[0].id,this.progress.state().level,[{...task,key:'ai-'+Date.now()}]);return true}
  beginTasks(){this.session.update(s=>s?{...s,stage:'task',ai:''}:s)}
  setAnswer(answer:ExerciseAnswer){this.session.update(s=>s?{...s,answer}:s)}
  toggleModel(){this.session.update(s=>s?{...s,showModel:!s.showModel}:s)}
  setAI(text:string){this.session.update(s=>s?{...s,ai:text}:s)}
  check():void{
    const s=this.session(),t=this.task();if(!s||!t||s.checked||!isAnswered(t,s.answer))return;
    if(t.type==='free'){this.advance();return}
    const key=t.key??'task-'+s.i,row:AnswerRow={key,skill:t.skill,question:t.question,answer:submittedAnswer(t,s.answer),expected:correctAnswer(t),why:t.why??'',ok:objectiveCorrect(t,s.answer),audio:t.audio,audioContext:t.audioContext,retry:s.i>=s.baseLength};
    const next:StudySession={...s,rows:[...s.rows,row],firsts:row.retry?s.firsts:[...s.firsts,row],fixed:row.retry&&row.ok?{...s.fixed,[key]:true}:s.fixed,checked:true,ok:row.ok};
    if(!row.ok&&!row.retry&&s.mode!=='exam'&&!s.retry.includes(key)){next.retry=[...s.retry,key];next.tasks=[...s.tasks,{...t}]}
    this.progress.update(p=>{p.records.push({skill:t.skill,ok:row.ok,at:Date.now()});if(!row.ok){p.review[key]={task:{...t,key},lesson:LESSONS.find(l=>key.startsWith(l.id+'-'))?.id??s.id,box:0,due:Date.now()}}else if(p.review[key]){const r=p.review[key];r.box++;r.due=Date.now()+Math.pow(2,Math.min(r.box,4))*86400000;if(r.box>=4)delete p.review[key]}});
    this.session.set(next);if(s.mode==='exam')this.advance();
  }
  advance():void{
    const s=this.session(),t=this.task();if(!s||!t||s.stage!=='task'||(t.type!=='free'&&!s.checked))return;
    if(s.i+1<s.tasks.length){this.session.set({...s,i:s.i+1,answer:blank(),checked:false,ok:undefined,showModel:false,ai:''});return;}
    this.finish(s);
  }
  private finish(s:StudySession):void{
    const n=s.firsts.filter(x=>x.ok).length,total=s.firsts.length,missed=s.firsts.filter(x=>!x.ok),score=total?Math.round(n/total*100):0,earned=10+n*3;
    const passed=s.mode==='exam'?examPassed(s.firsts):s.mode==='review'?missed.every(x=>s.fixed[x.key]):total>0&&n/total>=PASS_THRESHOLD&&missed.every(x=>s.fixed[x.key]);
    this.progress.update(p=>{
      if(s.mode==='exam'){const old=p.moduleTests[s.level];p.moduleTests[s.level]={passed:!!old?.passed||passed,lastScore:score,attempts:(old?.attempts??0)+1,date:day()};p.frontier=nextUnlocked(p.frontier,s.level,passed)}
      if(s.mode==='lesson'){let m=p.mastery[s.id]??{passes:0,attempts:0};m.attempts++;m.lastScore=score;if(passed)m.passes=Math.min(2,m.passes+1);p.mastery[s.id]=m;if(m.passes>=2)p.completed[s.id]={date:day(),correct:n,total}}
      this.progress.activity(p,s.mode==='exam'?10:s.mode==='lesson'?LESSONS.find(l=>l.id===s.id)!.time:s.mode==='generated'?3:6,earned)
    });
    this.session.set({...s,stage:'done',score,passed,earned})
  }
}
