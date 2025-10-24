import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="login-container">
      <header class="login-header">
        <div class="logo">LOGO</div>
      </header>
      <div class="login-card">
        <div class="form-section">
          <div class="avatar-icon">
            <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
          </div>
          <div class="social-icons">
            <!-- SVGs de redes sociales aquí -->
          </div>
          <form (submit)="login()">
            <input type="email" placeholder="CORREO ELECTRÓNICO" required>
            <input type="password" placeholder="CONTRASEÑA" required>
            <button type="submit" class="btn-primary">INICIAR SESION</button>
           <a routerLink="/register" class="btn-secondary">Registrarse</a>
          </form>
        </div>
        <div class="info-section">
          <h3>¿Quiénes Somos?</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./login.css']
})
export class LoginComponent {
  constructor(private router: Router) {}

  login() {
    this.router.navigate(['/app/pools']); // Navega al dashboard después del login
  }
}
