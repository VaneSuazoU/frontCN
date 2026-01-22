import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { CreateSchedule, Schedule } from '../models/schedule.model';

@Injectable({ providedIn: 'root' })
export class SchedulesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.baseUrl}/api/schedules`;

  list() {
    return this.http.get<Schedule[]>(this.baseUrl);
  }

  create(payload: CreateSchedule) {
    return this.http.post<Schedule>(this.baseUrl, payload);
  }
}
