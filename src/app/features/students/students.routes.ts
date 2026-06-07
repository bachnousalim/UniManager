import { Routes } from '@angular/router';
import { StudentFormComponent } from './student-form/student-form.component';
import { StudentsListComponent } from './students-list/students-list.component';

export const STUDENTS_ROUTES: Routes = [
  { path: '', component: StudentsListComponent },
  { path: 'new', component: StudentFormComponent },
  { path: ':id/edit', component: StudentFormComponent }
];
