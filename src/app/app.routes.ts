import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { VehiclesComponent } from './components/vehicles/vehicles.component';
import { SchedulesComponent } from './components/schedules/schedules.component';
import { AlertsComponent } from './components/alerts/alerts.component';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'dashboard' },
	{ path: 'dashboard', canActivate: [authGuard], component: DashboardComponent },
	{ path: 'vehiculos', canActivate: [authGuard], component: VehiclesComponent },
	{ path: 'horarios', canActivate: [authGuard], component: SchedulesComponent },
	{ path: 'alertas', canActivate: [authGuard], component: AlertsComponent },
	{ path: '**', redirectTo: 'dashboard' },
];
