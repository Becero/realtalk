import { Component, input, output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ExerciseAnswer, Task } from '../core/models';
import { BrowserService } from '../core/browser.service';
@Component({
  selector:'rt-task-input', standalone:true, imports:[FormsModule],
  template:`
    @if (task().text) {<div class="task-text" lang="en">{{task().text}}</div>}
    @if (task().audio) {<div class="task-text audio-context"><strong>Contexto da escuta</strong><p>{{task().audioContext || "Você está ouvindo uma fala em inglês. Preste atenção ao sentido e às informações principais."}}</p><button class="btn secondary small" (click)="media.speak(task().audio!)">♪ Ouvir em inglês</button> <button class="btn outline small" (click)="media.speak(task().audio!,true)">♪ Ouvir devagar</button>@if(checked()&&!diagnostic()){<div class="audio-transcript"><strong>Transcrição</strong><p lang="en">{{task().audio}}</p></div>}@else{<p class="notice">A transcrição aparece na correção, para você conferir o que ouviu.</p>}</div>}
    @if (task().options; as options) {
      <div class="choice-list">
        @for(option of options; track $index; let i=$index) {
          <button class="choice" [class.selected]="!checked()&&answer().picked===i" [class.correct]="checked()&&i===task().correct" [class.incorrect]="checked()&&answer().picked===i&&i!==task().correct" [disabled]="checked()" (click)="choose(i)"><span class="letter">{{letters[i]}}</span><span>{{option}}</span></button>
        }
      </div>
    } @else if (task().type==='order') {
      <div class="task-text">{{task().context}}</div>
      <div class="sentence-area">@if(answer().ordered.length===0){<span class="muted">Monte a frase aqui</span>}@for (i of answer().ordered; track i) {<button class="word-chip" [disabled]="checked()" (click)="remove(i)">{{word(i)}}</button>}</div>
      <div class="chips">@for(w of task().words??[]; track w.i){<button class="word-chip" [class.used]="answer().ordered.includes(w.i)" [disabled]="checked()||answer().ordered.includes(w.i)" (click)="add(w.i)">{{w.w}}</button>}</div>
    } @else {
      @if(task().context){<div class="task-text">{{task().context}}</div>}
      <label for="task-answer" class="label">Sua resposta em inglês</label>
      <textarea class="field" id="task-answer" lang="en" [disabled]="checked()" [ngModel]="answer().input" (ngModelChange)="changeText($event)" placeholder="Escreva em inglês…"></textarea>
      @if(task().type==='free'){
        <div class="button-line"><button class="btn secondary" (click)="microphone()">🎙 Usar microfone</button><button class="btn outline" (click)="media.speak(answer().input)">Ouvir minha resposta</button></div>
        <p class="notice">O microfone transcreve quando disponível. Não mede pronúncia.</p>
      } @else if(diagnostic()) {<p class="notice">Escreva como souber, sem se preocupar com perfeição.</p>}
      @else if(task().type==='write'){<p class="notice">Use a expressão estudada. Pontuação, maiúsculas e algumas contrações são aceitas.</p>}
    }
  `
})
export class TaskInputComponent {
  readonly task=input.required<Task>();
  readonly answer=input.required<ExerciseAnswer>();
  readonly checked=input(false);
  readonly diagnostic=input(false);
  readonly answerChange=output<ExerciseAnswer>();
  readonly media=inject(BrowserService);
  readonly letters=['A','B','C','D','E'];
  choose(i:number){this.answerChange.emit({...this.answer(),picked:i})}
  changeText(input:string){this.answerChange.emit({...this.answer(),input})}
  add(i:number){this.answerChange.emit({...this.answer(),ordered:[...this.answer().ordered,i]})}
  remove(i:number){this.answerChange.emit({...this.answer(),ordered:this.answer().ordered.filter(x=>x!==i)})}
  word(i:number){return this.task().words?.find(w=>w.i===i)?.w??''}
  microphone(){this.media.mic(t=>this.changeText((this.answer().input?this.answer().input+' ':'')+t))}
}
