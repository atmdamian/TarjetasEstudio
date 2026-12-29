import { Component } from '@angular/core';
import { Tarjeta } from '../iu/tarjetas.model';
import { TARJETAS_MOCK } from '../../app/data/tarjetas.mock';
import { Tarjetas } from '../tarjetas/tarjetas';
import { CvData } from '../iu/cv.model';

@Component({
  imports: [Tarjetas],
  selector: 'app-mazo',
  styleUrl: './mazo.css',
  templateUrl: './mazo.html',
})
export class Mazo {
  private readonly MAX_VISIBLES = 5;
  mostrarConfirmacion = false;
  aprendizajeSeleccionado: string | null = null;

  cv: CvData = {
    nombre: 'DAMIAN ATANACIO\nMENDIOLA',
    rol: 'DESARROLLADOR JAVA BACK-END',
    fotoUrl: './assets/foto-damian.png',
    telefono: '729 869 9595',
    email: 'damian.atanacio.m@outlook.com',
    ubicacion: 'Jiquipilco, Estado de México, México',
    perfil: 'Ingeniero en Sistemas Computacionales con cinco años de experiencia profesional en los sectores financiero y de consultoría. Especializado en el desarrollo de soluciones backend con Java, Spring y SQL, así como en la implementación de servicios REST, procesos batch y pruebas unitarias.',
    formacion: [{ institucion: 'JOCOTITLAN TECNOLÓGICO DE ESTUDIOS SUPERIORES', titulo: 'ING EN SISTEMAS COMPUTACIONALES' }],
    habilidades: [
      { nombre: 'RESOLUCIÓN DE CONFLICTOS' },
      { nombre: 'TOMA DE DECISIONES' },
      { nombre: 'RESILIENCIA' },
      { nombre: 'LIDERAZGO' },
      { nombre: 'TRABAJO EN EQUIPO' }
    ],
    idiomas: [
      { nombre: 'Apache Kafka', nivel: 40 },
      { nombre: 'Angular 21', nivel: 50 },
      { nombre: 'Java 21', nivel: 70 }
    ],
    herramientas: ['Java SE 8', 'Spring boot 4, Spring', 'JPA, Hibernate', 'Angular', 'Oracle', 'JUnit, Mockito', 'Maven', 'Git, Jenkins, SonarQube'],
    experiencias: [
      {
        empresa: 'AXITY SAPI DE CV',
        puesto: 'DESARROLLADOR BACKEND JAVA, APX',
        periodo: '24-SEPTIEMBRE 2025 - 25-SEPTIEMBRE 2026',
        proyecto: 'Proyecto: BBVA Fideicomisos',
        descripcion: 'Participé en el desarrollo de un componente LRBA Batch para consultar información relacionada con la empresa y sus fideicomisos.',
        bullets: ['Configuración y preparación de ambientes de trabajo.', 'Desarrollo de consultas a bases de datos mediante JDBC.', 'Desarrollo e integración de componente con LRBA.', 'Gestión de procesos y tareas mediante Control-M.', 'Gestión de actividades relacionadas con BTS.', 'Análisis de información y procesos mediante DataX.', 'Desarrollo de un conector entre DataX y BTS.']
      },
      {
        empresa: 'INETUM HOLDING MEXICO S.A DE C.V',
        puesto: 'DESARROLLADOR BACKEND JAVA, APX',
        periodo: '05-ABRIL 2024 - 21-AGOSTO 2025',
        proyecto: 'Proyecto: BBVA – Credit Scoring y Microcréditos',
        bullets: ['Desarrollo, mantenimiento y soporte de componentes bajo la arquitectura APX.', 'Implementación y mantenimiento de componentes Online y proceso Batch.', 'Desarrollo de funcionalidades utilizando Java y JDBC Batch.', 'Consulta, manipulación y gestión de información mediante Oracle.', 'Gestión de dependencias y construcción de proyectos con Maven.', 'Configuración, instalación y despliegue de componentes utilizando APX CLI y la consulta de operaciones APX.']
      }
    ]
  };

  tarjetas: Tarjeta[] = [...TARJETAS_MOCK];
  total = TARJETAS_MOCK.length;

  get visibles(): Tarjeta[] {
    return this.tarjetas.slice(0, this.MAX_VISIBLES);
  }

  get terminado(): boolean {
    return this.tarjetas.length === 0;
  }

  lineasNombre(): string[] {
    return this.cv.nombre.split('\n');
  }

  seleccionarAprendizaje(nombre: string): void {
    this.aprendizajeSeleccionado = this.aprendizajeSeleccionado === nombre ? null : nombre;
  }

  onDescartar(id: number): void {
    this.tarjetas = this.tarjetas.filter(t => t.id !== id);
  }

  reiniciar(): void {
    this.tarjetas = this.mezclarTarjetas([...TARJETAS_MOCK]);
  }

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

  private mezclarTarjetas(tarjetas: Tarjeta[]): Tarjeta[] {
    for (let i = tarjetas.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tarjetas[i], tarjetas[j]] = [tarjetas[j], tarjetas[i]];
    }
    return tarjetas;
  }

}
