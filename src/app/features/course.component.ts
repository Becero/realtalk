import { Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { LEVELS } from '../data/lessons.data';
import { Level, LEVEL_ORDER, rank } from '../core/models';
import { ProgressService } from '../core/progress.service';
import { StudyService } from '../core/study.service';
import { BrowserService } from '../core/browser.service';
import { LearningPathComponent } from '../shared/learning-path.component';
import { ScoreCardComponent } from '../shared/score-card.component';
import { ProgressBarComponent } from '../shared/progress-bar.component';

@Component({selector:'rt-home',standalone:true,imports:[RouterLink,LearningPathComponent,ScoreCardComponent],template:`
<div class="headline"><div><div class="eyebrow">Seu curso de inglês</div><h1>Olá, {{p.state().name}}!</h1><p class="subtitle">{{p.placed()?'Domine uma habilidade de cada vez.':'Descubra seu nível e comece no ponto certo.'}}</p></div></div>
<section class="course-hero"><div><div class="eyebrow">{{p.placed()?p.state().level+' · '+levelName():'Comece por aqui'}}</div>
<h1>{{!p.placed()?'Uma avaliação curta para começar':p.moduleReady(p.state().level)?p.modulePassed(p.state().level)?'Módulo dominado!':'Hora de comprovar seu aprendizado':nextLesson().title}}</h1>
<p>{{!p.placed()?'Texto, escuta e escrita. Normalmente 6 a 9 atividades, com confirmação extra nos níveis avançados.':p.moduleReady(p.state().level)?'A prova combina leitura, estrutura, escuta e escrita. Domine o módulo para desbloquear o próximo.':nextLesson().goal+' · '+(p.passes(nextLesson().id)?'Rodada de reforço':'Aprenda e pratique')+'.'}}</p>
@if(!p.placed()){<a class="btn light" routerLink="/assessment">Iniciar avaliação</a> <button class="btn outline" (click)="p.startA1()">Começar no A1</button>}
@else{<button class="btn light" (click)="continueCourse()">{{p.moduleReady(p.state().level)?p.modulePassed(p.state().level)&&p.state().frontier > rank(p.state().level)?'Avançar para '+levels[rank(p.state().level)+1]:'Fazer prova do módulo':p.passes(nextLesson().id)?'Iniciar reforço':'Continuar aprendizado'}}</button> @if(p.due().length){<a class="btn outline" routerLink="/review">Revisar erros</a>}}
</div><div class="graphic">{{p.moduleReady(p.state().level)&&p.placed()?'✓':'“ ”'}}</div></section>
<div class="course-layout"><div><div class="unit-label"><h2>Trilha {{p.state().level}} · {{p.moduleDone(p.state().level)}}/3 dominadas</h2><a class="btn outline small" routerLink="/levels">Ver níveis</a></div><rt-learning-path [level]="p.state().level"/>
<div class="card" style="margin-top:18px"><h2>Como avançar</h2><div class="mastery-steps"><div><strong>Aprender</strong><span>Diálogo e explicações</span></div><div><strong>Praticar</strong><span>80% e revisão dos erros</span></div><div><strong>Reforçar</strong><span>Segunda rodada aprovada</span></div><div><strong>Provar</strong><span>Teste do módulo</span></div></div></div></div>
<aside><rt-score-card/><div class="card callout" style="margin-top:18px"><h2>Avaliação de nível</h2><p>{{p.placed()&&p.state().assessment?.version===3?'Último resultado: '+p.state().assessment?.level+'.':'Descubra seu ponto de partida com a avaliação recalibrada.'}}</p><a class="btn secondary full" routerLink="/assessment">{{p.state().assessment?.version===3?'Ver resultado':'Começar avaliação'}}</a></div>
<div class="card" style="margin-top:18px"><h2>Revisão inteligente</h2><p class="muted">{{p.due().length}} atividades pendentes.</p><a class="btn secondary full" routerLink="/review">Praticar erros</a></div></aside></div>
`})
export class HomeComponent{
  readonly p=inject(ProgressService);private study=inject(StudyService);private router=inject(Router);private media=inject(BrowserService);
  readonly rank=rank;readonly levels=LEVEL_ORDER;
  readonly levelName=computed(()=>LEVELS.find(l=>l[0]===this.p.state().level)?.[1]);
  readonly nextLesson=computed(()=>this.p.currentLessons().find(l=>this.p.passes(l.id)<2)??this.p.currentLessons()[0]);
  continueCourse(){let level=this.p.state().level;if(this.p.moduleReady(level)){if(this.p.modulePassed(level)&&rank(level)<this.p.state().frontier){this.p.open(LEVEL_ORDER[rank(level)+1]);return}if(this.study.startExam(level))this.router.navigateByUrl('/exercise');else this.media.toast('Prova indisponível.')}else if(this.study.startLesson(this.nextLesson().id))this.router.navigateByUrl('/exercise')}
}
@Component({selector:'rt-levels',standalone:true,imports:[RouterLink,ProgressBarComponent],template:`
<div class="page-title"><h1>Sua trilha A1–C2</h1><p class="subtitle">Os níveis futuros são liberados pela aprovação no módulo anterior.</p></div>
<div class="level-banner card"><div><h2>{{p.placed()?'Nível liberado: '+order[p.state().frontier]:'Descubra seu ponto de partida'}}</h2><p>Complete as duas rodadas de cada lição e a prova para avançar.</p></div><a class="btn light" routerLink="/assessment">Avaliação</a></div>
<div class="level-grid">@for(level of levels;track level[0]){<div class="card level-card" [class.current]="p.state().level===level[0]" [class.level-locked]="!p.allowed(level[0])"><div class="section-head"><div class="level-name">{{level[0]}}</div><span class="pill" [class.green]="p.modulePassed(level[0])" [class.gray]="!p.allowed(level[0])">{{p.modulePassed(level[0])?'Aprovado':p.allowed(level[0])?'Disponível':'🔒 Bloqueado'}}</span></div><h3>{{level[1]}}</h3><p>{{level[2]}}</p><div class="progress-label"><span>{{p.moduleDone(level[0])}}/3 lições dominadas</span></div><rt-progress-bar [value]="p.moduleDone(level[0])" [total]="3"/><button class="btn secondary full" [disabled]="!p.allowed(level[0])" (click)="open(level[0])">{{p.allowed(level[0])?'Estudar '+level[0]:'Bloqueado'}}</button></div>}</div>
`})
export class LevelsComponent{readonly p=inject(ProgressService);private router=inject(Router);readonly levels=LEVELS;readonly order=LEVEL_ORDER;open(level:Level){if(this.p.open(level))this.router.navigateByUrl('/home')}}
@Component({selector:'rt-practice',standalone:true,imports:[LearningPathComponent],template:`
<div class="page-title"><h1>Praticar</h1><p class="subtitle">Siga a sequência de lições e demonstre domínio antes de avançar.</p></div>
<div class="level-strip">@for(level of levels;track level){<button class="level-chip" [class.active]="p.state().level===level" [disabled]="!p.allowed(level)" (click)="p.open(level)">{{level}} {{p.allowed(level)?'':'🔒'}}</button>}</div>
<div class="wide" style="margin-top:22px"><div class="unit-label"><h2>Módulo {{p.state().level}}</h2><span class="pill">{{p.moduleDone(p.state().level)}}/3 dominadas</span></div><rt-learning-path [level]="p.state().level"/></div>
`})
export class PracticeComponent{readonly p=inject(ProgressService);readonly levels=LEVEL_ORDER}
