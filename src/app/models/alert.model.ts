export type AlertSeverity = 'alta' | 'media' | 'baja';

export interface Alert {
  id: number;
  tipo: string;
  severidad: AlertSeverity;
  mensaje: string;
  timestamp: string;
}
