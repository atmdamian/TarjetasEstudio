import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('TarjetasEstudio');
  mostrarConfirmacion = false;

  solicitarDescarga(): void {
    this.mostrarConfirmacion = true;
  }

  confirmarDescarga(): void {
    const enlace = document.createElement('a');
    enlace.href = './assets/cv-damian.pdf';
    enlace.download = 'cv-damian.pdf';
    enlace.click();
    this.mostrarConfirmacion = false;
  }

  cancelarDescarga(): void {
    this.mostrarConfirmacion = false;
  }
}
