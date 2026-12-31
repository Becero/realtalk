export type Level = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';
export type Skill = 'Compreensão' | 'Escuta' | 'Estrutura' | 'Produção escrita' | 'Conversação';
export type QuestionKind = 'choice' | 'listen' | 'order' | 'dictation' | 'write' | 'free';
export interface ChoiceQuestion { question: string; options: string[]; correct: number; why: string; }
export interface Lesson {
  id: string; level: Level; category: string; title: string; english: string; time: number;
  scene: string; goal: string; dialog: [string,string,string][]; phrases: [string,string][];
  tip: string[]; questions: ChoiceQuestion[]; prompt: string; model: string; check: string[];
}
export interface Task {
  key?: string; type: QuestionKind; skill: Skill; question: string;
  options?: string[]; correct?: number; why?: string; text?: string; context?: string;
  audio?: string; audioContext?: string; answer?: string; variants?: string[]; words?: {w: string;i: number}[];
  model?: string; check?: string[]; level?: Level;
}
export interface DiagnosticAnswer { level: Level; q: number; item?: Task; answer: string | number | null; ok: boolean; }
export interface DiagnosticResult {
  version?: number; adaptive?: boolean; level: Level; total: number; count: number; scores: Partial<Record<Level,number>>;
  answers: (DiagnosticAnswer | number)[]; rounds?: {level: Level;score: number;passed: boolean;count?: number}[]; date?: string;
}
export interface Mastery { passes: number; attempts: number; lastScore?: number; }
export interface ModuleTest { passed: boolean; lastScore: number; attempts: number; date: string; }
export interface ReviewEntry { task: Task; lesson: string; box: number; due: number; }
export interface LearningRecord { skill: Skill; ok: boolean; at: number; }
export interface ProgressState {
  name: string; level: Level; goal: number; assessment: DiagnosticResult | null;
  completed: Record<string,{date?:string;correct?:number;total?:number;response?:string}>;
  xp: number; activity: Record<string,number>; records: LearningRecord[];
  review: Record<string,ReviewEntry>; mastery: Record<string,Mastery>; moduleTests: Partial<Record<Level,ModuleTest>>;
  skipped: boolean; frontier: number;
}
export interface ExerciseAnswer { picked?: number; input: string; ordered: number[]; }
export interface AnswerRow { key: string; skill: Skill; question: string; answer: string; expected: string; why: string; ok: boolean; audio?: string; audioContext?: string; retry: boolean; }
export interface StudySession {
  mode: 'lesson'|'exam'|'review'|'generated'; id: string; level: Level; stage: 'teach'|'task'|'done';
  tasks: Task[]; baseLength: number; i: number; answer: ExerciseAnswer; checked: boolean; ok?:boolean;
  showModel: boolean; ai:string; firsts: AnswerRow[]; rows: AnswerRow[]; retry: string[]; fixed: Record<string,boolean>;
  score?:number; passed?:boolean; earned?:number;
}
export const LEVEL_ORDER: Level[] = ['A1','A2','B1','B2','C1','C2'];
export const SKILLS: Skill[] = ['Compreensão','Escuta','Estrutura','Produção escrita','Conversação'];
export const rank = (level: Level) => LEVEL_ORDER.indexOf(level);
export const day = () => new Date().toLocaleDateString('sv-SE');
