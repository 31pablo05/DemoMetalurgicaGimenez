// Contenido de la web en un solo lugar.
// TODO: confirmar con el cliente todo lo marcado como "placeholder".

export const empresa = {
  nombre: 'Metalúrgica Giménez',
  eslogan: 'Soluciones Integrales en Metalúrgica Liviana y Pesada',
  descripcion:
    'Taller metalúrgico especializado en trabajos de alta exigencia para los sectores naval, industrial y contratista, además de proyectos de piping.',
  // placeholder: número real en formato internacional sin "+" ni espacios
  whatsapp: '5490000000000',
  email: 'contacto@metalurgicagimenez.com.ar', // placeholder
  telefono: '+54 9 000 000-0000', // placeholder
  ubicacion: 'Argentina', // placeholder: ciudad / provincia
  redes: {
    linkedin: '#',
    instagram: '#',
    maps: '#',
  },
  presentacionPdf: '/presentacion-metalurgica-gimenez.pdf', // todavía sin uso: subir el PDF a /public y volver a mostrar el botón
};

export const nav = [
  { label: 'Empresa', href: '#empresa' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Calificaciones', href: '#calificaciones' },
  { label: 'Obras', href: '#obras' },
  { label: 'Contacto', href: '#contacto' },
];

// placeholder: confirmar cifras reales
export const stats = [
  { valor: '4', label: 'Procesos de soldadura' },
  { valor: '100%', label: 'Procedimientos homologados' },
  { valor: '+XX', label: 'Obras realizadas' },
  { valor: '24/7', label: 'Paradas de planta' },
];

export const procesos = [
  { codigo: 'SMAW', nombre: 'Electrodo revestido', texto: 'Estructuras, montajes en campo y reparaciones de alta resistencia.' },
  { codigo: 'GMAW', nombre: 'MIG / MAG', texto: 'Alta productividad para fabricación en taller y series.' },
  { codigo: 'FCAW', nombre: 'Alambre tubular', texto: 'Gran penetración para espesores pesados y trabajo naval.' },
  { codigo: 'GTAW', nombre: 'TIG', texto: 'Pases de raíz y uniones críticas en piping de proceso.' },
];

export const garantias = [
  'Procedimientos WPS / PQR',
  'Soldadores calificados',
  'Trazabilidad por unión',
  'Seguridad e higiene',
];
