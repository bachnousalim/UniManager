import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';
import { MainLayoutComponent } from './layouts/main-layout/main-layout.component';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login/login.component').then((m) => m.LoginComponent)
  },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'dashboard'
      },
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent)
      },
      {
        path: 'students',
        canActivate: [roleGuard],
        data: { roles: ['admin', 'professeur'] },
        loadChildren: () => import('./features/students/students.routes').then((m) => m.STUDENTS_ROUTES)
      },
      {
        path: 'teachers',
        canActivate: [roleGuard],
        data: { roles: ['admin'] },
        loadChildren: () => import('./features/teachers/teachers.routes').then((m) => m.TEACHERS_ROUTES)
      },
      {
        path: 'modules',
        loadChildren: () => import('./features/modules/modules.routes').then((m) => m.MODULES_ROUTES)
      },
      {
        path: 'grades',
        canActivate: [roleGuard],
        data: { roles: ['admin', 'professeur'] },
        loadComponent: () =>
          import('./features/grades/grades.component').then((m) => m.GradesComponent)
      },
      {
        path: 'schedule',
        loadComponent: () =>
          import('./features/schedule/schedule.component').then((m) => m.ScheduleComponent)
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/auth/profile/profile.component').then((m) => m.ProfileComponent)
      }
    ]
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.component').then((m) => m.NotFoundComponent)
  }
];
