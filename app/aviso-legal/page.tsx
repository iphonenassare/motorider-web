import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function AvisoLegalPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/" className="inline-flex items-center space-x-2 text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </Link>

        <h1 className="text-4xl font-bold mb-8">Aviso Legal</h1>

        <div className="prose prose-slate max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Datos Identificativos</h2>
            <p>
              En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de
              la Sociedad de la Información y Comercio Electrónico, el Titular expone sus datos
              identificativos:
            </p>
            <ul className="list-none space-y-2 mt-4">
              <li><strong>Titular:</strong> MOTO RIDER VILANOVA S.L.</li>
              <li><strong>NIF:</strong> B-12345678</li>
              <li><strong>Domicilio:</strong> Plaça Agermanament, 1, local B, 08800 Vilanova i la Geltrú, Barcelona</li>
              <li><strong>Teléfono:</strong> 930 05 93 71</li>
              <li><strong>Email:</strong> motoridervilanova@gmail.com</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Objeto</h2>
            <p>
              El presente aviso legal regula el uso del sitio web www.motoridervilanova.com, del que es
              titular MOTO RIDER VILANOVA S.L. La navegación por el sitio web atribuye la condición de
              usuario del mismo e implica la aceptación plena y sin reservas de todas y cada una
              de las disposiciones incluidas en este Aviso Legal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Uso del Sitio Web</h2>
            <p>
              El usuario se compromete a hacer un uso adecuado de los contenidos y servicios
              ofrecidos en el sitio web y a no emplearlos para:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Realizar actividades ilícitas, ilegales o contrarias a la buena fe y al orden público</li>
              <li>Difundir contenidos o propaganda de carácter racista, xenófobo, pornográfico, de apología del terrorismo o que atenten contra los derechos humanos</li>
              <li>Provocar daños en los sistemas físicos y lógicos del sitio web, de sus proveedores o de terceras personas</li>
              <li>Introducir o difundir virus informáticos o cualesquiera otros sistemas físicos o lógicos que sean susceptibles de provocar los daños anteriormente mencionados</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Propiedad Intelectual</h2>
            <p>
              Todos los contenidos del sitio web, incluyendo, sin carácter limitativo, textos,
              fotografías, gráficos, imágenes, iconos, tecnología, software, así como su diseño
              gráfico y códigos fuente, constituyen una obra cuya propiedad pertenece a MOTO RIDER VILANOVA S.L.,
              sin que puedan entenderse cedidos al usuario ninguno de los derechos de explotación
              sobre los mismos más allá de lo estrictamente necesario para el correcto uso del
              sitio web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Exclusión de Garantías y Responsabilidad</h2>
            <p>
              MOTO RIDER VILANOVA S.L. no se hace responsable, en ningún caso, de los daños y perjuicios
              de cualquier naturaleza que pudieran ocasionar, a título enunciativo: errores u
              omisiones en los contenidos, falta de disponibilidad del portal o la transmisión
              de virus o programas maliciosos o lesivos en los contenidos, a pesar de haber
              adoptado todas las medidas tecnológicas necesarias para evitarlo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Legislación Aplicable</h2>
            <p>
              Las presentes condiciones se rigen por la legislación española. Para la resolución
              de cualquier controversia las partes se someterán a los Juzgados y Tribunales del
              domicilio del usuario.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
