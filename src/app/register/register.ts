import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="auth-container">
      <div class="auth-card">
        <div class="form-section">
          <div class="avatar-icon">
             <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
          </div>
          <form (submit)="register()">
            <input type="email" placeholder="CORREO ELECTRÓNICO" required>
            <input type="password" placeholder="CONTRASEÑA" required>
            <input type="password" placeholder="CONFIRMAR CONTRASEÑA" required>
            <button type="submit" class="btn-primary">REGISTRARSE</button>
            <a routerLink="/login" class="btn-secondary">YA TENGO UNA CUENTA</a>
          </form>
        </div>
        <div class="info-section">
          <h3>¡Bienvenido!</h3>
          <p>Únete a nuestra comunidad para empezar a monitorear tus piscinas de la manera más fácil y eficiente.</p>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./register.css']
})
export class RegisterComponent {
  constructor(private router: Router) {}

  register() {
    // Aquí iría la lógica para crear un nuevo usuario
    this.router.navigate(['/app/dashboard']); // Navega al dashboard después del registro
  }
}
