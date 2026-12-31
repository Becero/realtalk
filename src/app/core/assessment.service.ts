import { Injectable, inject, signal } from '@angular/core';
import { DiagnosticAnswer, DiagnosticResult, ExerciseAnswer, LEVEL_ORDER, Level, Task, day } from './models';
import { calibratedFrontier, DIAGNOSTIC_VERSION, diagnosticItem, diagnosticPassed, diagnosticTransition, drawDiagnostic, objectiveCorrect, validPlacement } from './learning-engine';
import { ProgressService } from './progress.service';
@Injectable({providedIn:'root'})
export class AssessmentService {
  private readonly progress=inject(ProgressService);
  readonly active=signal(false);
  readonly item=signal<Task|null>(null);
  readonly count=signal(0);
  private current=1;private direction: -1|0|1=0;private q=0;private items:Task[]=[];
  private responses:DiagnosticAnswer[]=[];private rounds:{level:Level;score:number;passed:boolean;count:number}[]=[];
  start():void{this.current=1;this.direction=0;this.responses=[];this.rounds=[];this.count.set(0);this.active.set(true);this.draw()}
  private draw():void{this.q=0;this.items=drawDiagnostic(LEVEL_ORDER[this.current],this.progress.state().assessment);this.item.set(this.items[0])}
  submit(answer:ExerciseAnswer,skip=false):boolean {
    const item=this.item();if(!item||!this.active())return false;
    const response=skip?null:item.type==='write'?answer.input:answer.picked??null;
    this.responses.push({level:LEVEL_ORDER[this.current],q:this.q,item:{...item},answer:response,ok:!skip&&objectiveCorrect(item,answer)});
    this.count.set(this.responses.length);
    if(++this.q<this.items.length){this.item.set(this.items[this.q]);return false}
    const level=LEVEL_ORDER[this.current],rows=this.responses.filter(r=>r.level===level),score=rows.filter(r=>r.ok).length,passed=diagnosticPassed(rows.map(r=>({skill:diagnosticItem(r).skill,ok:r.ok})),level);
    this.rounds.push({level,score,passed,count:this.items.length});
    const step=diagnosticTransition(this.current,this.direction,passed);
    if(step.finished){this.finish(step.next<0?0:step.next>5?5:step.next);return true}
    this.current=step.next;this.direction=step.direction;this.draw();return false;
  }
  private finish(idx:number):void{
    const level=LEVEL_ORDER[idx],result:DiagnosticResult={version:DIAGNOSTIC_VERSION,adaptive:true,level,total:this.responses.filter(r=>r.ok).length,count:this.responses.length,scores:Object.fromEntries(this.rounds.map(r=>[r.level,r.score])),answers:[...this.responses],rounds:[...this.rounds],date:day()};
    this.progress.update(s=>{
      // A validated retest may lower the trail, but cannot bypass already established progression gates.
      const base=validPlacement(s.assessment)?Math.min(idx,s.frontier):idx;
      s.assessment=result;s.skipped=false;s.frontier=calibratedFrontier(s,base);s.level=LEVEL_ORDER[base];
    });
    this.active.set(false);this.item.set(null);
  }
  skillScore(skill: Task['skill']):[number,number]{const a=this.progress.state().assessment;if(!a?.adaptive)return [0,0];const rows=a.answers.filter((r):r is DiagnosticAnswer=>typeof r==='object'&&r!==null).filter(r=>diagnosticItem(r).skill===skill);return [rows.filter(r=>r.ok).length,rows.length]}
}
