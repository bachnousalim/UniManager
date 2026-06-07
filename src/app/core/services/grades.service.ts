import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Grade } from '../../shared/models/grade.model';

@Injectable({ providedIn: 'root' })
export class GradesService {
  private readonly endpoint = 'grades';

  constructor(private readonly api: ApiService) {}

  getAll() {
    return this.api.getAll<Grade>(this.endpoint);
  }

  create(grade: Omit<Grade, 'id'>) {
    return this.api.create<Grade>(this.endpoint, grade);
  }

  update(grade: Grade) {
    return this.api.update<Grade>(this.endpoint, grade);
  }

  delete(id: number) {
    return this.api.delete(this.endpoint, id);
  }
}
