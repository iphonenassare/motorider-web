export interface Testimonial {
  id: string;
  nombre: string;
  ubicacion: string;
  comentario: string;
  puntuacion: number;
  fecha: string;
  servicio: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    nombre: 'Carlos Martínez',
    ubicacion: 'Vilanova i la Geltrú',
    comentario: 'Servicio excelente, muy profesionales y atentos. Compré mi Yamaha MT-07 aquí y el trato fue excepcional. Totalmente recomendable.',
    puntuacion: 5,
    fecha: '2024-10-15',
    servicio: 'Compra de moto'
  },
  {
    id: '2',
    nombre: 'Laura Sánchez',
    ubicacion: 'Sitges',
    comentario: 'Llevo mi moto al taller desde hace años. Siempre cumplen los plazos y el precio es justo. Mecánicos de confianza.',
    puntuacion: 5,
    fecha: '2024-09-28',
    servicio: 'Mantenimiento'
  },
  {
    id: '3',
    nombre: 'Javier Rodríguez',
    ubicacion: 'Cubelles',
    comentario: 'Compré una moto de ocasión y estaba en perfecto estado, tal como la describieron. Gran experiencia de compra.',
    puntuacion: 5,
    fecha: '2024-10-02',
    servicio: 'Compra de ocasión'
  },
  {
    id: '4',
    nombre: 'María González',
    ubicacion: 'Vilanova i la Geltrú',
    comentario: 'Excelente atención y asesoramiento. Me ayudaron a elegir la moto perfecta para mí. Muy satisfecha con mi Zontes.',
    puntuacion: 5,
    fecha: '2024-08-19',
    servicio: 'Compra de moto'
  },
  {
    id: '5',
    nombre: 'Antonio López',
    ubicacion: 'Calafell',
    comentario: 'Rápidos en la reparación y muy transparentes con el presupuesto. No dudaré en volver.',
    puntuacion: 4,
    fecha: '2024-09-12',
    servicio: 'Reparación'
  },
  {
    id: '6',
    nombre: 'Sandra Pérez',
    ubicacion: 'Sant Pere de Ribes',
    comentario: 'Taller de confianza, trabajo impecable. Mi moto salió como nueva después del mantenimiento completo.',
    puntuacion: 5,
    fecha: '2024-10-08',
    servicio: 'Mantenimiento'
  }
];
