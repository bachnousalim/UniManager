import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { ScheduleItem } from '../../shared/models/schedule.model';

@Injectable({ providedIn: 'root' })
export class ScheduleService {
  constructor(private readonly api: ApiService) {}

  getAll() {
    return this.api.getAll<ScheduleItem>('schedule');
  }
}
