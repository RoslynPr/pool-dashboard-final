import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar" [class.open]="isOpen">
      <div class="sidebar-content">
        <div class="sidebar-header">
            <div class="logo">LOGO</div>
        </div>
        <nav class="navigation">
          <!-- RUTA CORREGIDA -->
          <a routerLink="/app/pools" routerLinkActive="active" class="nav-link" (click)="onClose()">
            <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 9c.5-2.5 4.5-2.5 5 0"/><path d="M12 15v3"/><path d="M10.2 13.2a4.2 4.2 0 1 0 3.6 0"/><path d="M5.1 11.2A9 9 0 0 0 12 21a9 9 0 0 0 6.9-9.8"/><path d="M12 3a9 9 0 0 0-6.9 9.8"/></svg>
            <span>Piscinas</span>
          </a>
          <!-- RUTA CORREGIDA -->
          <a routerLink="/app/profile" routerLinkActive="active" class="nav-link" (click)="onClose()">
            <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span>Perfil</span>
          </a>
        </nav>
      </div>
      <a href="#" class="nav-link logout">
        <svg xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        <span>Cerrar sesión</span>
      </a>
    </aside>
  `,
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();
  onClose() { this.closeSidebar.emit(); }
}