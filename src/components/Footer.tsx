import Link from 'next/link';
import { Zap, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white" role="contentinfo">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Zap className="h-8 w-8 text-blue-400" aria-hidden="true" />
              <span className="text-xl font-bold">Sistema Eléctrico Interactivo</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Explora el fascinante mundo del sistema eléctrico moderno. Desde la generación hasta el consumo,
              descubre cómo funciona la energía que alimenta nuestro mundo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@sistemaelectrico.com"
                  className="hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded"
                >
                  info@sistemaelectrico.com
                </a>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                <a
                  href="tel:+525512345678"
                  className="hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded"
                >
                  +52 55 1234 5678
                </a>
              </div>
            </div>
          </div>

          <nav aria-labelledby="footer-sections">
            <h3 id="footer-sections" className="text-lg font-semibold mb-4">Secciones</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/generacion"
                  className="text-gray-400 hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded px-1 py-0.5"
                >
                  Generación
                </Link>
              </li>
              <li>
                <Link
                  href="/transmision"
                  className="text-gray-400 hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded px-1 py-0.5"
                >
                  Transmisión
                </Link>
              </li>
              <li>
                <Link
                  href="/almacenamiento"
                  className="text-gray-400 hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded px-1 py-0.5"
                >
                  Almacenamiento
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-labelledby="footer-resources">
            <h3 id="footer-resources" className="text-lg font-semibold mb-4">Recursos</h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded px-1 py-0.5"
                  aria-label="Acceder al glosario (próximamente)"
                >
                  Glosario
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded px-1 py-0.5"
                  aria-label="Acceder a la calculadora (próximamente)"
                >
                  Calculadora
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded px-1 py-0.5"
                  aria-label="Acceder al simulador (próximamente)"
                >
                  Simulador
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="text-gray-400 hover:text-white transition-colors focus-visible focus:ring-2 focus:ring-blue-400 rounded px-1 py-0.5"
                  aria-label="Acceder a las estadísticas (próximamente)"
                >
                  Estadísticas
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm text-center md:text-left">
            © 2024 Sistema Eléctrico Interactivo. Todos los derechos reservados.
          </p>
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <MapPin className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            <address className="not-italic">
              Ciudad de México, México
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
}