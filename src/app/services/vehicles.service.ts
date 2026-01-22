import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { CreateVehicle, Vehicle } from '../models/vehicle.model';

@Injectable({ providedIn: 'root' })
export class VehiclesService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = `${environment.api.baseUrl}/api/vehicles`;

  list() {
    return this.http.get<Vehicle[]>(this.baseUrl);
  }

  create(payload: CreateVehicle) {
    return this.http.post<Vehicle>(this.baseUrl, payload);
  }
}
