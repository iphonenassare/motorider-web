'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { UsedBike } from '@/data/usedBikes';
import { ArrowLeft, Calendar, Gauge, MapPin, Phone, Mail } from 'lucide-react';

interface BikeDetailProps {
  bike: UsedBike;
}

export default function BikeDetail({ bike }: BikeDetailProps) {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12">
        <Link href="/" className="inline-flex items-center space-x-2 text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" />
          <span>Volver a motos de ocasión</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative rounded-xl overflow-hidden shadow-lg">
              <img
                src={bike.imagen}
                alt={`${bike.marca} ${bike.modelo}`}
                className="w-full h-auto"
              />
              {bike.featured && (
                <Badge className="absolute top-4 right-4 bg-accent text-accent-foreground">
                  Destacada
                </Badge>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-4">
              <Badge variant="outline" className="mb-2">{bike.estado}</Badge>
              <h1 className="text-4xl font-bold mb-2">{bike.marca} {bike.modelo}</h1>
              <p className="text-3xl font-bold text-primary mb-6">
                {bike.precio.toLocaleString('es-ES')}€
              </p>
            </div>

            <Card className="mb-6">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-lg mb-4">Especificaciones</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-foreground/60">Año</p>
                      <p className="font-semibold">{bike.año}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Gauge className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-foreground/60">Kilometraje</p>
                      <p className="font-semibold">{bike.km.toLocaleString('es-ES')} km</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Gauge className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-foreground/60">Motor</p>
                      <p className="font-semibold">{bike.motor}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm text-foreground/60">Estado</p>
                      <p className="font-semibold">{bike.estado}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {bike.descripcion && (
              <Card className="mb-6">
                <CardContent className="pt-6">
                  <h3 className="font-semibold text-lg mb-3">Descripción</h3>
                  <p className="text-foreground/80">{bike.descripcion}</p>
                </CardContent>
              </Card>
            )}

            <Card className="bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <h3 className="font-semibold text-lg mb-4">Información de Contacto</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <Phone className="h-5 w-5" />
                    <a href="tel:930059371" className="hover:underline">930 05 93 71</a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5" />
                    <a href="mailto:motoridervilanova@gmail.com" className="hover:underline">motoridervilanova@gmail.com</a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5" />
                    <span>Plaça Agermanament, 1, local B, Vilanova i la Geltrú</span>
                  </div>
                </div>
                <Button
                  className="w-full mt-6 bg-primary-foreground text-primary hover:bg-primary-foreground/90"
                  asChild
                >
                  <Link href="/#contacto">Solicitar información</Link>
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold mb-6">Más información</h2>
          <Card>
            <CardContent className="pt-6">
              <div className="prose max-w-none">
                <h3 className="font-semibold mb-3">Garantía y revisión</h3>
                <p className="text-foreground/80 mb-4">
                  Todas nuestras motos de ocasión pasan por una revisión exhaustiva de más de 50 puntos
                  antes de la venta. Incluimos garantía y posibilidad de financiación.
                </p>
                <h3 className="font-semibold mb-3">¿Quieres ver la moto?</h3>
                <p className="text-foreground/80">
                  Puedes visitarnos en nuestro local en Vilanova i la Geltrú para ver la moto en persona
                  y realizar una prueba. Te recomendamos que llames antes para asegurar disponibilidad.
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
