import { Routes } from '@angular/router';
export const routes:Routes=[
 {path:'home',loadComponent:()=>import('./features/course.component').then(m=>m.HomeComponent)},
 {path:'levels',loadComponent:()=>import('./features/course.component').then(m=>m.LevelsComponent)},
 {path:'practice',loadComponent:()=>import('./features/course.component').then(m=>m.PracticeComponent)},
 {path:'assessment',loadComponent:()=>import('./features/assessment.component').then(m=>m.AssessmentComponent)},
 {path:'assessment-run',loadComponent:()=>import('./features/assessment.component').then(m=>m.AssessmentRunComponent)},
 {path:'assessment-review',loadComponent:()=>import('./features/assessment.component').then(m=>m.AssessmentReviewComponent)},
 {path:'exercise',loadComponent:()=>import('./features/study.component').then(m=>m.StudyComponent)},
 {path:'tutor',loadComponent:()=>import('./features/tutor.component').then(m=>m.TutorComponent)},
 {path:'review',loadComponent:()=>import('./features/account.component').then(m=>m.ReviewComponent)},
 {path:'progress',loadComponent:()=>import('./features/account.component').then(m=>m.ProgressComponent)},
 {path:'settings',loadComponent:()=>import('./features/account.component').then(m=>m.SettingsComponent)},
 {path:'',redirectTo:'home',pathMatch:'full'},{path:'**',redirectTo:'home'}
];
