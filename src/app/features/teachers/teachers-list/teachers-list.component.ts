import { Component, OnInit, ViewChild, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { NotificationService } from '../../../core/services/notification.service';
import { TeachersService } from '../../../core/services/teachers.service';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { Teacher } from '../../../shared/models/teacher.model';

@Component({
  selector: 'app-teachers-list',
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
    MatTableModule
  ],
  template: `
    <section class="page">
      <header class="page-header">
        <div>
          <span class="eyebrow">Encadrement</span>
          <h1 class="page-title">Professeurs</h1>
          <p class="page-subtitle">CRUD complet des enseignants et spécialités.</p>
        </div>
      </header>

      <mat-card class="panel">
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="save()" class="form-grid">
            <mat-form-field appearance="outline">
              <mat-label>Nom</mat-label>
              <input matInput formControlName="nom">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Spécialité</mat-label>
              <input matInput formControlName="specialite">
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email">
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
            <input matInput (keyup)="applyFilter($event)" placeholder="Nom, spécialité, email">
          </mat-form-field>
        </div>
        <div class="table-wrap">
          <table mat-table [dataSource]="dataSource">
            <ng-container matColumnDef="nom">
              <th mat-header-cell *matHeaderCellDef>Nom</th>
              <td mat-cell *matCellDef="let teacher">{{ teacher.nom }}</td>
            </ng-container>
            <ng-container matColumnDef="specialite">
              <th mat-header-cell *matHeaderCellDef>Spécialité</th>
              <td mat-cell *matCellDef="let teacher">{{ teacher.specialite }}</td>
            </ng-container>
            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef>Email</th>
              <td mat-cell *matCellDef="let teacher">{{ teacher.email }}</td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let teacher">
                <div class="actions">
                  <button mat-icon-button (click)="edit(teacher)" aria-label="Modifier">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button color="warn" (click)="confirmDelete(teacher)" aria-label="Supprimer">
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
export class TeachersListComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  @ViewChild(MatPaginator) set paginator(paginator: MatPaginator) {
    this.dataSource.paginator = paginator;
  }

  readonly columns = ['nom', 'specialite', 'email', 'actions'];
  readonly dataSource = new MatTableDataSource<Teacher>([]);
  readonly editingId = signal<number | null>(null);

  readonly form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    specialite: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]]
  });

  constructor(
    private readonly teachers: TeachersService,
    private readonly dialog: MatDialog,
    private readonly notifications: NotificationService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.teachers.getAll().subscribe((teachers) => (this.dataSource.data = teachers));
  }

  save(): void {
    const payload = this.form.getRawValue();
    const request = this.editingId()
      ? this.teachers.update({ id: this.editingId() ?? 0, ...payload })
      : this.teachers.create(payload);

    request.subscribe(() => {
      this.notifications.success(this.editingId() ? 'Professeur modifié' : 'Professeur ajouté');
      this.reset();
      this.load();
    });
  }

  edit(teacher: Teacher): void {
    this.editingId.set(teacher.id);
    this.form.setValue({
      nom: teacher.nom,
      specialite: teacher.specialite,
      email: teacher.email
    });
  }

  reset(): void {
    this.editingId.set(null);
    this.form.reset({ nom: '', specialite: '', email: '' });
  }

  applyFilter(event: Event): void {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  confirmDelete(teacher: Teacher): void {
    this.dialog
      .open(ConfirmDialogComponent, {
        data: { title: 'Supprimer professeur', message: `Supprimer ${teacher.nom} ?` }
      })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }
        this.teachers.delete(teacher.id).subscribe(() => {
          this.notifications.success('Professeur supprimé');
          this.load();
        });
      });
  }
}
