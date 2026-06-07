import { Component, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { GradesService } from '../../core/services/grades.service';
import { ModulesService } from '../../core/services/modules.service';
import { StudentsService } from '../../core/services/students.service';
import { TeachersService } from '../../core/services/teachers.service';

interface StatCard {
  label: string;
  value: number;
  icon: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  template: `
    <section class="page">
      <header class="page-header">
        <div>
          <span class="eyebrow">Vue globale</span>
          <h1 class="page-title">Dashboard</h1>
          <p class="page-subtitle">Suivi instantané des données académiques.</p>
        </div>
      </header>

      <div class="stats-grid">
        @for (stat of stats(); track stat.label) {
          <mat-card class="stat-card">
            <mat-card-content>
              <span class="stat-icon"><mat-icon>{{ stat.icon }}</mat-icon></span>
              <div>
                <strong>{{ stat.value }}</strong>
                <span>{{ stat.label }}</span>
              </div>
            </mat-card-content>
          </mat-card>
        }
      </div>

      <div class="dashboard-grid">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Activité récente</mat-card-title>
            <mat-card-subtitle>Résumé académique</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <ul>
              <li>Inscriptions et modules synchronisés avec JSON Server.</li>
              <li>Notes gérées par étudiant et par module.</li>
              <li>Routes protégées selon le rôle connecté.</li>
            </ul>
          </mat-card-content>
        </mat-card>

        <mat-card>
          <mat-card-header>
            <mat-card-title>Qualité pédagogique</mat-card-title>
            <mat-card-subtitle>Indicateur simplifié</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="score">{{ averageGrade() }}/20</div>
            <p>Moyenne générale calculée depuis les notes disponibles.</p>
          </mat-card-content>
        </mat-card>
      </div>
    </section>
  `,
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
  readonly stats = signal<StatCard[]>([
    { label: 'Étudiants', value: 0, icon: 'school' },
    { label: 'Professeurs', value: 0, icon: 'co_present' },
    { label: 'Modules', value: 0, icon: 'menu_book' },
    { label: 'Notes', value: 0, icon: 'grading' }
  ]);
  readonly averageGrade = signal('0.00');

  constructor(
    private readonly students: StudentsService,
    private readonly teachers: TeachersService,
    private readonly modules: ModulesService,
    private readonly grades: GradesService
  ) {}

  ngOnInit(): void {
    forkJoin({
      students: this.students.getAll(),
      teachers: this.teachers.getAll(),
      modules: this.modules.getAll(),
      grades: this.grades.getAll()
    }).subscribe(({ students, teachers, modules, grades }) => {
      this.stats.set([
        { label: 'Étudiants', value: students.length, icon: 'school' },
        { label: 'Professeurs', value: teachers.length, icon: 'co_present' },
        { label: 'Modules', value: modules.length, icon: 'menu_book' },
        { label: 'Notes', value: grades.length, icon: 'grading' }
      ]);
      const total = grades.reduce((sum, grade) => sum + grade.note, 0);
      this.averageGrade.set(grades.length ? (total / grades.length).toFixed(2) : '0.00');
    });
  }
}
