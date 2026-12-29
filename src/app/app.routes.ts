import { Routes } from '@angular/router';
import { CvPage } from './pages/cv-page';
import { StudyPage } from './pages/study-page';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'cv' },
  { path: 'cv', component: CvPage },
  { path: 'estudiar', component: StudyPage },
  { path: '**', redirectTo: 'cv' },
];
