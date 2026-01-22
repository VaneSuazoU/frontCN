import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AlertsService } from '../../services/alerts.service';
import { Alert } from '../../models/alert.model';

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alerts.component.html',
})
export class AlertsComponent implements OnInit {
  private readonly alertsService = inject(AlertsService);

  alertas: Alert[] = [];
  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loading = true;
    this.alertsService.list().subscribe({
      next: (data) => {
        this.alertas = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudieron cargar las alertas.';
        this.loading = false;
      },
    });
  }
}
