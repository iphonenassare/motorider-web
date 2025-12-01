'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { MapPin, Award, Calendar } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20">
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/web foto.webp)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/95 to-background/70" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Servicio oficial{' '}
              <span className="text-primary">Yamaha, Kawasaki, SYM, Honda, Suzuki, Macbor y Zontes</span> en Vilanova i la Geltrú
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-foreground/80 mb-8"
          >
            Taller especializado, motos nuevas y de ocasión, mantenimiento y
            reparaciones con garantía.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-lg"
              onClick={() => scrollToSection('#ocasion')}
            >
              Ver motos de ocasión
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg"
              onClick={() => scrollToSection('#contacto')}
            >
              Pedir cita
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4"
          >
            <div className="flex items-center space-x-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg border">
              <MapPin className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm text-foreground/60">Ubicación</p>
                <p className="font-semibold">Vilanova i la Geltrú</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg border">
              <Award className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm text-foreground/60">Servicio oficial</p>
                <p className="font-semibold text-xs">Multimarca</p>
              </div>
            </div>

            <div className="flex items-center space-x-3 bg-card/80 backdrop-blur-sm p-4 rounded-lg border">
              <Calendar className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <p className="text-sm text-foreground/60">Experiencia</p>
                <p className="font-semibold">+20 años</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
