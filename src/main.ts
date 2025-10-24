import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // <-- CORRECCIÓN: Importa AppComponent desde app.component

bootstrapApplication(AppComponent, appConfig) // <-- CORRECCIÓN: Usa AppComponent
  .catch((err) => console.error(err));