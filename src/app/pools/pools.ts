import { Component, signal } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Pool { id: number; name: string; lastCheck: Date; lastPh: number; }

@Component({
  selector: 'app-pools',
  standalone: true,
  imports: [CommonModule, DatePipe, RouterLink],
  template: `
    <div class="pools-container">
      <div class="pools-card">
        <header class="pools-header">
          <h1>Este es el listado de tus Piscinas</h1>
          <button (click)="addPool()" class="add-pool-btn">Agregar Piscina</button>
        </header>
        <div class="table-container">
          <table>
            <thead>
              <tr>
                <th>Nombre de la Piscina</th>
                <th>Fecha Última vez</th>
                <th>Último PH</th>
                <th>Más</th>
              </tr>
            </thead>
            <tbody>
              @for (pool of pools(); track pool.id) {
                <tr>
                  <td><span class="pool-icon">🌊</span>{{ pool.name }}</td>
                  <td><span class="pool-icon">📅</span>{{ pool.lastCheck | date:'dd/MM/yyyy' }}</td>
                  <td><span class="pool-icon">🧪</span>{{ pool.lastPh }} PH</td>
                  <td class="actions">
                    <a routerLink="/app/dashboard" class="action-btn view">👁️</a>
                    <button (click)="removePool(pool.id)" class="action-btn delete">❌</button>
                  </td>
                </tr>
              } @empty {
                <tr>
                  <td colspan="4" class="empty-state">No hay piscinas registradas. ¡Agrega una!</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./pools.css']
})
export class PoolsComponent {
  pools = signal<Pool[]>([
    { id: 1, name: 'piscina casa', lastCheck: new Date('2025-09-19T00:00:00'), lastPh: 7.3 }
  ]);
  addPool() {
    const newId = this.pools().length > 0 ? Math.max(...this.pools().map(p => p.id)) + 1 : 1;
    const newPool: Pool = {
      id: newId,
      name: `Nueva Piscina ${newId}`,
      lastCheck: new Date(),
      lastPh: parseFloat((Math.random() * (7.8 - 6.8) + 6.8).toFixed(1))
    };
    this.pools.update(currentPools => [...currentPools, newPool]);
  }
  removePool(poolId: number) { this.pools.update(currentPools => currentPools.filter(p => p.id !== poolId)); }
}