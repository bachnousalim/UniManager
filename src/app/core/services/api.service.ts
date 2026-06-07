import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly baseUrl = 'http://localhost:3000';

  constructor(private readonly http: HttpClient) {}

  getAll<T>(endpoint: string) {
    return this.http.get<T[]>(`${this.baseUrl}/${endpoint}`);
  }

  getById<T>(endpoint: string, id: number) {
    return this.http.get<T>(`${this.baseUrl}/${endpoint}/${id}`);
  }

  create<T>(endpoint: string, payload: Omit<T, 'id'>) {
    return this.http.post<T>(`${this.baseUrl}/${endpoint}`, payload);
  }

  update<T extends { id: number }>(endpoint: string, payload: T) {
    return this.http.put<T>(`${this.baseUrl}/${endpoint}/${payload.id}`, payload);
  }

  delete(endpoint: string, id: number) {
    return this.http.delete<void>(`${this.baseUrl}/${endpoint}/${id}`);
  }
}
