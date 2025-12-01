import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import ClientLayout from '@/components/ClientLayout';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'MOTO RIDER VILANOVA - Servicio Oficial Yamaha, Kawasaki, SYM, Honda, Suzuki, Macbor y Zontes',
  description: 'Taller especializado multimarca en Vilanova i la Geltrú. Servicio oficial Yamaha, Kawasaki, SYM, Honda, Suzuki, Macbor y Zontes. Motos nuevas y de ocasión, mantenimiento y reparaciones con garantía.',
  keywords: 'taller motos, Yamaha, Kawasaki, SYM, Honda, Suzuki, Macbor, Zontes, motos ocasión, Vilanova i la Geltrú, mantenimiento motos, reparación motos, MOTO RIDER VILANOVA',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={inter.className}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
