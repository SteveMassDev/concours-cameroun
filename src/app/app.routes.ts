import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Concours après le bac au Cameroun',
    loadComponent: () => import('./pages/accueil/accueil').then((m) => m.Accueil),
  },
  {
    path: 'concours/:slug',
    title: 'Fiche concours',
    loadComponent: () =>
      import('./pages/concours-detail/concours-detail').then((m) => m.ConcoursDetail),
  },
  {
    path: 'etablissements/:id',
    title: 'Établissement',
    loadComponent: () =>
      import('./pages/etablissement/etablissement').then((m) => m.EtablissementPage),
  },
  {
    path: 'calendrier',
    title: 'Calendrier des concours',
    loadComponent: () => import('./pages/calendrier/calendrier').then((m) => m.Calendrier),
  },
  {
    path: 'a-propos',
    title: 'À propos',
    loadComponent: () => import('./pages/a-propos/a-propos').then((m) => m.APropos),
  },
  { path: '**', redirectTo: '' },
];
