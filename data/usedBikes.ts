export interface UsedBike {
  id: string;
  marca: string;
  modelo: string;
  año: number;
  km: number;
  motor: string;
  precio: number;
  estado: 'Excelente' | 'Muy bueno' | 'Bueno';
  imagen: string;
  featured: boolean;
  descripcion?: string;
}

export const usedBikes: UsedBike[] = [
  {
    id: '1',
    marca: 'Yamaha',
    modelo: 'MT-07',
    año: 2021,
    km: 8500,
    motor: '689cc',
    precio: 6900,
    estado: 'Excelente',
    imagen: 'https://images.pexels.com/photos/2116721/pexels-photo-2116721.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
    descripcion: 'Moto en perfecto estado, revisiones al día, un solo propietario.'
  },
  {
    id: '2',
    marca: 'Yamaha',
    modelo: 'XSR 900',
    año: 2020,
    km: 12000,
    motor: '847cc',
    precio: 8500,
    estado: 'Muy bueno',
    imagen: 'https://images.pexels.com/photos/3608056/pexels-photo-3608056.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
    descripcion: 'Retro moderna con carácter deportivo, mantenimiento completo.'
  },
  {
    id: '3',
    marca: 'Zontes',
    modelo: '310 R',
    año: 2022,
    km: 3500,
    motor: '312cc',
    precio: 4200,
    estado: 'Excelente',
    imagen: 'https://images.pexels.com/photos/2112648/pexels-photo-2112648.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
    descripcion: 'Deportiva moderna, perfecta para ciudad y carretera.'
  },
  {
    id: '4',
    marca: 'Yamaha',
    modelo: 'TMAX 560',
    año: 2021,
    km: 9800,
    motor: '560cc',
    precio: 9200,
    estado: 'Excelente',
    imagen: 'https://images.pexels.com/photos/163210/motorcycles-race-helmets-pilots-163210.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    descripcion: 'El scooter deportivo por excelencia, equipamiento completo.'
  },
  {
    id: '5',
    marca: 'Honda',
    modelo: 'CB 650 R',
    año: 2019,
    km: 18500,
    motor: '649cc',
    precio: 6200,
    estado: 'Muy bueno',
    imagen: 'https://images.pexels.com/photos/1006293/pexels-photo-1006293.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    descripcion: 'Naked deportiva versátil, mantenimiento completo y verificado.'
  },
  {
    id: '6',
    marca: 'Yamaha',
    modelo: 'Tracer 9',
    año: 2022,
    km: 6200,
    motor: '890cc',
    precio: 10500,
    estado: 'Excelente',
    imagen: 'https://images.pexels.com/photos/1715191/pexels-photo-1715191.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: true,
    descripcion: 'Sport-touring perfecta para viajes largos, como nueva.'
  },
  {
    id: '7',
    marca: 'Kawasaki',
    modelo: 'Z 900',
    año: 2020,
    km: 14500,
    motor: '948cc',
    precio: 7800,
    estado: 'Bueno',
    imagen: 'https://images.pexels.com/photos/2519370/pexels-photo-2519370.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    descripcion: 'Naked agresiva con gran potencia, precio ajustado.'
  },
  {
    id: '8',
    marca: 'Yamaha',
    modelo: 'YZF-R3',
    año: 2021,
    km: 5200,
    motor: '321cc',
    precio: 4500,
    estado: 'Excelente',
    imagen: 'https://images.pexels.com/photos/2609955/pexels-photo-2609955.jpeg?auto=compress&cs=tinysrgb&w=800',
    featured: false,
    descripcion: 'Deportiva ideal para empezar, mantenimiento al día.'
  }
];
