import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/" className="inline-flex items-center space-x-2 text-primary hover:underline mb-8">
          <ArrowLeft className="h-4 w-4" />
          <span>Volver al inicio</span>
        </Link>

        <h1 className="text-4xl font-bold mb-8">Política de Privacidad</h1>

        <div className="prose prose-slate max-w-none space-y-6">
          <section>
            <h2 className="text-2xl font-semibold mb-4">1. Información General</h2>
            <p>
              En MOTO RIDER VILANOVA, nos comprometemos a proteger la privacidad de nuestros usuarios y clientes.
              Esta política de privacidad describe cómo recopilamos, utilizamos y protegemos su información
              personal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">2. Datos que Recopilamos</h2>
            <p>Recopilamos la siguiente información:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Nombre y apellidos</li>
              <li>Dirección de correo electrónico</li>
              <li>Número de teléfono</li>
              <li>Información sobre consultas y servicios solicitados</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">3. Uso de la Información</h2>
            <p>Utilizamos su información para:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Responder a sus consultas y solicitudes</li>
              <li>Proporcionar los servicios solicitados</li>
              <li>Enviar información sobre nuestros productos y servicios</li>
              <li>Mejorar nuestros servicios y experiencia del cliente</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">4. Protección de Datos</h2>
            <p>
              Implementamos medidas de seguridad técnicas y organizativas apropiadas para proteger
              sus datos personales contra el acceso no autorizado, la alteración, divulgación o
              destrucción.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">5. Sus Derechos</h2>
            <p>Usted tiene derecho a:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Acceder a sus datos personales</li>
              <li>Rectificar datos inexactos</li>
              <li>Solicitar la supresión de sus datos</li>
              <li>Oponerse al tratamiento de sus datos</li>
              <li>Solicitar la limitación del tratamiento</li>
              <li>Portabilidad de los datos</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">6. Contacto</h2>
            <p>
              Para ejercer sus derechos o para cualquier consulta relacionada con la protección de datos,
              puede contactarnos en:
            </p>
            <p className="mt-2">
              Email: motoridervilanova@gmail.com<br />
              Teléfono: 930 05 93 71<br />
              Dirección: Plaça Agermanament, 1, local B, 08800 Vilanova i la Geltrú
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
