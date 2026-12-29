import { Component } from '@angular/core';
import { Mazo } from '../../components/mazo/mazo';

@Component({
  selector: 'app-study-page',
  imports: [Mazo],
  template: `
    <section class="study-page">
      <h1>¡Listo para tu próxima entrevista!</h1>
      <p>Repasa preguntas y respuestas frecuentes.</p>
      <app-mazo></app-mazo>
    </section>
  `,
  styles: `
    .study-page {
      max-width: 1000px;
      margin: 2rem auto;
      padding: 1rem 2rem;
      text-align: center;
    }
  `,
})
export class StudyPage {}
