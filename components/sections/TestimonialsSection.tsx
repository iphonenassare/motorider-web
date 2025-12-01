'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { testimonials } from '@/data/testimonials';
import { Star, Quote } from 'lucide-react';

export default function TestimonialsSection() {
  return (
    <section id="opiniones" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Opiniones de Clientes</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mejor carta de presentación.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <Quote className="h-8 w-8 text-primary/20" />
                    <div className="flex space-x-1">
                      {Array.from({ length: testimonial.puntuacion }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 text-accent fill-accent" />
                      ))}
                    </div>
                  </div>

                  <p className="text-foreground/80 mb-4 italic">
                    "{testimonial.comentario}"
                  </p>

                  <div className="border-t pt-4">
                    <p className="font-semibold">{testimonial.nombre}</p>
                    <p className="text-sm text-foreground/60">{testimonial.ubicacion}</p>
                    <p className="text-xs text-primary mt-2">{testimonial.servicio}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 text-center bg-primary text-primary-foreground rounded-xl p-8"
        >
          <div className="flex items-center justify-center space-x-2 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-6 w-6 text-accent fill-accent" />
            ))}
          </div>
          <p className="text-2xl font-bold mb-2">4.9 de 5 estrellas</p>
          <p className="text-primary-foreground/90">Basado en más de 300 opiniones verificadas</p>
        </motion.div>
      </div>
    </section>
  );
}
