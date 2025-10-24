import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Solo necesitamos el RouterOutlet
  template: '<router-outlet></router-outlet>', // Muestra el componente de la ruta activa
})
export class AppComponent {}
