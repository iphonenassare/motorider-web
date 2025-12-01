import { Wrench, Gauge, Zap, Trophy, ClipboardCheck, Package } from 'lucide-react';

export interface Service {
  id: string;
  titulo: string;
  descripcion: string;
  icon: any;
  detalles: string[];
}

export const services: Service[] = [
  {
    id: '1',
    titulo: 'Mantenimiento',
    descripcion: 'Revisiones periódicas y cambios de aceite según especificaciones del fabricante.',
    icon: Wrench,
    detalles: [
      'Cambio de aceite y filtros',
      'Revisión de frenos',
      'Ajuste de cadena',
      'Revisión general'
    ]
  },
  {
    id: '2',
    titulo: 'Neumáticos',
    descripcion: 'Montaje, equilibrado y venta de las mejores marcas de neumáticos.',
    icon: Gauge,
    detalles: [
      'Montaje de neumáticos',
      'Equilibrado de ruedas',
      'Reparación de pinchazos',
      'Asesoramiento en compra'
    ]
  },
  {
    id: '3',
    titulo: 'Diagnóstico electrónico',
    descripcion: 'Detección y solución de problemas electrónicos con equipos profesionales.',
    icon: Zap,
    detalles: [
      'Lectura de códigos de error',
      'Actualización de ECU',
      'Diagnóstico avanzado',
      'Reparación electrónica'
    ]
  },
  {
    id: '4',
    titulo: 'Preparación',
    descripcion: 'Preparación y puesta a punto para circuito o competición.',
    icon: Trophy,
    detalles: [
      'Setup de suspensiones',
      'Optimización motor',
      'Preparación circuito',
      'Asesoramiento técnico'
    ]
  },
  {
    id: '5',
    titulo: 'ITV y Pre-ITV',
    descripcion: 'Revisión completa para pasar la ITV sin problemas.',
    icon: ClipboardCheck,
    detalles: [
      'Revisión pre-ITV completa',
      'Ajustes necesarios',
      'Documentación',
      'Garantía de paso'
    ]
  },
  {
    id: '6',
    titulo: 'Accesorios',
    descripcion: 'Venta e instalación de accesorios y recambios originales.',
    icon: Package,
    detalles: [
      'Accesorios originales',
      'Instalación profesional',
      'Recambios certificados',
      'Personalización'
    ]
  }
];
