import { Injectable, signal } from '@angular/core';
interface SpeechResult {results: ArrayLike<ArrayLike<{transcript:string}>>}
interface Recognition {
  lang:string;interimResults:boolean;continuous:boolean;
  onresult:(e:SpeechResult)=>void;onerror:()=>void;onstart:()=>void;onend:()=>void;start():void;stop():void;
}
interface LanguageSession {prompt(text:string):Promise<string>;destroy?():void}
interface LanguageAPI {availability():Promise<string>;create(options?:{monitor:(m:EventTarget)=>void}):Promise<LanguageSession>}
type Browser = Window & {SpeechRecognition?:new()=>Recognition;webkitSpeechRecognition?:new()=>Recognition;LanguageModel?:LanguageAPI};
@Injectable({providedIn:'root'})
export class BrowserService {
  readonly notice=signal('');readonly aiStatus=signal<'not_checked'|'available'|'unavailable'>('not_checked');
  readonly aiBusy=signal(false);readonly aiMessage=signal('');
  private timer?:ReturnType<typeof setTimeout>;private model?:LanguageSession;private recognition?:Recognition;
  toast(text:string){this.notice.set(text);clearTimeout(this.timer);this.timer=setTimeout(()=>this.notice.set(''),3600)}
  speak(text:string,slow=false):void{
    if(!text.trim())return this.toast('Digite uma frase primeiro.');
    if(!window.speechSynthesis)return this.toast('Áudio indisponível neste navegador.');
    try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.rate=slow?.64:.88;const voice=speechSynthesis.getVoices().find(v=>v.lang==='en-US');if(voice)u.voice=voice;u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))this.toast('Não foi possível reproduzir o áudio.')};speechSynthesis.speak(u)}catch{this.toast('Áudio indisponível.')}
  }
  stop():void{window.speechSynthesis?.cancel();try{this.recognition?.stop()}catch{}}
  mic(onText:(text:string)=>void):void{
    const w=window as Browser,SR=w.SpeechRecognition??w.webkitSpeechRecognition;if(!SR)return this.toast('Reconhecimento de voz indisponível. Digite sua resposta.');
    try{const r=new SR();this.recognition=r;r.lang='en-US';r.interimResults=false;r.continuous=false;r.onstart=()=>this.toast('Ouvindo…');r.onresult=e=>onText(Array.from(e.results).map(x=>x[0].transcript).join(' '));r.onerror=()=>this.toast('Não foi possível usar o microfone. Confira a permissão.');r.onend=()=>{if(this.recognition===r)this.recognition=undefined};r.start()}catch{this.toast('Não foi possível iniciar o microfone.')}
  }
  private async ready():Promise<LanguageSession>{
    const api=(window as Browser).LanguageModel;
    if(!api?.availability){this.aiStatus.set('unavailable');throw Error('Seu navegador não disponibiliza IA local. O curso continua funcionando sem ela.')}
    const status=await api.availability();if(status==='unavailable'){this.aiStatus.set('unavailable');throw Error('O modelo local não está disponível neste dispositivo.')}
    if(!this.model)this.model=await api.create({monitor:m=>m.addEventListener('downloadprogress',e=>this.aiMessage.set('Baixando modelo local: '+Math.round((e as ProgressEvent).loaded*100)+'%'))});
    this.aiStatus.set('available');return this.model;
  }
  async enableAI():Promise<void>{if(this.aiBusy())return;this.aiBusy.set(true);this.aiMessage.set('Preparando o modelo…');try{await this.ready();this.aiMessage.set('IA local pronta.')}catch(e){this.aiMessage.set(e instanceof Error?e.message:'IA indisponível.')}finally{this.aiBusy.set(false)}}
  async ask(prompt:string):Promise<string|null>{
    if(this.aiBusy())return null;this.aiBusy.set(true);this.aiMessage.set('Preparando a resposta…');
    try{let session=await this.ready();let response=await session.prompt(prompt);this.aiMessage.set('');return response}catch(e){this.aiMessage.set(e instanceof Error?e.message:'IA indisponível.');return null}finally{this.aiBusy.set(false)}
  }
}
