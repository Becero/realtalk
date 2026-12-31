import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProgressService } from '../core/progress.service';
import { StudyService } from '../core/study.service';
import { BrowserService } from '../core/browser.service';
import { LESSONS, LEVELS } from '../data/lessons.data';
import { ScoreCardComponent } from '../shared/score-card.component';
import { ProgressBarComponent } from '../shared/progress-bar.component';
@Component({selector:'rt-review',standalone:true,imports:[RouterLink],template:`
<div class="page-title"><h1>Revisão inteligente</h1><p class="subtitle">Reforce os erros com repetição espaçada, em vez de repetir tudo.</p></div>
<div class="wide card"><div class="section-head"><h2>{{p.due().length}} itens para revisar agora</h2><button class="btn secondary" [disabled]="!p.due().length" (click)="start()">Iniciar revisão</button></div>
@for(e of entries();track e.task.key??$index){<div class="review-item"><strong>{{e.task.question}}</strong><p>{{lessonName(e.lesson)}} · {{e.task.skill}}</p><span class="pill" [class.gold]="due(e.due)" [class.green]="!due(e.due)" style="align-self:start">{{due(e.due)?'Disponível agora':'Próxima revisão: '+date(e.due)}}</span></div>}@empty{<div class="empty"><h3>Você ainda não tem erros pendentes.</h3><p>Seus erros serão registrados e agendados automaticamente.</p><a class="btn" routerLink="/home">Continuar curso</a></div>}</div>`})
export class ReviewComponent{
 readonly p=inject(ProgressService);private study=inject(StudyService);private router=inject(Router);
 entries(){return Object.values(this.p.state().review)}
 due(d:number){return d<=Date.now()}date(d:number){return new Date(d).toLocaleDateString('pt-BR')}lessonName(id:string){return LESSONS.find(l=>l.id===id)?.title??'Exercício'}
 start(){if(this.study.startReview())this.router.navigateByUrl('/exercise')}
}
@Component({selector:'rt-progress',standalone:true,imports:[ScoreCardComponent,ProgressBarComponent],template:`
<div class="page-title"><h1>Meu desempenho</h1><p class="subtitle">Acompanhe as práticas, provas e domínio dos níveis.</p></div><rt-score-card/>
<div class="card" style="margin-top:18px"><h2>Domínio por módulo</h2>@for(l of levels;track l[0]){<div class="progress-label"><strong>{{l[0]}} · {{l[1]}}</strong><span>{{p.modulePassed(l[0])?'✓ Aprovado':p.allowed(l[0])?p.moduleDone(l[0])+'/3 lições':'🔒 Bloqueado'}}</span></div><rt-progress-bar [value]="p.moduleDone(l[0])" [total]="3"/>}</div>`})
export class ProgressComponent{readonly p=inject(ProgressService);readonly levels=LEVELS}
@Component({selector:'rt-settings',standalone:true,imports:[FormsModule],template:`
<div class="page-title"><h1>Configurações</h1><p class="subtitle">Personalize sua rotina.</p></div><div class="wide card">
<div class="settings-row"><div><strong>Nome</strong><p>Como o app chama você.</p></div><input class="field" style="max-width:200px" maxlength="40" [ngModel]="p.state().name" (ngModelChange)="name($event)"></div>
<div class="settings-row"><div><strong>Meta diária</strong><p>Minutos aproximados de atividade concluída.</p></div><select [ngModel]="p.state().goal" (ngModelChange)="goal($event)">@for(n of goals;track n){<option [ngValue]="n">{{n}} min</option>}</select></div>
<div class="settings-row"><div><strong>Salvar backup</strong><p>Dados locais, sem sincronização automática.</p></div><button class="btn outline" (click)="p.export()">Exportar progresso</button></div>
</div>`})
export class SettingsComponent{readonly p=inject(ProgressService);readonly media=inject(BrowserService);readonly goals=[5,10,15,20,30,45,60];name(value:string){this.p.update(s=>s.name=value||'Estudante')}goal(n:number){this.p.update(s=>s.goal=n);this.media.toast('Meta atualizada.')}}
