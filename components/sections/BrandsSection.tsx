'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Bike, Star } from 'lucide-react';

export default function BrandsSection() {
  return (
    <section id="marcas" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Marcas Oficiales</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Concesionarios oficiales con garantía del fabricante y servicio técnico autorizado.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                  <Award className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl">Yamaha</CardTitle>
                <CardDescription>Servicio Oficial Autorizado</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/70 mb-4">
                  Como servicio oficial Yamaha, ofrecemos mantenimiento y reparación con
                  recambios originales, garantía del fabricante y mecánicos certificados.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Recambios originales Yamaha</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Mecánicos certificados por la marca</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Garantía oficial del fabricante</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Diagnóstico con equipamiento oficial</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="bg-primary/10 text-primary w-16 h-16 rounded-xl flex items-center justify-center mb-4">
                  <Bike className="h-8 w-8" />
                </div>
                <CardTitle className="text-2xl">Zontes</CardTitle>
                <CardDescription>Concesionario Oficial</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/70 mb-4">
                  Concesionario oficial Zontes con toda la gama de modelos disponibles,
                  financiación y servicio postventa especializado.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Toda la gama Zontes disponible</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Financiación a medida</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Servicio postventa especializado</span>
                  </li>
                  <li className="flex items-center space-x-2">
                    <Star className="h-4 w-4 text-accent fill-accent" />
                    <span>Pruebas sin compromiso</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center bg-primary text-primary-foreground p-8 rounded-xl"
        >
          <h3 className="text-2xl font-bold mb-4">Servicio Oficial Multimarca</h3>
          <p className="text-lg mb-6 text-primary-foreground/90">
            Somos servicio oficial autorizado para:
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-lg font-semibold">
            <span className="bg-primary-foreground/10 px-4 py-2 rounded-lg">Yamaha</span>
            <span className="bg-primary-foreground/10 px-4 py-2 rounded-lg">Kawasaki</span>
            <span className="bg-primary-foreground/10 px-4 py-2 rounded-lg">SYM</span>
            <span className="bg-primary-foreground/10 px-4 py-2 rounded-lg">Honda</span>
            <span className="bg-primary-foreground/10 px-4 py-2 rounded-lg">Suzuki</span>
            <span className="bg-primary-foreground/10 px-4 py-2 rounded-lg">Macbor</span>
            <span className="bg-primary-foreground/10 px-4 py-2 rounded-lg">Zontes</span>
          </div>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mt-6">
            Garantía oficial del fabricante, recambios originales y mecánicos certificados para todas estas marcas.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
