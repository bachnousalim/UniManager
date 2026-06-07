import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ModulesService } from '../../../core/services/modules.service';
import { NotificationService } from '../../../core/services/notification.service';
import { TeachersService } from '../../../core/services/teachers.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { UniversityModule } from '../../../shared/models/module.model';

@Component({
  selector: 'app-modules-list',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatDialogModule,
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
          <span class="eyebrow">Programme</span>
          <h1 class="page-title">Modules</h1>
          <p class="page-subtitle">Gestion des modules par professeur et semestre.</p>
        </div>
      </header>

      <mat-card class="panel">
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="save()" class="form-grid">
            <mat-form-field appearance="outline">
              <mat-label>Nom du module</mat-label>
              <input matInput formControlName="nom">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Professeur</mat-label>
              <mat-select formControlName="professeur">
                @for (teacher of teachers(); track teacher) {
                  <mat-option [value]="teacher">{{ teacher }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Semestre</mat-label>
              <mat-select formControlName="semestre">
                @for (semestre of semestres; track semestre) {
                  <mat-option [value]="semestre">{{ semestre }}</mat-option>
                }
              </mat-select>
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

      <div class="panel">
        <div class="table-toolbar">
          <mat-form-field appearance="outline">
            <mat-label>Rechercher</mat-label>
            <mat-icon matPrefix>search</mat-icon>
            <input matInput (keyup)="applyFilter($event)" placeholder="Module, professeur, semestre">
          </mat-form-field>
        </div>
        <div class="table-wrap">
          <table mat-table [dataSource]="dataSource">
            <ng-container matColumnDef="nom">
              <th mat-header-cell *matHeaderCellDef>Module</th>
              <td mat-cell *matCellDef="let item">{{ item.nom }}</td>
            </ng-container>
            <ng-container matColumnDef="professeur">
              <th mat-header-cell *matHeaderCellDef>Professeur</th>
              <td mat-cell *matCellDef="let item">{{ item.professeur }}</td>
            </ng-container>
            <ng-container matColumnDef="semestre">
              <th mat-header-cell *matHeaderCellDef>Semestre</th>
              <td mat-cell *matCellDef="let item"><span class="status-chip">{{ item.semestre }}</span></td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let item">
                <div class="actions">
                  <button mat-icon-button (click)="edit(item)" aria-label="Modifier">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" (click)="confirmDelete(item)" aria-label="Supprimer">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columns"></tr>
            <tr mat-row *matRowDef="let row; columns: columns"></tr>
          </table>
        </div>
        <mat-paginator [pageSize]="5" [pageSizeOptions]="[5, 10, 20]" />
      </div>
    </section>
  `
})
export class ModulesListComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  @ViewChild(MatPaginator) set paginator(paginator: MatPaginator) {
    this.dataSource.paginator = paginator;
  }

  readonly columns = ['nom', 'professeur', 'semestre', 'actions'];
  readonly dataSource = new MatTableDataSource<UniversityModule>([]);
  readonly editingId = signal<number | null>(null);
  readonly teachers = signal<string[]>([]);
  readonly semestres = ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'];

  readonly form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    professeur: ['', Validators.required],
    semestre: ['', Validators.required]
  });

  constructor(
    private readonly modules: ModulesService,
    private readonly teachersService: TeachersService,
    private readonly dialog: MatDialog,
    private readonly notifications: NotificationService
  ) {}

  ngOnInit(): void {
    this.load();
    this.teachersService.getAll().subscribe((teachers) => this.teachers.set(teachers.map((teacher) => teacher.nom)));
  }

  load(): void {
    this.modules.getAll().subscribe((modules) => (this.dataSource.data = modules));
  }

  save(): void {
    const payload = this.form.getRawValue();
    const request = this.editingId()
      ? this.modules.update({ id: this.editingId() ?? 0, ...payload })
      : this.modules.create(payload);

    request.subscribe(() => {
      this.notifications.success(this.editingId() ? 'Module modifié' : 'Module ajouté');
      this.reset();
      this.load();
    });
  }

  edit(item: UniversityModule): void {
    this.editingId.set(item.id);
    this.form.setValue({
      nom: item.nom,
      professeur: item.professeur,
      semestre: item.semestre
    });
  }

  reset(): void {
    this.editingId.set(null);
    this.form.reset({ nom: '', professeur: '', semestre: '' });
  }

  applyFilter(event: Event): void {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  confirmDelete(item: UniversityModule): void {
    this.dialog
      .open(ConfirmDialogComponent, {
        data: { title: 'Supprimer module', message: `Supprimer ${item.nom} ?` }
      })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        this.modules.delete(item.id).subscribe(() => {
          this.notifications.success('Module supprimé');
          this.load();
        });
      });
  }
}
