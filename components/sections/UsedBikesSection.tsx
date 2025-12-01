'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { usedBikes } from '@/data/usedBikes';
import { Search, Gauge } from 'lucide-react';
import Link from 'next/link';

export default function UsedBikesSection() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [selectedDisplacement, setSelectedDisplacement] = useState<string>('all');

  const brands = ['all', ...Array.from(new Set(usedBikes.map(bike => bike.marca)))];
  const displacements = ['all', '0-400cc', '400-800cc', '800cc+'];

  const filteredBikes = usedBikes.filter(bike => {
    const matchesSearch = bike.modelo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bike.marca.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesBrand = selectedBrand === 'all' || bike.marca === selectedBrand;

    let matchesDisplacement = true;
    if (selectedDisplacement !== 'all') {
      const cc = parseInt(bike.motor);
      if (selectedDisplacement === '0-400cc') matchesDisplacement = cc <= 400;
      else if (selectedDisplacement === '400-800cc') matchesDisplacement = cc > 400 && cc <= 800;
      else if (selectedDisplacement === '800cc+') matchesDisplacement = cc > 800;
    }

    return matchesSearch && matchesBrand && matchesDisplacement;
  });

  return (
    <section id="ocasion" className="py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Motos de Ocasión</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Selección de motos de segunda mano revisadas y garantizadas.
            Todas nuestras motos pasan por un control de calidad exhaustivo.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8"
        >
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-foreground/40" />
              <Input
                placeholder="Buscar por marca o modelo..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {brands.map(brand => (
                <Button
                  key={brand}
                  variant={selectedBrand === brand ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedBrand(brand)}
                  className="capitalize"
                >
                  {brand === 'all' ? 'Todas las marcas' : brand}
                </Button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2">
              {displacements.map(disp => (
                <Button
                  key={disp}
                  variant={selectedDisplacement === disp ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedDisplacement(disp)}
                >
                  {disp === 'all' ? 'Todas' : disp}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        {filteredBikes.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-lg text-foreground/60">No se encontraron motos con estos criterios.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBikes.map((bike, index) => (
              <motion.div
                key={bike.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full flex flex-col overflow-hidden group hover:shadow-lg transition-shadow">
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={bike.imagen}
                      alt={`${bike.marca} ${bike.modelo}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {bike.featured && (
                      <Badge className="absolute top-3 right-3 bg-accent text-accent-foreground">
                        Destacada
                      </Badge>
                    )}
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl">{bike.marca} {bike.modelo}</CardTitle>
                        <CardDescription>{bike.año} • {bike.km.toLocaleString('es-ES')} km</CardDescription>
                      </div>
                      <Badge variant="outline">{bike.estado}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="flex items-center space-x-2 text-sm text-foreground/70 mb-3">
                      <Gauge className="h-4 w-4" />
                      <span>{bike.motor}</span>
                    </div>
                    {bike.descripcion && (
                      <p className="text-sm text-foreground/70">{bike.descripcion}</p>
                    )}
                  </CardContent>
                  <CardFooter className="flex items-center justify-between border-t pt-4">
                    <div>
                      <p className="text-2xl font-bold text-primary">{bike.precio.toLocaleString('es-ES')}€</p>
                    </div>
                    <Link href={`/motos/${bike.id}`}>
                      <Button variant="outline">Ver detalles</Button>
                    </Link>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
