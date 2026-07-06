import { Routes } from '@angular/router';


export const routes: Routes = [
  {path: '', loadComponent: () => import('./home/home').then(m => m.Home)},
  {path: 'sobre', loadComponent: () => import('./sobre/sobre').then(m => m.Sobre)},
  {path: 'experiencias', loadComponent: () => import('./experiencias/experiencias').then(m => m.Experiencias)},
  {path: 'projetos', loadComponent: () => import('./projetos/projetos').then(m => m.Projetos)},
  {path: 'contato', loadComponent: () => import('./contato/contato').then(m => m.Contato)},

];
