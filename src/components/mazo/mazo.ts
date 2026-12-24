import { Component } from '@angular/core';
import { Tarjeta } from '../iu/tarjetas.model';
import { TARJETAS_MOCK } from '../../app/data/tarjetas.mock';
import { Tarjetas } from '../tarjetas/tarjetas';

@Component({
  imports: [Tarjetas],
  selector: 'app-mazo',
  styleUrl: './mazo.css',
  templateUrl: './mazo.html',
})
export class Mazo {
private readonly MAX_VISIBLES = 5;

  tarjetas: Tarjeta[] = [...TARJETAS_MOCK];
  total = TARJETAS_MOCK.length;

  get visibles(): Tarjeta[] {
    return this.tarjetas.slice(0, this.MAX_VISIBLES);
  }

  get terminado(): boolean {
    return this.tarjetas.length === 0;
  }

  onDescartar(id: number): void {
    this.tarjetas = this.tarjetas.filter(t => t.id !== id);
  }

  reiniciar(): void {
    this.tarjetas = this.mezclarTarjetas([...TARJETAS_MOCK]);
  }

  private mezclarTarjetas(tarjetas: Tarjeta[]): Tarjeta[] {
    for (let i = tarjetas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tarjetas[i], tarjetas[j]] = [tarjetas[j], tarjetas[i]];
    }
    return tarjetas;
  }

}
