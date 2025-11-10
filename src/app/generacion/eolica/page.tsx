import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Wind,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Mountain,
  Cog,
  Gauge,
  Home,
  Factory,
  Anchor
} from 'lucide-react';

export default function EolicaPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600">
        <div className="absolute inset-0 bg-black/20" />
        {/* Animated wind effect */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-20 bg-white/30 origin-left animate-pulse"
              style={{
                left: `${15 + i * 10}%`,
                top: `${20 + (i % 3) * 20}%`,
                transform: `rotate(${i * 15}deg)`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: `${1.5 + Math.random()}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Wind className="h-20 w-20 text-cyan-300 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Energía
            <span className="block text-cyan-200">Eólica</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La fuerza del viento se transforma en energía eléctrica mediante turbinas eólicas.
            Descubre cómo el movimiento del aire alimenta nuestro mundo moderno.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Cómo Funciona la Energía Eólica?"
        subtitle="La conversión de la energía cinética del viento en electricidad"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Principio Aerodinámico
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Las turbinas eólicas capturan la energía cinética del viento mediante palas aerodinámicas.
              El viento hace girar las palas conectadas a un rotor, que a su vez mueve un generador
              que produce electricidad. La velocidad del viento determina la cantidad de energía generada.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Wind className="h-6 w-6 text-cyan-500" />
                <span className="text-gray-700 dark:text-gray-300">Energía cinética del viento</span>
              </div>
              <div className="flex items-center space-x-3">
                <Cog className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Palas aerodinámicas</span>
              </div>
              <div className="flex items-center space-x-3">
                <Gauge className="h-6 w-6 text-indigo-500" />
                <span className="text-gray-700 dark:text-gray-300">Rotación del rotor</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Generación de electricidad</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-cyan-900/20 dark:to-blue-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Wind className="h-16 w-16 text-cyan-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Componentes de una Turbina Eólica</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Palas</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Capturan la energía del viento y la convierten en rotación</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Nácela</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Orientan las palas hacia la dirección del viento</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Generador</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Convierte la energía mecánica en electricidad</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Torre</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Eleva las palas a alturas con vientos más constantes</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Types Section */}
      <Section
        title="Tipos de Turbinas Eólicas"
        subtitle="Diferentes diseños y escalas para diversos entornos y aplicaciones"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Eje Horizontal (HAWT)"
            description="Las más comunes, con palas que giran alrededor de un eje horizontal. Usadas en parques eólicos terrestres y marinos."
            icon={<Wind className="h-8 w-8" />}
            href="#horizontal"
            color="bg-cyan-500"
            stats="98% del mercado"
          />
          <InteractiveCard
            title="Eje Vertical (VAWT)"
            description="Palas que giran alrededor de un eje vertical. Más eficientes en áreas urbanas con vientos variables."
            icon={<Mountain className="h-8 w-8" />}
            href="#vertical"
            color="bg-blue-500"
            stats="2% del mercado"
          />
          <InteractiveCard
            title="Offshore"
            description="Instaladas en el mar donde los vientos son más fuertes y constantes. Generan más energía pero son más costosas."
            icon={<Anchor className="h-8 w-8" />}
            href="#offshore"
            color="bg-indigo-500"
            stats="Marinas"
          />
        </div>
      </Section>

      {/* Applications Section */}
      <Section
        title="Aplicaciones de la Energía Eólica"
        subtitle="Desde granjas eólicas hasta pequeños aerogeneradores domésticos"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Factory className="h-8 w-8 text-cyan-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Granjas Eólicas</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Parques con múltiples turbinas conectadas a la red</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Home className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Doméstica</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Pequeños aerogeneradores para autoconsumo</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Anchor className="h-8 w-8 text-indigo-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Offshore</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Instalaciones marinas con mayor potencial</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mountain className="h-8 w-8 text-teal-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Híbrida</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Combinada con solar u otras fuentes</p>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Crecimiento de la Energía Eólica"
        subtitle="La eólica es una de las fuentes renovables de más rápido crecimiento"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-cyan-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">2,100</div>
            <div className="text-blue-100 font-semibold">TWh Generados</div>
            <div className="text-blue-200 text-sm">en 2023</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">12%</div>
            <div className="text-blue-100 font-semibold">Crecimiento Anual</div>
            <div className="text-blue-200 text-sm">últimos 5 años</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Globe className="h-12 w-12 text-indigo-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">90+</div>
            <div className="text-blue-100 font-semibold">Países</div>
            <div className="text-blue-200 text-sm">con energía eólica</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Zap className="h-12 w-12 text-teal-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">950</div>
            <div className="text-blue-100 font-semibold">GW Capacidad</div>
            <div className="text-blue-200 text-sm">instalada global</div>
          </div>
        </div>
      </Section>

      {/* Advantages Section */}
      <Section
        title="Ventajas de la Energía Eólica"
        subtitle="Por qué la eólica es una tecnología madura y confiable para la transición energética"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Beneficios Ambientales</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Cero emisiones durante operación</li>
              <li>• Energía renovable e infinita</li>
              <li>• Menor huella de carbono que los fósiles</li>
              <li>• Compatible con agricultura</li>
            </ul>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Beneficios Técnicos</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• Tecnología madura y confiable</li>
              <li>• Costos en disminución constante</li>
              <li>• Escalabilidad desde kW hasta GW</li>
              <li>• Complementa otras renovables</li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}