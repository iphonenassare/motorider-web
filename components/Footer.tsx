'use client';

import Link from 'next/link';
import { Bike, MapPin, Phone, Mail, Clock, Facebook, Instagram, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/moto rider.jpeg"
                alt="Moto Rider Vilanova"
                className="h-12 w-12 rounded-lg object-cover"
              />
              <span className="text-xl font-bold">MOTO RIDER VILANOVA</span>
            </div>
            <p className="text-sm text-secondary-foreground/80 mb-4">
              Servicio oficial Yamaha, Kawasaki, SYM, Honda, Suzuki, Macbor y Zontes.
              Tu taller de confianza desde hace más de 20 años.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground p-2 rounded-full transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground p-2 rounded-full transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-secondary-foreground/10 hover:bg-primary hover:text-primary-foreground p-2 rounded-full transition-colors"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contacto</h3>
            <div className="space-y-3 text-sm text-secondary-foreground/80">
              <div className="flex items-start space-x-2">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span>Plaça Agermanament, 1, local B<br />08800 Vilanova i la Geltrú</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <span>930 05 93 71</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <span>motoridervilanova@gmail.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <Clock className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p>Lunes a Viernes: 9:00 - 13:00, 16:00 - 20:00</p>
                  <p>Sábados: 9:00 - 13:00</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Servicios</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li><Link href="#taller" className="hover:text-accent transition-colors">Mantenimiento</Link></li>
              <li><Link href="#taller" className="hover:text-accent transition-colors">Reparaciones</Link></li>
              <li><Link href="#taller" className="hover:text-accent transition-colors">Diagnóstico electrónico</Link></li>
              <li><Link href="#taller" className="hover:text-accent transition-colors">ITV y Pre-ITV</Link></li>
              <li><Link href="#ocasion" className="hover:text-accent transition-colors">Motos de ocasión</Link></li>
              <li><Link href="#marcas" className="hover:text-accent transition-colors">Venta de motos nuevas</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-secondary-foreground/80">
              <li><Link href="/privacidad" className="hover:text-accent transition-colors">Política de privacidad</Link></li>
              <li><Link href="/cookies" className="hover:text-accent transition-colors">Política de cookies</Link></li>
              <li><Link href="/aviso-legal" className="hover:text-accent transition-colors">Aviso legal</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-secondary-foreground/20 pt-8 text-center text-sm text-secondary-foreground/60">
          <p>&copy; {currentYear} MOTO RIDER VILANOVA. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
