import { Component, signal } from '@angular/core';
import { CvComponent } from '../components/cv.component/cv.component';
import { Mazo } from '../components/mazo/mazo';

@Component({
  imports: [CvComponent, Mazo],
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
