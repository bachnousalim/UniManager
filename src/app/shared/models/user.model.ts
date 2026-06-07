export type UserRole = 'admin' | 'professeur' | 'étudiant';

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export interface AuthSession {
  id: number;
  name: string;
  email: string;
  role: UserRole;
}
