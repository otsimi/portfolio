import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component')
        .then(m => m.HomeComponent),
    title: 'Home | Brighton Obadia'
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component')
        .then(m => m.AboutComponent),
    title: 'About | Brighton Obadia'
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./pages/experience/experience.component')
        .then(m => m.ExperienceComponent),
    title: 'Experience | Brighton Obadia'
  },
  {
    path: 'skills',
    loadComponent: () =>
      import('./pages/skills/skills.component')
        .then(m => m.SkillsComponent),
    title: 'Skills | Brighton Obadia'
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./pages/projects/projects.component')
        .then(m => m.ProjectsComponent),
    title: 'Projects | Brighton Obadia'
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component')
        .then(m => m.ContactComponent),
    title: 'Contact | Brighton Obadia'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
