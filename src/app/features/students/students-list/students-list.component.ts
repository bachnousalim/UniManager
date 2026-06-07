import { Component, OnInit, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { NotificationService } from '../../../core/services/notification.service';
import { StudentsService } from '../../../core/services/students.service';
import { Student } from '../../../shared/models/student.model';

@Component({
  selector: 'app-students-list',
  standalone: true,
  imports: [
    RouterLink,
    MatButtonModule,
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
          <span class="eyebrow">Scolarité</span>
          <h1 class="page-title">Étudiants</h1>
          <p class="page-subtitle">Liste, recherche, pagination et gestion des dossiers étudiants.</p>
        </div>
        <a mat-flat-button color="primary" routerLink="/students/new">
          <mat-icon>add</mat-icon>
          Ajouter étudiant
        </a>
      </header>

      <div class="panel">
        <div class="table-toolbar">
          <mat-form-field appearance="outline">
            <mat-label>Rechercher</mat-label>
            <mat-icon matPrefix>search</mat-icon>
            <input matInput (keyup)="applyFilter($event)" placeholder="Nom, email, filière">
          </mat-form-field>
        </div>

        <div class="table-wrap">
          <table mat-table [dataSource]="dataSource">
            <ng-container matColumnDef="nom">
              <th mat-header-cell *matHeaderCellDef>Nom</th>
              <td mat-cell *matCellDef="let student">{{ student.nom }}</td>
            </ng-container>
            <ng-container matColumnDef="prenom">
              <th mat-header-cell *matHeaderCellDef>Prénom</th>
              <td mat-cell *matCellDef="let student">{{ student.prenom }}</td>
            </ng-container>
            <ng-container matColumnDef="email">
              <th mat-header-cell *matHeaderCellDef>Email</th>
              <td mat-cell *matCellDef="let student">{{ student.email }}</td>
            </ng-container>
            <ng-container matColumnDef="filiere">
              <th mat-header-cell *matHeaderCellDef>Filière</th>
              <td mat-cell *matCellDef="let student">{{ student.filiere }}</td>
            </ng-container>
            <ng-container matColumnDef="niveau">
              <th mat-header-cell *matHeaderCellDef>Niveau</th>
              <td mat-cell *matCellDef="let student"><span class="status-chip">{{ student.niveau }}</span></td>
            </ng-container>
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let student">
                <div class="actions">
                  <a mat-icon-button [routerLink]="['/students', student.id, 'edit']" aria-label="Modifier">
                    <mat-icon>edit</mat-icon>
                  </a>
                  <button mat-icon-button color="warn" (click)="confirmDelete(student)" aria-label="Supprimer">
                    <mat-icon>delete</mat-icon>
                  </button>
                </div>
              </td>
            </ng-container>
            <tr mat-header-row *matHeaderRowDef="columns"></tr>
            <tr mat-row *matRowDef="let row; columns: columns"></tr>
          </table>
        </div>
        <mat-paginator [pageSize]="5" [pageSizeOptions]="[5, 10, 20]" showFirstLastButtons />
      </div>
    </section>
  `
})
export class StudentsListComponent implements OnInit {
  @ViewChild(MatPaginator) set paginator(paginator: MatPaginator) {
    this.dataSource.paginator = paginator;
  }

  readonly columns = ['nom', 'prenom', 'email', 'filiere', 'niveau', 'actions'];
  readonly dataSource = new MatTableDataSource<Student>([]);

  constructor(
    private readonly students: StudentsService,
    private readonly dialog: MatDialog,
    private readonly notifications: NotificationService
  ) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.students.getAll().subscribe((students) => (this.dataSource.data = students));
  }

  applyFilter(event: Event): void {
    this.dataSource.filter = (event.target as HTMLInputElement).value.trim().toLowerCase();
  }

  confirmDelete(student: Student): void {
    this.dialog
      .open(ConfirmDialogComponent, {
        data: {
          title: 'Supprimer étudiant',
          message: `Supprimer ${student.prenom} ${student.nom} ?`
        }
      })
      .afterClosed()
      .subscribe((confirmed) => {
        if (!confirmed) {
          return;
        }

        this.students.delete(student.id).subscribe(() => {
          this.notifications.success('Étudiant supprimé');
          this.load();
        });
      });
  }
}
