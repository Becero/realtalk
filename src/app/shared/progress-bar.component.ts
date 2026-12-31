import { Component,input,computed } from '@angular/core';
@Component({selector:'rt-progress-bar',standalone:true,template:`<div class="progress-track" role="progressbar" [attr.aria-valuenow]="percentage()" aria-valuemin="0" aria-valuemax="100"><div [style.width.%]="percentage()"></div></div>`})
export class ProgressBarComponent{readonly value=input(0);readonly total=input(100);readonly percentage=computed(()=>Math.min(100,Math.max(0,Math.round(this.value()/Math.max(1,this.total())*100))))}
