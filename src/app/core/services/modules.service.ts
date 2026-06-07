import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { UniversityModule } from '../../shared/models/module.model';

@Injectable({ providedIn: 'root' })
export class ModulesService {
  private readonly endpoint = 'modules';

  constructor(private readonly api: ApiService) {}

  getAll() {
    return this.api.getAll<UniversityModule>(this.endpoint);
  }

  getById(id: number) {
    return this.api.getById<UniversityModule>(this.endpoint, id);
  }

  create(module: Omit<UniversityModule, 'id'>) {
    return this.api.create<UniversityModule>(this.endpoint, module);
  }

  update(module: UniversityModule) {
    return this.api.update<UniversityModule>(this.endpoint, module);
  }

  delete(id: number) {
    return this.api.delete(this.endpoint, id);
  }
}
