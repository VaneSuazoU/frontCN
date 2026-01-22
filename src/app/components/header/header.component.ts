import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  nav = [
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/vehiculos', label: 'Vehículos' },
    { path: '/horarios', label: 'Horarios' },
    { path: '/alertas', label: 'Alertas' },
  ];

  constructor(public auth: AuthService) {}

  async login(): Promise<void> {
    await this.auth.loginRedirect();
  }

  logout(): void {
    this.auth.logout();
  }
}
