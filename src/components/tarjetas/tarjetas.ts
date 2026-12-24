import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Tarjeta } from '../iu/tarjetas.model';

@Component({
  imports: [],
  selector: 'app-tarjetas',
  styleUrl: './tarjetas.css',
  templateUrl: './tarjetas.html',
})
export class Tarjetas {

  @Input({ required: true }) tarjeta!: Tarjeta;
  @Input() offset = 0;
  @Input() esSuperior = false;
  @Output() descartar = new EventEmitter<number>();

  descartando = false;

  get tipoTarjeta(): string {
    if (this.tarjeta.id <= 29) return 'tipo-agua';
    if (this.tarjeta.id <= 38) return 'tipo-psiquico';
    if (this.tarjeta.id <= 45) return 'tipo-roca';
    if (this.tarjeta.id <= 60) return 'tipo-electrico';
    if (this.tarjeta.id <= 83) return 'tipo-bola';
    if (this.tarjeta.id <= 92) return 'tipo-hada';
    if (this.tarjeta.id <= 115) return 'tipo-planta';
    if (this.tarjeta.id <= 126) return 'tipo-fuego';
    return 'tipo-acero';
  }

  onClick(): void {
    if (!this.esSuperior || this.descartando) return;

    this.descartando = true;
    setTimeout(() => this.descartar.emit(this.tarjeta.id), 350);
  }
}
