import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';
import { SchedulesService } from '../../services/schedules.service';
import { CreateSchedule, Schedule } from '../../models/schedule.model';

interface Trip {
  id: number;
  linea: string;
  origen: string;
  destino: string;
  salida: string;
  llegada: string;
}

const TIME_REGEX = /^([01]\d|2[0-3]):[0-5]\d$/;

@Component({
  selector: 'app-schedules',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './schedules.component.html',
})
export class SchedulesComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly schedulesService = inject(SchedulesService);

  trips: Schedule[] = [];
  loading = false;
  error: string | null = null;

  scheduleForm = this.fb.group({
    linea: ['', [Validators.required, Validators.pattern(/^L\d+$/)]],
    origen: ['', [Validators.required, Validators.minLength(3)]],
    destino: ['', [Validators.required, Validators.minLength(3)]],
    salida: ['', [Validators.required, Validators.pattern(TIME_REGEX)]],
    llegada: ['', [Validators.required, Validators.pattern(TIME_REGEX)]],
  });

  ngOnInit(): void {
    this.loadSchedules();
  }

  private loadSchedules(): void {
    this.loading = true;
    this.error = null;
    this.schedulesService.list().subscribe({
      next: (data) => {
        this.trips = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar la lista de horarios.';
        this.loading = false;
      },
    });
  }

  submitSchedule(): void {
    if (this.scheduleForm.invalid) {
      this.scheduleForm.markAllAsTouched();
      return;
    }

    const value = this.scheduleForm.getRawValue();
    const payload: CreateSchedule = {
      linea: value.linea ?? '',
      origen: value.origen ?? '',
      destino: value.destino ?? '',
      salida: value.salida ?? '',
      llegada: value.llegada ?? '',
    };

    this.loading = true;
    this.schedulesService.create(payload).subscribe({
      next: (created) => {
        this.trips = [created, ...this.trips];
        this.loading = false;
        this.scheduleForm.reset({
          linea: '',
          origen: '',
          destino: '',
          salida: '',
          llegada: '',
        });
      },
      error: () => {
        this.error = 'No se pudo guardar el horario.';
        this.loading = false;
      },
    });
  }
}
