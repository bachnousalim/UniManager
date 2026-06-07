import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Teacher } from '../../shared/models/teacher.model';

@Injectable({ providedIn: 'root' })
export class TeachersService {
  private readonly endpoint = 'teachers';

  constructor(private readonly api: ApiService) {}

  getAll() {
    return this.api.getAll<Teacher>(this.endpoint);
  }

  getById(id: number) {
    return this.api.getById<Teacher>(this.endpoint, id);
  }

  create(teacher: Omit<Teacher, 'id'>) {
    return this.api.create<Teacher>(this.endpoint, teacher);
  }

  update(teacher: Teacher) {
    return this.api.update<Teacher>(this.endpoint, teacher);
  }

  delete(id: number) {
    return this.api.delete(this.endpoint, id);
  }
}
