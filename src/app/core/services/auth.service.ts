import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, tap } from 'rxjs';
import { ApiService } from './api.service';
import { AuthSession, User, UserRole } from '../../shared/models/user.model';

const SESSION_KEY = 'unimanager_session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly session = signal<AuthSession | null>(this.loadSession());

  constructor(
    private readonly api: ApiService,
    private readonly router: Router
  ) {}

  login(email: string, password: string): Observable<AuthSession | null> {
    return this.api.getAll<User>('users').pipe(
      map((users) => users.find((user) => user.email === email && user.password === password) ?? null),
      map((user) => (user ? this.toSession(user) : null)),
      tap((session) => {
        if (session) {
          localStorage.setItem(SESSION_KEY, JSON.stringify(session));
          this.session.set(session);
        }
      })
    );
  }

  logout(): void {
    localStorage.removeItem(SESSION_KEY);
    this.session.set(null);
    this.router.navigateByUrl('/login');
  }

  isAuthenticated(): boolean {
    return this.session() !== null;
  }

  hasRole(roles: UserRole[]): boolean {
    const current = this.session();
    return !!current && roles.includes(current.role);
  }

  private toSession(user: User): AuthSession {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    };
  }

  private loadSession(): AuthSession | null {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as AuthSession;
    } catch {
      localStorage.removeItem(SESSION_KEY);
      return null;
    }
  }
}
