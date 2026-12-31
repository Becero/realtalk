import { Component, inject, signal, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AssessmentService } from '../core/assessment.service';
import { ProgressService } from '../core/progress.service';
import { BrowserService } from '../core/browser.service';
import { DiagnosticAnswer, ExerciseAnswer, LEVEL_ORDER, Skill } from '../core/models';
import { diagnosticItem,isAnswered,correctAnswer } from '../core/learning-engine';
import { LEGACY_TEST } from '../data/assessment.data';
import { LEVELS } from '../data/lessons.data';
import { ProgressBarComponent } from '../shared/progress-bar.component';
import { TaskInputComponent } from '../shared/task-input.component';

@Component({selector:'rt-assessment',standalone:true,imports:[RouterLink,ProgressBarComponent],template:`
<div class="page-title"><h1>Avaliação de inglês</h1><p class="subtitle">Uma avaliação curta, adaptativa e com produção escrita.</p></div>
<div class="wide card">@if(p.state().assessment;as r){
<div class="result"><div class="badge-large">{{r.level}}</div><h2>{{levelName(r.level)}}</h2><p>{{r.total}} de {{r.count}} acertos na avaliação.</p>
<div class="score-table">@for(l of levels;track l){<div><div class="progress-label"><strong>{{l}}</strong><span>{{r.scores[l]===undefined?'Não avaliado':r.scores[l]+'/'+(r.adaptive?3:5)}}</span></div>@if(r.scores[l]!==undefined){<rt-progress-bar [value]="r.scores[l]" [total]="r.adaptive?3:5"/>}</div>}</div>
@if(r.adaptive){<div class="result-summary">@for(sk of skills;track sk){<div class="stat"><span>{{sk}}</span><strong>{{a.skillScore(sk)[0]}}/{{a.skillScore(sk)[1]}}</strong></div>}</div>}
<p class="notice">O resultado é uma estimativa, não uma certificação CEFR. Escrita é corrigida por equivalência com respostas esperadas. Retestes não desbloqueiam níveis futuros.</p>
<div class="result-actions"><a class="btn" routerLink="/home">Continuar minha trilha</a><button class="btn outline" (click)="start()">Refazer avaliação</button><a class="btn secondary" routerLink="/assessment-review">Ver correções</a></div></div>
}@else{
<h2>Descubra seu ponto de partida</h2><div class="onboarding-choices"><div class="lesson-row"><span class="lesson-icon">▤</span><span class="lesson-detail"><strong>Texto</strong><p>Leia um cenário e interprete o sentido.</p></span></div><div class="lesson-row"><span class="lesson-icon">♪</span><span class="lesson-detail"><strong>Áudio</strong><p>Ouça frases e responda sobre o conteúdo.</p></span></div><div class="lesson-row"><span class="lesson-icon">✎</span><span class="lesson-detail"><strong>Escrita</strong><p>Produza uma frase completa, sem alternativas.</p></span></div></div>
<p class="notice">Até 12 atividades, sem cronômetro. As perguntas e a ordem variam a cada avaliação. Responda no seu ritmo; se não souber, escolha “Não sei ainda”.</p><div class="button-line"><button class="btn" (click)="start()">Iniciar avaliação</button><button class="btn outline" (click)="startA1()">Começar no A1</button></div>
}</div>`})
export class AssessmentComponent{
 readonly p=inject(ProgressService);readonly a=inject(AssessmentService);private router=inject(Router);readonly levels=LEVEL_ORDER;readonly skills:Skill[]=['Compreensão','Escuta','Produção escrita'];
 levelName(level:string){return LEVELS.find(l=>l[0]===level)?.[1]}
 start(){this.a.start();this.router.navigateByUrl('/assessment-run')}
 startA1(){this.p.startA1();this.router.navigateByUrl('/home')}
}

@Component({selector:'rt-assessment-run',standalone:true,imports:[RouterLink,TaskInputComponent],template:`
@if(a.item();as t){<div class="practice-header diagnostic-header"><a class="btn outline small" routerLink="/assessment">Sair</a><span class="assessment-progress">Atividade {{a.count()+1}}</span></div><div class="exercise"><div class="card"><h2>{{t.question}}</h2><rt-task-input [task]="t" [answer]="answer()" [diagnostic]="true" (answerChange)="answer.set($event)"/><div class="check-area"><button class="btn outline" (click)="submit(true)">Não sei ainda</button><button class="btn" [disabled]="!answered(t)" (click)="submit(false)">Continuar</button></div></div></div>}
@else{<div class="card empty"><h2>Inicie uma nova avaliação</h2><a class="btn" routerLink="/assessment">Voltar à avaliação</a></div>}`})
export class AssessmentRunComponent {
 readonly a=inject(AssessmentService);private router=inject(Router);private media=inject(BrowserService);
 readonly answer=signal<ExerciseAnswer>({input:'',ordered:[]});
 answered(t:Parameters<typeof isAnswered>[0]){return isAnswered(t,this.answer())}
 submit(skip:boolean){this.media.stop();const finished=this.a.submit(this.answer(),skip);this.answer.set({input:'',ordered:[]});window.scrollTo(0,0);if(finished)this.router.navigateByUrl('/assessment')}
}
@Component({selector:'rt-assessment-review',standalone:true,imports:[RouterLink],template:`
<div class="page-title"><h1>Correções da avaliação</h1><p class="subtitle">Veja as respostas e entenda os pontos que precisam de atenção.</p></div>
<div class="wide card">@for(row of rows();track $index){<div class="review-item"><span class="pill" [class.green]="row.ok" [class.gold]="!row.ok" style="align-self:start">{{row.level}} · {{row.task.skill}} · {{row.ok?'Acertou':'Revisar'}}</span><strong>{{row.task.question}}</strong>@if(row.task.text){<p>{{row.task.text}}</p>}@if(row.task.audio){<button class="audio-btn" (click)="media.speak(row.task.audio)">♪ Ouvir</button>}<p>Sua resposta: {{row.answer}}</p><p>Resposta esperada: <b>{{row.expected}}</b></p><p>{{row.task.why}}</p></div>}<a class="btn outline full" routerLink="/assessment">Voltar ao resultado</a></div>`})
export class AssessmentReviewComponent{
 readonly p=inject(ProgressService);readonly media=inject(BrowserService);
 readonly rows=computed(()=>{const r=this.p.state().assessment;if(!r)return [];
 return r.adaptive?r.answers.filter((a):a is DiagnosticAnswer=>typeof a==='object'&&a!==null).map(a=>{const task=diagnosticItem(a);return {level:a.level,task,ok:a.ok,answer:a.answer===null?'Não respondida':task.type==='write'?String(a.answer):task.options?.[Number(a.answer)]??'—',expected:correctAnswer(task)}}):LEGACY_TEST.map((task,i)=>({level:task.level,task,ok:r.answers[i]===task.correct,answer:task.options?.[Number(r.answers[i])]??'—',expected:correctAnswer(task)}))});
}
