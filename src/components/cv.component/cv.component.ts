import { Component } from '@angular/core';
import { CvData } from '../iu/cv.model';

@Component({
  imports: [],
  selector: 'app-cv',
  styleUrl: './cv.component.css',
  templateUrl: './cv.component.html',
})
export class CvComponent {
  aprendizajeSeleccionado: string | null = null;

  cv: CvData = {
    nombre: 'DAMIAN ATANACIO\nMENDIOLA',
    rol: 'DESARROLLADOR JAVA BACK-END',
    fotoUrl: './assets/foto-damian.png',
    telefono: '729 869 9595',
    email: 'damian.atanacio.m@outlook.com',
    ubicacion: 'Jiquipilco, Estado de México, México',
    perfil:
      'Ingeniero en Sistemas Computacionales con cinco años de experiencia profesional en los sectores financiero y de consultoría. Especializado en el desarrollo de soluciones backend con Java, Spring y SQL, así como en la implementación de servicios REST, procesos batch y pruebas unitarias. Enfocado en el análisis de requerimientos de negocio, la optimización de procesos y el desarrollo de soluciones escalables que siguen buenas prácticas de programación.',
    formacion: [
      {
        institucion: 'JOCOTITLAN TECNOLÓGICO DE ESTUDIOS SUPERIORES',
        titulo: 'ING EN SISTEMAS COMPUTACIONALES'
      }
    ],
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
    herramientas: [
      'Java SE 8',
      'Spring boot 4, Spring, ',
      'JPA, Hibernate',
      'Angular',
      'Oracle',
      'JUnit, Mockito',
      'Maven',
      'Git, Jenkins, SonarQube'
    ],
    experiencias: [
      {
        empresa: 'AXITY SAPI DE CV',
        puesto: 'DESARROLLADOR BACKEND JAVA, APX',
        periodo: '24-SEPTIEMBRE 2025 - 25-SEPTIEMBRE 2026',
        proyecto: 'Proyecto: BBVA Fideicomisos',
        descripcion:
          'Participé en el desarrollo de un componente LRBA Batch para consultar información relacionada con la empresa y sus fideicomisos.',
        bullets: [
          'Configuración y preparación de ambientes de trabajo.',
          'Desarrollo de consultas a bases de datos mediante JDBC.',
          'Desarrollo e integración de componente con LRBA.',
          'Gestión de procesos y tareas mediante Control-M.',
          'Gestión de actividades relacionadas con BTS.',
          'Análisis de información y procesos mediante DataX.',
          'Desarrollo de un conector entre DataX y BTS.'
        ]
      },
      {
        empresa: 'INETUM HOLDING MEXICO S.A DE C.V',
        puesto: 'DESARROLLADOR BACKEND JAVA, APX',
        periodo: '05-ABRIL 2024 - 21-AGOSTO 2025',
        proyecto: 'Proyecto: BBVA – Credit Scoring y Microcréditos',
        bullets: [
          'Desarrollo, mantenimiento y soporte de componentes bajo la arquitectura APX.',
          'Implementación y mantenimiento de componentes Online y proceso Batch.',
          'Desarrollo de funcionalidades utilizando Java y JDBC Batch.',
          'Consulta, manipulación y gestión de información mediante Oracle.',
          'Gestión de dependencias y construcción de proyectos con Maven.',
          'Configuración, instalación y despliegue de componentes utilizando APX CLI y la consulta de operaciones APX.'
        ]
      }
    ]
  };

  lineasNombre(): string[] {
    return this.cv.nombre.split('\n');
  }

  seleccionarAprendizaje(nombre: string): void {
    this.aprendizajeSeleccionado =
      this.aprendizajeSeleccionado === nombre ? null : nombre;
  }
}
