export interface Skill {
  nombre: string;
}

export interface Idioma {
  nombre: string;
  nivel: number; // 0-100
}

export interface Proyecto {
  titulo: string;
  descripcion?: string;
  bullets: string[];
}

export interface Experiencia {
  empresa: string;
  puesto: string;
  periodo: string;
  proyecto?: string;
  bullets?: string[];
  descripcion?: string;
}

export interface CvData {
  nombre: string;
  rol: string;
  fotoUrl: string;
  telefono: string;
  email: string;
  ubicacion: string;
  perfil: string;
  formacion: { institucion: string; titulo: string }[];
  habilidades: Skill[];
  idiomas: Idioma[];
  herramientas: string[];
  experiencias: Experiencia[];
}