import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Mazo } from '../components/mazo/mazo';

@Component({
  imports: [RouterOutlet, Mazo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('TarjetasEstudio');
}
