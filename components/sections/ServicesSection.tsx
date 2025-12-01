'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { services } from '@/data/services';
import { CheckCircle2 } from 'lucide-react';

export default function ServicesSection() {
  return (
    <section id="taller" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Taller y Servicios</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Servicios completos de mantenimiento, reparación y diagnóstico con
            tecnología de última generación y mecánicos especializados.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="bg-primary/10 text-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="h-6 w-6" />
                    </div>
                    <CardTitle>{service.titulo}</CardTitle>
                    <CardDescription>{service.descripcion}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.detalles.map((detalle, idx) => (
                        <li key={idx} className="flex items-start space-x-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                          <span>{detalle}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-6">¿Por qué elegirnos?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h4 className="font-semibold text-lg mb-2">Experiencia y profesionalidad</h4>
              <p className="text-primary-foreground/90">
                Más de 20 años ofreciendo servicios de calidad con mecánicos certificados.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2">Garantía oficial</h4>
              <p className="text-primary-foreground/90">
                Servicio oficial Yamaha con recambios originales y garantía del fabricante.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-lg mb-2">Tecnología avanzada</h4>
              <p className="text-primary-foreground/90">
                Equipos de diagnóstico de última generación para precisión y eficiencia.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
