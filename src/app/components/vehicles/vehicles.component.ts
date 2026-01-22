import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { VehiclesService } from '../../services/vehicles.service';
import { CreateVehicle, Vehicle, VehicleStatus } from '../../models/vehicle.model';

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

@Component({
  selector: 'app-vehicles',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehicles.component.html',
})
export class VehiclesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly vehiclesService = inject(VehiclesService);

  vehiculos: Vehicle[] = [];
  loading = false;
  error: string | null = null;

  readonly estados: VehicleStatus[] = ['OnTime', 'Delay', 'Offline'];

  vehicleForm = this.fb.group({
    code: ['', [Validators.required, Validators.pattern(/^BUS-\d{3}$/)]],
    linea: ['', [Validators.required, Validators.pattern(/^L\d+$/)]],
    estado: ['OnTime' as VehicleStatus, Validators.required],
    ocupacion: [0, [Validators.required, Validators.min(0), Validators.max(100)]],
    ultimoPing: ['', [Validators.required, Validators.pattern(TIME_REGEX)]],
  });

  ngOnInit(): void {
    this.loadVehicles();
  }

  private loadVehicles(): void {
    this.loading = true;
    this.error = null;
    this.vehiclesService.list().subscribe({
      next: (data) => {
        this.vehiculos = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar la lista de vehículos.';
        this.loading = false;
      },
    });
  }

  submitVehicle(): void {
    if (this.vehicleForm.invalid) {
      this.vehicleForm.markAllAsTouched();
      return;
    }

    const value = this.vehicleForm.getRawValue();
    const payload: CreateVehicle = {
      code: value.code ?? '',
      linea: value.linea ?? '',
      estado: (value.estado ?? 'OnTime') as VehicleStatus,
      ocupacion: value.ocupacion ?? 0,
      ultimoPing: value.ultimoPing ?? '',
    };

    this.loading = true;
    this.vehiclesService.create(payload).subscribe({
      next: (created) => {
        this.vehiculos = [created, ...this.vehiculos];
        this.loading = false;
        this.vehicleForm.reset({
          code: '',
          linea: '',
          estado: 'OnTime',
          ocupacion: 0,
          ultimoPing: '',
        });
      },
      error: () => {
        this.error = 'No se pudo guardar el vehículo.';
        this.loading = false;
      },
    });
  }
}
