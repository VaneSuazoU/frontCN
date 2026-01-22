export type VehicleStatus = 'OnTime' | 'Delay' | 'Offline';

export interface Vehicle {
  id: number;
  code: string;
  linea: string;
  estado: VehicleStatus;
  ocupacion: number;
  ultimoPing: string;
}

export type CreateVehicle = Omit<Vehicle, 'id'>;
