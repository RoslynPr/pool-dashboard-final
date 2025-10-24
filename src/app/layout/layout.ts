import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../sidebar/sidebar'; // CORREGIDO

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  template: `
    <div class="layout-container">
      <app-sidebar [isOpen]="sidebarOpen()" (closeSidebar)="closeSidebar()"></app-sidebar>
      <main class="content-area">
        <button (click)="toggleSidebar()" class="menu-toggle" aria-label="Toggle menu">
          @if (!sidebarOpen()) {
            <!-- Hamburger Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          } @else {
            <!-- Close (X) Icon -->
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          }
        </button>
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrls: ['./layout.css'] // CORREGIDO
})
export class LayoutComponent {
  sidebarOpen = signal(false);

  toggleSidebar() { this.sidebarOpen.set(!this.sidebarOpen()); }
  closeSidebar() { this.sidebarOpen.set(false); }
}
