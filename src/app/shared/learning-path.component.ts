import { Component, inject, input, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Level } from '../core/models';
import { LESSONS } from '../data/lessons.data';
import { ProgressService } from '../core/progress.service';
import { StudyService } from '../core/study.service';
import { BrowserService } from '../core/browser.service';
@Component({selector:'rt-learning-path',standalone:true,template:`
<div class="path">
  @for(l of lessons();track l.id;let i=$index){
    <button class="path-node" [class.locked]="!p.lessonAllowed(l.id)" [class.complete]="p.passes(l.id)===2" [class.active]="p.lessonAllowed(l.id)&&p.passes(l.id)<2" [disabled]="!p.lessonAllowed(l.id)" (click)="start(l.id)">
      <span class="node-icon">{{!p.lessonAllowed(l.id)?'🔒':p.passes(l.id)===2?'✓':p.passes(l.id)===1?'↻':i+1}}</span>
      <span class="path-detail"><strong>{{l.title}}</strong><p>{{l.goal}}</p><span class="mastery-dots" [attr.aria-label]="p.passes(l.id)+' de 2 práticas aprovadas'"><i [class.on]="p.passes(l.id)>=1"></i><i [class.on]="p.passes(l.id)>=2"></i></span></span>
      <span class="pill" [class.gray]="!p.lessonAllowed(l.id)" [class.green]="p.passes(l.id)===2">{{!p.lessonAllowed(l.id)?'Bloqueado':p.passes(l.id)===2?'Dominado':p.passes(l.id)===1?'Reforço':'Aprender'}}</span>
    </button>
  }
  <button class="path-node" [class.locked]="!p.moduleReady(level())||!p.allowed(level())" [class.complete]="p.modulePassed(level())" [disabled]="!p.moduleReady(level())||!p.allowed(level())" (click)="exam()"><span class="node-icon">{{p.modulePassed(level())?'✓':p.moduleReady(level())?'▥':'🔒'}}</span><span class="path-detail"><strong>Prova do módulo {{level()}}</strong><p>{{p.modulePassed(level())?'Módulo aprovado':p.moduleReady(level())?'12 questões · mínimo 80%':'Domine as 3 lições para liberar a prova.'}}</p></span><span class="pill" [class.green]="p.modulePassed(level())" [class.gray]="!p.moduleReady(level())">{{p.modulePassed(level())?'Aprovado':p.moduleReady(level())?'Disponível':'Bloqueado'}}</span></button>
</div>
`})
export class LearningPathComponent{
  readonly level=input.required<Level>();readonly p=inject(ProgressService);private study=inject(StudyService);private router=inject(Router);private media=inject(BrowserService);
  readonly lessons=computed(()=>LESSONS.filter(x=>x.level===this.level()));
  start(id:string){if(this.study.startLesson(id))this.router.navigateByUrl('/exercise');else this.media.toast('Domine a lição anterior primeiro.')}
  exam(){if(this.study.startExam(this.level()))this.router.navigateByUrl('/exercise');else this.media.toast('Domine as lições antes da prova.')}
}
