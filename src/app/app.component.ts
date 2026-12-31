import { Component, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ProgressService } from './core/progress.service';
import { BrowserService } from './core/browser.service';
import { LEVELS } from './data/lessons.data';
@Component({selector:'rt-root',standalone:true,imports:[RouterOutlet,RouterLink,RouterLinkActive],template:`
<div class="app" [class.diagnostic-in-progress]="diagnostic()"><aside class="sidebar"><a class="brand" routerLink="/home"><span class="brand-icon">R<span>.</span></span><span>RealTalk<span class="brand-sub">ENGLISH</span></span></a><div class="nav-label">APRENDIZADO</div><nav>
@for(link of nav;track link[0]){<a class="nav-item" [routerLink]="'/'+link[0]" routerLinkActive="active" [attr.data-page]="link[0]"><span class="ni">{{link[1]}}</span>{{link[2]}}</a>}
</nav><div class="side-bottom" [class.hide]="diagnostic()"><div class="side-plan"><span class="small-icon">◉</span><div><strong>Meu ritmo</strong><p>{{p.state().goal}} minutos por dia</p></div></div><div class="profile"><div class="avatar">{{p.state().name[0]?.toUpperCase()}}</div><div><strong>{{p.state().name}}</strong><span>Seu curso particular</span></div></div></div></aside>
<div class="main"><header class="topbar"><a class="mobile-brand" routerLink="/home">RealTalk<span>.</span></a><div class="crumb">{{label()}}</div><div class="top-actions">@if(!diagnostic()){<span class="streak">✦ {{p.state().xp}} XP</span><a class="level-pill" routerLink="/assessment">{{p.placed()?p.state().level+' · '+levelName():'Fazer avaliação'}}</a>}</div></header><main id="view" tabindex="-1"><router-outlet/></main><footer>RealTalk English</footer></div></div>
@if(media.notice()){<div class="toast" role="status">{{media.notice()}}</div>}
`})
export class AppComponent{
 readonly p=inject(ProgressService);readonly media=inject(BrowserService);private router=inject(Router);
 readonly current=signal('home');readonly nav=[['home','⌂','Trilha'],['assessment','▥','Avaliação'],['practice','▤','Praticar'],['tutor','✦','Tutor IA'],['review','↻','Revisão'],['progress','◷','Progresso'],['settings','⚙','Configurações']];
 constructor(){this.router.events.subscribe(e=>{if(e instanceof NavigationEnd){this.current.set(e.urlAfterRedirects.split('/').filter(Boolean)[0]||'home');this.media.stop();window.scrollTo(0,0)}})}
 diagnostic(){return this.current()==='assessment-run'}
 label(){return this.nav.find(x=>x[0]===this.current())?.[2]??(this.diagnostic()?'Avaliação':'Sessão de estudo')}
 levelName(){return LEVELS.find(l=>l[0]===this.p.state().level)?.[1]??''}
}
