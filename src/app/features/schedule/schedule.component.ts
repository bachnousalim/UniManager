import { Component, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { ScheduleService } from '../../core/services/schedule.service';
import { ScheduleItem } from '../../shared/models/schedule.model';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [MatCardModule, MatIconModule],
  template: `
    <section class="page">
      <header class="page-header">
        <div>
          <span class="eyebrow">Planning</span>
          <h1 class="page-title">Emploi du temps</h1>
          <p class="page-subtitle">Planning hebdomadaire des cours et salles.</p>
        </div>
      </header>

      <div class="schedule-grid">
        @for (item of schedule(); track item.id) {
          <mat-card>
            <mat-card-content>
              <div class="time">
                <mat-icon>schedule</mat-icon>
                <strong>{{ item.jour }}</strong>
                <span>{{ item.heure }}</span>
              </div>
              <h2>{{ item.module }}</h2>
              <p>{{ item.professeur }} · Salle {{ item.salle }}</p>
            </mat-card-content>
          </mat-card>
        }
      </div>
    </section>
  `,
  styles: [
    `
      .schedule-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 16px;
      }

      mat-card {
        border-radius: 8px;
      }

      .time {
        display: flex;
        align-items: center;
        gap: 8px;
        color: var(--app-primary);
      }

      .time span {
        margin-left: auto;
        color: var(--app-muted);
      }

      h2 {
        margin: 16px 0 8px;
        font-size: 1.1rem;
      }

      p {
        color: var(--app-muted);
        margin: 0;
      }

      @media (max-width: 1000px) {
        .schedule-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 640px) {
        .schedule-grid {
          grid-template-columns: 1fr;
        }
      }
    `
  ]
})
export class ScheduleComponent implements OnInit {
  readonly schedule = signal<ScheduleItem[]>([]);

  constructor(private readonly scheduleService: ScheduleService) {}

  ngOnInit(): void {
    this.scheduleService.getAll().subscribe((items) => this.schedule.set(items));
  }
}
