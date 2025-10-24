import { Component, signal, computed } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';

interface PhRecord {
  date: Date;
  value: number;
  status: 'Ácido' | 'Neutro' | 'Alcalino';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, DatePipe],
  template: `
    <div class="dashboard-container">
      <div class="cards-grid">
        <div class="card card-ideal">
          <h2>MEDICION IDEAL</h2>
          <p class="measurement">7.2 - 7.6</p>
          <h3>TIPS</h3>
          <p class="tips-text">El rango ideal para el pH de una piscina es entre 7.2 y 7.6. Mantenerlo así previene la irritación de ojos y piel.</p>
        </div>
        <div class="card card-actual">
          <h2>ACTUAL MEDICION</h2>
          <p class="measurement">{{ currentPh().value.toFixed(2) }}</p>
          <div class="status-bar">
            <div class="status-indicator" [style.width.%]="statusBarWidth()" [style.background]="statusBarGradient()"></div>
          </div>
          <button (click)="addHistoryEntry()" class="action-button">AGREGAR</button>
        </div>
        <div class="card card-history">
          <h2>HISTORIAL DE PH</h2>
          @if (history().length > 0) {
            <div class="history-list">
              @for (record of history(); track record.date) {
                <div class="history-item">
                  <div class="history-info">
                    <span class="history-icon">🗓️</span>
                    <span>{{ record.date | date:'d MMMM y, h:mm a' }}</span>
                  </div>
                  <div class="history-info">
                    <span class="history-icon">💧</span>
                    <span>Valor: {{ record.value.toFixed(2) }} → 
                      <span [ngClass]="getPhStatusClass(record.status)">{{ record.status }}</span>
                    </span>
                  </div>
                </div>
              }
            </div>
          } @else {
            <p class="no-history">No hay registros.</p>
          }
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent {
  history = signal<PhRecord[]>([]);
  currentPh = signal<{ value: number; status: 'Ácido' | 'Neutro' | 'Alcalino' }>(this.generateRandomPh());

  // --- Computed properties for dynamic styles ---
  statusBarWidth = computed(() => {
    const ph = this.currentPh().value;
    // Normalizamos el valor a un rango de 0 a 100
    const percentage = ((ph - 6.0) / (9.0 - 6.0)) * 100;
    return Math.max(0, Math.min(100, percentage)); // Aseguramos que esté entre 0 y 100
  });

  statusBarGradient = computed(() => {
    const status = this.currentPh().status;
    if (status === 'Ácido') return 'linear-gradient(90deg, #f87171, #fde047)'; // Rojo a Amarillo
    if (status === 'Alcalino') return 'linear-gradient(90deg, #a3e635, #60a5fa)'; // Verde a Azul
    return 'linear-gradient(90deg, #fde047, #a3e635)'; // Amarillo a Verde (Neutro)
  });

  addHistoryEntry() {
    // 1. Agrega el valor actual al historial
    const recordToAdd: PhRecord = {
      date: new Date(),
      value: this.currentPh().value,
      status: this.currentPh().status,
    };
    this.history.update(currentHistory => [recordToAdd, ...currentHistory]);

    // 2. Genera una nueva medición para la siguiente vez
    this.currentPh.set(this.generateRandomPh());
  }

  getPhStatus(value: number): 'Ácido' | 'Neutro' | 'Alcalino' {
    if (value < 7.2) return 'Ácido';
    if (value > 7.6) return 'Alcalino';
    return 'Neutro';
  }

  getPhStatusClass(status: 'Ácido' | 'Neutro' | 'Alcalino') {
    return {
      'status-acid': status === 'Ácido',
      'status-neutral': status === 'Neutro',
      'status-alkaline': status === 'Alcalino',
    };
  }

  private generateRandomPh() {
    const value = parseFloat((Math.random() * (9.0 - 6.0) + 6.0).toFixed(2));
    return {
      value: value,
      status: this.getPhStatus(value),
    };
  }
}
