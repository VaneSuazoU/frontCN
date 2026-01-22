export interface DashboardKpi {
  onTimePct: number;
  atrasos: number;
  vehiculosActivos: number;
}

export interface DashboardEvent {
  id: number;
  tipo: string;
  linea: string;
  mensaje: string;
  timestamp: string;
}

export interface DashboardResponse {
  kpi: DashboardKpi;
  eventos: DashboardEvent[];
}
