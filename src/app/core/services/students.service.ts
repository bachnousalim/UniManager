import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Student } from '../../shared/models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentsService {
  private readonly endpoint = 'students';

  constructor(private readonly api: ApiService) {}

  getAll() {
    return this.api.getAll<Student>(this.endpoint);
  }

  getById(id: number) {
    return this.api.getById<Student>(this.endpoint, id);
  }

  create(student: Omit<Student, 'id'>) {
    return this.api.create<Student>(this.endpoint, student);
  }

  update(student: Student) {
    return this.api.update<Student>(this.endpoint, student);
  }

  delete(id: number) {
    return this.api.delete(this.endpoint, id);
  }
}
