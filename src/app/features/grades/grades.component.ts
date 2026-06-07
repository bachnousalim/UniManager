import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { GradesService } from '../../core/services/grades.service';
import { ModulesService } from '../../core/services/modules.service';
import { NotificationService } from '../../core/services/notification.service';
import { StudentsService } from '../../core/services/students.service';
import { Grade } from '../../shared/models/grade.model';

@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatPaginatorModule,
    MatSelectModule,
    MatTableModule
  ],
  template: `
    <section class="page">
      <header class="page-header">
        <div>
          <span class="eyebrow">Évaluation</span>
          <h1 class="page-title">Gestion des notes</h1>
          <p class="page-subtitle">Ajoutez, modifiez et filtrez les notes par étudiant.</p>
        </div>
      </header>

      <mat-card class="panel">
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="save()" class="form-grid">
            <mat-form-field appearance="outline">
              <mat-label>Étudiant</mat-label>
              <mat-select formControlName="etudiant">
                @for (student of students(); track student) {
                  <mat-option [value]="student">{{ student }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Module</mat-label>
              <mat-select formControlName="module">
                @for (module of modules(); track module) {
                  <mat-option [value]="module">{{ module }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Note /20</mat-label>
              <input matInput type="number" min="0" max="20" formControlName="note">
            </mat-form-field>
            <div class="form-actions">
              <button mat-button type="button" (click)="reset()">Réinitialiser</button>
              <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">
                <mat-icon>save</mat-icon>
                {{ editingId() ? 'Modifier' : 'Ajouter' }}
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <mat-card class="panel">
        <div class="table-toolbar">
          <mat-form-field appearance="outline">
            <mat-label>Voir notes par étudiant</mat-label>
            <input matInput (keyup)="applyFilter($event)" placeholder="Nom étudiant">
          </mat-form-field>
        </div>
        <div class="table-wrap">
          <table mat-table [dataSource]="dataSource">
            <ng-container matColumnDef="etudiant">
              <th mat-header-cell *matHeaderCellDef>Étudiant</th>
              <td mat-cell *matCellDef="let grade">{{ grade.etudiant }}</td>
            </ng-container>
            <ng-container matColumnDef="module">
              <th mat-header-cell *matHeaderCellDef>Module</th>
              <td mat-cell *matCellDef="let grade">{{ grade.module }}</td>
            </ng-container>
            <ng-container matColumnDef="note">
              <th mat-header-cell *matHeaderCellDef>Note</th>
              <td mat-cell *matCellDef="let grade"><span class="status-chip">{{ grade.note }}/20</span></td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let grade">
                <button mat-icon-button (click)="edit(grade)" aria-label="Modifier">
                  <mat-icon>edit</mat-icon>
                </button>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columns"></tr>
            <tr mat-row *matRowDef="let row; columns: columns"></tr>
          </table>
        </div>
        <mat-paginator [pageSize]="5" [pageSizeOptions]="[5, 10, 20]" />
      </mat-card>
    </section>
  `
})
export class GradesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  @ViewChild(MatPaginator) set paginator(paginator: MatPaginator) {
    this.dataSource.paginator = paginator;
  }

  readonly columns = ['etudiant', 'module', 'note', 'actions'];
  readonly dataSource = new MatTableDataSource<Grade>([]);
  readonly editingId = signal<number | null>(null);
  readonly students = signal<string[]>([]);
  readonly modules = signal<string[]>([]);

  readonly form = this.fb.nonNullable.group({
    etudiant: ['', Validators.required],
    module: ['', Validators.required],
    note: [0, [Validators.required, Validators.min(0), Validators.max(20)]]
  });

  constructor(
    private readonly gradesService: GradesService,
    private readonly studentsService: StudentsService,
    private readonly modulesService: ModulesService,
    private readonly notifications: NotificationService
  ) {}

  ngOnInit(): void {
    this.load();
    this.studentsService.getAll().subscribe((students) => this.students.set(students.map((s) => `${s.prenom} ${s.nom}`)));
    this.modulesService.getAll().subscribe((modules) => this.modules.set(modules.map((m) => m.nom)));
  }

  load(): void {
    this.gradesService.getAll().subscribe((grades) => (this.dataSource.data = grades));
  }

  save(): void {
    const value = this.form.getRawValue();
    const request = this.editingId()
      ? this.gradesService.update({ id: this.editingId() ?? 0, ...value })
      : this.gradesService.create(value);

    request.subscribe(() => {
      this.notifications.success(this.editingId() ? 'Note modifiée' : 'Note ajoutée');
      this.reset();
      this.load();
    });
  }

  edit(grade: Grade): void {
    this.editingId.set(grade.id);
    this.form.setValue({ etudiant: grade.etudiant, module: grade.module, note: grade.note });
  }

  reset(): void {
    this.editingId.set(null);
    this.form.reset({ etudiant: '', module: '', note: 0 });
  }

  applyFilter(event: Event): void {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }
}
