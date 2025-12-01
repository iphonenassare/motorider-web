'use client';

import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Heart, Wrench } from 'lucide-react';

export default function AboutSection() {
  const team = [
    {
      nombre: 'Jose Fernandez',
      puesto: 'Gestor y Tramitador',
      descripcion: 'Gestión integral del taller y tramitación de toda la documentación necesaria.',
    },
    {
      nombre: 'Enrique Hombrebueno',
      puesto: 'Atención al Cliente',
      descripcion: 'Responsable de atención personalizada y asesoramiento comercial a nuestros clientes.',
    },
    {
      nombre: 'Alberto Salido',
      puesto: 'Mecánico Oficial de Primera',
      descripcion: 'Mecánico oficial certificado con amplia experiencia en todas las marcas.',
    },
  ];

  return (
    <section id="nosotros" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Sobre Nosotros</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Pasión por las motos desde 2003. Tu taller de confianza en Vilanova i la Geltrú.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4">Nuestra Historia</h3>
            <div className="space-y-4 text-foreground/80">
              <p>
                Fundado en 2003, MOTO RIDER VILANOVA nació de la pasión por las motocicletas y el
                compromiso de ofrecer un servicio de calidad en Vilanova i la Geltrú y su comarca.
              </p>
              <p>
                A lo largo de más de 20 años, hemos crecido desde un pequeño taller familiar
                hasta convertirnos en servicio oficial multimarca autorizado para Yamaha, Kawasaki,
                SYM, Honda, Suzuki, Macbor y Zontes, manteniendo siempre nuestros valores fundamentales:
                profesionalidad, honestidad y pasión por lo que hacemos.
              </p>
              <p>
                Hoy contamos con instalaciones modernas, equipamiento de última generación y
                un equipo de profesionales altamente cualificados que trabajan día a día para
                garantizar la satisfacción de nuestros clientes.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 text-primary p-3 rounded-lg flex-shrink-0">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Nuestra Filosofía</h4>
                <p className="text-foreground/70">
                  Tratamos cada moto como si fuera nuestra. Nos apasiona nuestro trabajo y eso
                  se refleja en cada reparación, cada venta y cada interacción con nuestros clientes.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 text-primary p-3 rounded-lg flex-shrink-0">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Compromiso con el Cliente</h4>
                <p className="text-foreground/70">
                  Tu satisfacción es nuestra prioridad. Ofrecemos transparencia en los presupuestos,
                  plazos realistas y un trato cercano y personalizado.
                </p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-primary/10 text-primary p-3 rounded-lg flex-shrink-0">
                <Wrench className="h-6 w-6" />
              </div>
              <div>
                <h4 className="font-semibold text-lg mb-2">Excelencia Técnica</h4>
                <p className="text-foreground/70">
                  Formación continua, equipamiento profesional y más de dos décadas de experiencia
                  nos convierten en referentes del sector en la zona.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold text-center mb-8">Nuestro Equipo</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <motion.div
                key={member.nombre}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="bg-primary/10 text-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="h-8 w-8" />
                    </div>
                    <h4 className="font-semibold text-lg text-center mb-1">{member.nombre}</h4>
                    <p className="text-sm text-primary text-center mb-3">{member.puesto}</p>
                    <p className="text-sm text-foreground/70 text-center">{member.descripcion}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
