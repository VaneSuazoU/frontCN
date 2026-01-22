import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardEvent, DashboardKpi } from '../../models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent implements OnInit {
  private readonly dashboardService = inject(DashboardService);

  kpi: DashboardKpi | null = null;
  eventos: DashboardEvent[] = [];
  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.loading = true;
    this.dashboardService.getDashboard().subscribe({
      next: (data) => {
        this.kpi = data.kpi;
        this.eventos = data.eventos;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar el dashboard.';
        this.loading = false;
      },
    });
  }
}
