import { Component,inject } from '@angular/core';
import { ProgressService } from '../core/progress.service';
import { SKILLS } from '../core/models';
import { ProgressBarComponent } from './progress-bar.component';
@Component({selector:'rt-score-card',standalone:true,imports:[ProgressBarComponent],template:`
<div class="card"><div class="section-head"><h2>Seu progresso</h2><span class="pill">{{p.state().level}}</span></div><div class="progress-label"><strong>Prática de hoje</strong><span>{{p.todayMinutes()}} / {{p.state().goal}} min</span></div><rt-progress-bar [value]="p.todayMinutes()" [total]="p.state().goal"/>
<div class="stat-grid"><div class="stat"><span>XP</span><strong>{{p.state().xp}}</strong></div><div class="stat"><span>Lições dominadas</span><strong>{{p.masteredCount()}}</strong></div></div>
<div class="divider"></div><h3>Domínio por habilidade</h3><div class="skill-list" style="margin-top:14px">
@for(sk of skills;track sk){<div class="skill-line"><div class="progress-label"><strong>{{sk}}</strong><span>{{p.stats(sk)[1]?percent(p.stats(sk))+'%':'A praticar'}}</span></div><rt-progress-bar [value]="p.stats(sk)[0]" [total]="p.stats(sk)[1]"/></div>}
</div><p class="mini-note">Desempenho nos exercícios objetivos. A IA local, quando ativa, fornece feedback qualitativo.</p></div>
`})
export class ScoreCardComponent{readonly p=inject(ProgressService);readonly skills=SKILLS;percent([n,d]:[number,number]){return d?Math.round(n/d*100):0}}
