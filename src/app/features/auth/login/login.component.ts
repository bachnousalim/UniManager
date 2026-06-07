import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatButtonModule,
    MatCardModule,
    MatFormFieldModule,
    MatIconModule,
    MatInputModule,
    MatSelectModule
  ],
  template: `
    <section class="login-page">
      <div class="login-visual">
        <span class="brand-mark">U</span>
        <h1>UniManager</h1>
        <p>Administration claire des étudiants, professeurs, modules, notes et emplois du temps.</p>
      </div>

      <mat-card class="login-card">
        <mat-card-header>
          <mat-card-title>Connexion</mat-card-title>
          <mat-card-subtitle>Choisissez un compte de démonstration ou saisissez vos identifiants.</mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="submit()" class="login-form">
            <mat-form-field appearance="outline">
              <mat-label>Compte démo</mat-label>
              <mat-select (selectionChange)="fillDemo($event.value)">
                <mat-option value="admin@unimanager.ma">Admin</mat-option>
                <mat-option value="professeur@unimanager.ma">Professeur</mat-option>
                <mat-option value="etudiant@unimanager.ma">Étudiant</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Email</mat-label>
              <mat-icon matPrefix>mail</mat-icon>
              <input matInput type="email" formControlName="email">
              @if (form.controls.email.hasError('required')) {
                <mat-error>Email obligatoire</mat-error>
              }
              @if (form.controls.email.hasError('email')) {
                <mat-error>Email invalide</mat-error>
              }
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Mot de passe</mat-label>
              <mat-icon matPrefix>lock</mat-icon>
              <input matInput type="password" formControlName="password">
              @if (form.controls.password.hasError('required')) {
                <mat-error>Mot de passe obligatoire</mat-error>
              }
            </mat-form-field>

            <button mat-flat-button color="primary" type="submit" [disabled]="form.invalid">
              <mat-icon>login</mat-icon>
              Se connecter
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    </section>
  `,
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required]
  });

  constructor(
    private readonly auth: AuthService,
    private readonly router: Router,
    private readonly notifications: NotificationService
  ) {}

  fillDemo(email: string): void {
    this.form.setValue({ email, password: 'password' });
  }

  submit(): void {
    if (this.form.invalid) {
      return;
    }

    this.auth.login(this.form.value.email ?? '', this.form.value.password ?? '').subscribe((session) => {
      if (!session) {
        this.notifications.error('Identifiants incorrects');
        return;
      }

      this.notifications.success(`Bienvenue ${session.name}`);
      this.router.navigateByUrl('/dashboard');
    });
  }
}
