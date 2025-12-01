import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CookiesPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/" className="inline-flex items-center space-x-2 text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </Link>

        <h1 className="text-4xl font-bold mb-8">Política de Cookies</h1>

        <div className="prose prose-slate max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. ¿Qué son las cookies?</h2>
            <p>
              Las cookies son pequeños archivos de texto que se almacenan en su dispositivo cuando
              visita un sitio web. Se utilizan ampliamente para hacer que los sitios web funcionen
              de manera más eficiente y proporcionar información a los propietarios del sitio.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Cookies que Utilizamos</h2>
            <h3 className="text-xl font-semibold mb-3 mt-4">Cookies Técnicas (Necesarias)</h3>
            <p>
              Estas cookies son esenciales para el funcionamiento del sitio web y no se pueden
              desactivar. Se utilizan para recordar sus preferencias de tema (modo oscuro/claro)
              y otras configuraciones de navegación.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-4">Cookies de Preferencias</h3>
            <p>
              Estas cookies permiten que el sitio web recuerde información que cambia la forma
              en que se comporta o se ve el sitio, como su idioma preferido o la región en la
              que se encuentra.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Gestión de Cookies</h2>
            <p>
              Puede controlar y/o eliminar las cookies según desee. Puede eliminar todas las cookies
              que ya están en su ordenador y puede configurar la mayoría de los navegadores para
              evitar que se coloquen.
            </p>
            <p className="mt-4">
              Sin embargo, si hace esto, es posible que tenga que ajustar manualmente algunas
              preferencias cada vez que visite el sitio y que algunos servicios y funcionalidades
              no funcionen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Cookies de Terceros</h2>
            <p>
              Nuestro sitio web puede utilizar servicios de terceros como Google Maps para
              proporcionar funcionalidades adicionales. Estos servicios pueden establecer sus
              propias cookies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Más Información</h2>
            <p>
              Si tiene alguna pregunta sobre nuestra política de cookies, puede contactarnos en:
            </p>
            <p className="mt-2">
              Email: motoridervilanova@gmail.com<br />
              Teléfono: 930 05 93 71
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
