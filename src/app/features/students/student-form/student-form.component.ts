import { Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { NotificationService } from '../../../core/services/notification.service';
import { StudentsService } from '../../../core/services/students.service';
import { Student } from '../../../shared/models/student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule
  ],
  template: `
    <section class="page">
      <header class="page-header">
        <div>
          <span class="eyebrow">Dossier étudiant</span>
          <h1 class="page-title">{{ isEdit() ? 'Modifier étudiant' : 'Ajouter étudiant' }}</h1>
          <p class="page-subtitle">Les champs marqués sont validés avec Reactive Forms.</p>
        </div>
      </header>

      <mat-card class="panel">
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="save()" class="form-grid">
            <mat-form-field appearance="outline">
              <mat-label>Nom</mat-label>
              <input matInput formControlName="nom">
              <mat-error>Nom obligatoire</mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Prénom</mat-label>
              <input matInput formControlName="prenom">
              <mat-error>Prénom obligatoire</mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email">
              <mat-error>Email valide obligatoire</mat-error>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Filière</mat-label>
              <mat-select formControlName="filiere">
                @for (filiere of filieres; track filiere) {
                  <mat-option [value]="filiere">{{ filiere }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <mat-form-field appearance="outline">
              <mat-label>Niveau</mat-label>
              <mat-select formControlName="niveau">
                @for (niveau of niveaux; track niveau) {
                  <mat-option [value]="niveau">{{ niveau }}</mat-option>
                }
              </mat-select>
            </mat-form-field>
            <div class="form-actions">
              <a mat-button routerLink="/students">Annuler</a>
              <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">
                <mat-icon>save</mat-icon>
                Enregistrer
              </button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </section>
  `
})
export class StudentFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly filieres = ['Informatique', 'Mathématiques', 'Physique', 'Économie', 'Droit'];
  readonly niveaux = ['Licence 1', 'Licence 2', 'Licence 3', 'Master 1', 'Master 2'];
  readonly isEdit = signal(false);
  private studentId: number | null = null;

  readonly form = this.fb.nonNullable.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    filiere: ['', Validators.required],
    niveau: ['', Validators.required]
  });

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly students: StudentsService,
    private readonly notifications: NotificationService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (!id) {
      return;
    }

    this.studentId = id;
    this.isEdit.set(true);
    this.students.getById(id).subscribe((student) => {
      const { id: _id, ...formValue } = student;
      this.form.setValue(formValue);
    });
  }

  save(): void {
    const payload = this.form.getRawValue();
    const request = this.studentId
      ? this.students.update({ id: this.studentId, ...payload } as Student)
      : this.students.create(payload);

    request.subscribe(() => {
      this.notifications.success(this.studentId ? 'Étudiant modifié' : 'Étudiant ajouté');
      this.router.navigateByUrl('/students');
    });
  }
}
