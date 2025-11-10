import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Atom,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Shield,
  Radiation,
  Thermometer,
  Gauge,
  AlertTriangle
} from 'lucide-react';

export default function NuclearPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-700 to-blue-800">
        <div className="absolute inset-0 bg-black/40" />
        {/* Animated atom effect */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute border border-purple-300/30 rounded-full animate-spin"
              style={{
                width: `${100 + i * 50}px`,
                height: `${100 + i * 50}px`,
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                animationDuration: `${3 + i * 0.5}s`,
                animationDelay: `${i * 0.2}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Atom className="h-20 w-20 text-purple-300 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Energía
            <span className="block text-indigo-200">Nuclear</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La fisión nuclear libera una enorme cantidad de energía de manera controlada.
            Descubre esta tecnología avanzada que proporciona electricidad limpia y confiable.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Cómo Funciona la Energía Nuclear?"
        subtitle="La fisión controlada del uranio para generar calor y electricidad"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Reacción en Cadena Controlada
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              La energía nuclear aprovecha la fisión del uranio-235. Cuando un neutrón choca con
              un átomo de uranio, este se divide liberando energía, neutrones y más átomos
              radiactivos. Esta reacción en cadena se controla para mantener un flujo constante de energía.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Atom className="h-6 w-6 text-indigo-500" />
                <span className="text-gray-700 dark:text-gray-300">Fisión nuclear del uranio</span>
              </div>
              <div className="flex items-center space-x-3">
                <Thermometer className="h-6 w-6 text-red-500" />
                <span className="text-gray-700 dark:text-gray-300">Liberación de energía térmica</span>
              </div>
              <div className="flex items-center space-x-3">
                <Gauge className="h-6 w-6 text-orange-500" />
                <span className="text-gray-700 dark:text-gray-300">Producción de vapor</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Generación de electricidad</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Radiation className="h-16 w-16 text-indigo-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Componentes de un Reactor Nuclear</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Núcleo del Reactor</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Contiene el combustible nuclear y moderador</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Barras de Control</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Regulan la reacción absorbiendo neutrones</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Refrigerante</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Extrae calor del núcleo (agua, gas, metal líquido)</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Contención</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Estructura de seguridad que contiene la radiación</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Types Section */}
      <Section
        title="Tipos de Reactores Nucleares"
        subtitle="Diferentes diseños y tecnologías para la fisión nuclear controlada"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Agua Ligera"
            description="Los más comunes. Usan agua ordinaria como moderador y refrigerante. Incluyen PWR, BWR y CANDU."
            icon={<Gauge className="h-8 w-8" />}
            href="#agua-ligera"
            color="bg-blue-500"
            stats="85% de reactores"
          />
          <InteractiveCard
            title="Agua Pesada"
            description="Usan deuterio como moderador. Permiten usar uranio natural sin enriquecimiento."
            icon={<Thermometer className="h-8 w-8" />}
            href="#agua-pesada"
            color="bg-cyan-500"
            stats="CANDU/PHWR"
          />
          <InteractiveCard
            title="Generación IV"
            description="Nuevos diseños más seguros y eficientes. Incluyen reactores modulares pequeños y de alta temperatura."
            icon={<Atom className="h-8 w-8" />}
            href="#generacion-iv"
            color="bg-purple-500"
            stats="En desarrollo"
          />
        </div>
      </Section>

      {/* Safety Section */}
      <Section
        title="Seguridad y Regulación"
        subtitle="Múltiples capas de seguridad protegen contra accidentes nucleares"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Barreras de Seguridad</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Diseño intrínsecamente seguro</li>
              <li>• Sistemas de refrigeración redundantes</li>
              <li>• Contención física múltiple</li>
              <li>• Sistemas de apagado automático</li>
              <li>• Monitoreo continuo 24/7</li>
            </ul>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Regulación Internacional</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• OIEA (Organismo Internacional de Energía Atómica)</li>
              <li>• Estándares de seguridad globales</li>
              <li>• Inspecciones internacionales</li>
              <li>• Cooperación técnica entre países</li>
              <li>• Protocolos de emergencia</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="La Energía Nuclear en Números"
        subtitle="Una fuente confiable y de baja emisión de carbono"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-indigo-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">2,700</div>
            <div className="text-blue-100 font-semibold">TWh Generados</div>
            <div className="text-blue-200 text-sm">en 2023</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Globe className="h-12 w-12 text-purple-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">395</div>
            <div className="text-blue-100 font-semibold">GW Capacidad</div>
            <div className="text-blue-200 text-sm">instalada global</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Shield className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">440</div>
            <div className="text-blue-100 font-semibold">Reactores Operativos</div>
            <div className="text-blue-200 text-sm">en 32 países</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">2.5%</div>
            <div className="text-blue-100 font-semibold">Crecimiento Anual</div>
            <div className="text-blue-200 text-sm">capacidad instalada</div>
          </div>
        </div>
      </Section>

      {/* Waste Management Section */}
      <Section
        title="Gestión de Residuos y Desafíos"
        subtitle="La gestión responsable de los residuos radiactivos"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-yellow-800 dark:text-yellow-400 mb-4">Tipos de Residuos</h3>
            <ul className="space-y-2 text-yellow-700 dark:text-yellow-300">
              <li>• Residuos de baja actividad (90% del volumen)</li>
              <li>• Residuos de media actividad</li>
              <li>• Residuos de alta actividad (combustible gastado)</li>
              <li>• Vida media: de días a miles de años</li>
              <li>• Volumen pequeño comparado con otras fuentes</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Soluciones Técnicas</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Almacenamiento geológico profundo</li>
              <li>• Transmutación de elementos radiactivos</li>
              <li>• Reactores que consumen su propio combustible</li>
              <li>• Reciclaje de combustible gastado</li>
              <li>• Contenedores de alta seguridad</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Future Section */}
      <Section
        title="El Futuro de la Energía Nuclear"
        subtitle="Innovaciones que harán la nuclear más segura, eficiente y sostenible"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Atom className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Reactores Modulares Pequeños</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Unidades prefabricadas más seguras y flexibles</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Thermometer className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Alta Temperatura</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Mayor eficiencia y producción de hidrógeno</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Fusión Nuclear</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Energía ilimitada sin residuos radiactivos</p>
          </div>
        </div>
      </Section>
    </div>
  );
}