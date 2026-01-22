export interface Schedule {
  id: number;
  linea: string;
  origen: string;
  destino: string;
  salida: string;
  llegada: string;
}

export type CreateSchedule = Omit<Schedule, 'id'>;
