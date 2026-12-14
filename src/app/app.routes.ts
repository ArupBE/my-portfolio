
import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./pages/home/home.component').then(
            (m) => m.HomeComponent
          ),
      },
      {
        path: 'about',
        loadComponent: () =>
          import('./pages/about/about.component').then(
            (m) => m.AboutComponent
          ),
      },
      {
        path: 'experience',
        loadComponent: () =>
          import('./pages/experience/experience.component').then(
            (m) => m.ExperienceComponent
          ),
      },
      {
        path: 'skills',
        loadComponent: () =>
          import('./pages/skills/skills.component').then(
            (m) => m.SkillsComponent
          ),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('./pages/projects/projects.component').then(
            (m) => m.ProjectsComponent
          ),
      },
      {
        path: 'education',
        loadComponent: () =>
          import('./pages/education/education.component').then(
            (m) => m.EducationComponent
          ),
      },
      {
        path: 'contact',
        loadComponent: () =>
          import('./pages/contact/contact.component').then(
            (m) => m.ContactComponent
          ),
      },
      {
        path: 'certificates',
        loadComponent: () =>
          import('./pages/certificates/certificates.component').then(
            (m) => m.CertificatesComponent
          ),
      }
    ],
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/error/not-found/not-found.component').then(
        (m) => m.NotFoundComponent
      ),
  },
];
