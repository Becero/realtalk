import { Injectable, signal, computed } from '@angular/core';
import { day, LEVEL_ORDER, Level, ProgressState, rank, Skill } from './models';
import { LESSONS } from '../data/lessons.data';
import { lessonAllowed, lessonPasses, levelAllowed, moduleReady, validPlacement } from './learning-engine';

export const STORAGE_KEY='realtalk-course-v2';
function read(key:string):Record<string,unknown> {
  try { return JSON.parse(localStorage.getItem(key)||'{}')??{}; } catch { return {}; }
}
export function initialProgress():ProgressState {
  const old=read('realtalk-v1'), saved=read(STORAGE_KEY);
  const s={name:typeof old['name']==='string'?old['name']:'Estudante',level:'A1',goal:Number(old['goal'])||15,assessment:null,completed:old['completed']||{},xp:Number(old['xp'])||0,activity:old['activity']||{},records:[],review:{},mastery:{},moduleTests:{},skipped:false,frontier:undefined,...saved} as unknown as ProgressState;
  s.mastery??={};s.moduleTests??={};s.review??={};s.records??=[];s.activity??={};s.completed??={};
  if(!Number.isInteger(s.frontier)){s.frontier=s.assessment?Math.max(0,rank(s.assessment.level)):0;s.level=s.assessment?.level??'A1';}
  s.frontier=Math.min(5,Math.max(0,s.frontier));
  if(s.assessment&&!validPlacement(s.assessment)&&!s.skipped){s.frontier=0;s.level='A1';}
  if(!LEVEL_ORDER.includes(s.level)||rank(s.level)>s.frontier)s.level=LEVEL_ORDER[s.frontier];
  return s;
}
@Injectable({providedIn:'root'})
export class ProgressService {
  readonly state=signal(initialProgress());
  readonly placed=computed(()=>validPlacement(this.state().assessment)||this.state().skipped);
  readonly currentLessons=computed(()=>LESSONS.filter(l=>l.level===this.state().level));
  readonly masteredCount=computed(()=>Object.values(this.state().mastery).filter(m=>m.passes>=2).length);
  readonly due=computed(()=>Object.values(this.state().review).filter(e=>e.due<=Date.now()&&levelAllowed(this.state(),LESSONS.find(l=>l.id===e.lesson)?.level??'A1')));
  readonly todayMinutes=computed(()=>this.state().activity[day()]??0);
  update(fn:(s:ProgressState)=>void):void {
    const next=structuredClone(this.state());fn(next);this.state.set(next);
    try{localStorage.setItem(STORAGE_KEY,JSON.stringify(next));}catch{}
  }
  allowed(level:Level):boolean{return levelAllowed(this.state(),level)}
  lessonAllowed(id:string):boolean{const l=LESSONS.find(x=>x.id===id);return !!l&&lessonAllowed(this.state(),l)}
  passes(id:string):number{return lessonPasses(this.state(),id)}
  moduleReady(level:Level):boolean{return moduleReady(this.state(),level)}
  moduleDone(level:Level):number{return LESSONS.filter(x=>x.level===level&&this.passes(x.id)>=2).length}
  modulePassed(level:Level):boolean{return !!this.state().moduleTests[level]?.passed}
  open(level:Level):boolean{if(!this.allowed(level))return false;this.update(s=>{s.level=level});return true}
  startA1():void{if(!this.placed())this.update(s=>{s.skipped=true;s.frontier=0;s.level='A1'})}
  stats(skill:Skill):[number,number]{const rows=this.state().records.filter(r=>r.skill===skill);return [rows.filter(r=>r.ok).length,rows.length]}
  activity(s:ProgressState,mins:number,xp:number):void{s.activity[day()]=(s.activity[day()]??0)+mins;s.xp+=xp}
  export():void{const url=URL.createObjectURL(new Blob([JSON.stringify(this.state(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='realtalk-progresso.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
}
