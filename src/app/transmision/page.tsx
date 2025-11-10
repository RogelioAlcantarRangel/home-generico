import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Cable,
  Zap,
  Power,
  Grid3X3,
  BarChart3,
  Globe,
  TrendingUp,
  Shield,
  Gauge,
  MapPin
} from 'lucide-react';

export default function TransmisionPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section for Transmisión */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600">
        <div className="absolute inset-0 bg-black/30" />
        {/* Animated transmission lines */}
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-0.5 bg-cyan-300/40"
              style={{
                top: `${30 + i * 10}%`,
                left: '0',
                transform: `rotate(${i * 2}deg)`,
                animation: `pulse 2s infinite ${i * 0.2}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Transmisión de
            <span className="block text-cyan-300">Electricidad</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La red eléctrica que transporta la energía desde las plantas generadoras hasta los consumidores.
            Descubre la infraestructura crítica que mantiene el flujo de electricidad.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Qué es la Transmisión Eléctrica?"
        subtitle="El sistema que transporta la electricidad a largas distancias con eficiencia"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              De Alto Voltaje a Alto Volumen
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              La transmisión eléctrica utiliza voltajes extremadamente altos (hasta 765 kV) para minimizar
              las pérdidas por resistencia. La electricidad viaja a través de líneas aéreas o cables
              subterráneos desde las plantas generadoras hasta las subestaciones de distribución.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Voltajes ultra altos para eficiencia</span>
              </div>
              <div className="flex items-center space-x-3">
                <Cable className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Líneas de transmisión aéreas</span>
              </div>
              <div className="flex items-center space-x-3">
                <Power className="h-6 w-6 text-gray-500" />
                <span className="text-gray-700 dark:text-gray-300">Torres de alta tensión</span>
              </div>
              <div className="flex items-center space-x-3">
                <Grid3X3 className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">Red interconectada nacional</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Cable className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Componentes del Sistema</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Líneas de Transmisión</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Conducen la electricidad a largas distancias</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Torres y Postes</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Soportan los conductores a gran altura</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Subestaciones</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Transforman y controlan el flujo eléctrico</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Sistemas de Control</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Monitorean y regulan la red en tiempo real</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Components Section */}
      <Section
        title="Componentes Principales"
        subtitle="Los elementos esenciales que conforman la red de transmisión"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Redes de Alta Tensión"
            description="Líneas que operan a 115 kV o más, transportando grandes cantidades de energía con mínimas pérdidas."
            icon={<Cable className="h-8 w-8" />}
            href="/transmision/alta-tension"
            color="bg-orange-500"
            stats=">115 kV"
          />
          <InteractiveCard
            title="Subestaciones"
            description="Puntos de transformación donde se cambia el voltaje y se controla el flujo de electricidad."
            icon={<Power className="h-8 w-8" />}
            href="/transmision/subestaciones"
            color="bg-teal-500"
            stats="Centros de control"
          />
          <InteractiveCard
            title="Distribución"
            description="La red final que lleva la electricidad a hogares, empresas e industrias a voltajes más bajos."
            icon={<Grid3X3 className="h-8 w-8" />}
            href="/transmision/distribucion"
            color="bg-emerald-500"
            stats="Última milla"
          />
        </div>
      </Section>

      {/* Technology Section */}
      <Section
        title="Tecnologías de Transmisión"
        subtitle="Innovaciones que hacen la transmisión más eficiente y confiable"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Corriente Continua (HVDC)</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• Menores pérdidas en largas distancias</li>
              <li>• Mejor control del flujo de potencia</li>
              <li>• Interconexión de redes asíncronas</li>
              <li>• Ideal para transmisión submarina</li>
              <li>• Costos iniciales más altos pero beneficios a largo plazo</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Corriente Alterna (HVAC)</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Tecnología madura y probada</li>
              <li>• Fácil transformación de voltaje</li>
              <li>• Menos costosa para distancias cortas</li>
              <li>• Sincronización automática de frecuencia</li>
              <li>• Mayor capacidad de sobrecarga temporal</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Estadísticas Globales"
        subtitle="La magnitud de la infraestructura de transmisión eléctrica mundial"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Cable className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">75</div>
            <div className="text-blue-100 font-semibold">Millones de km</div>
            <div className="text-blue-200 text-sm">de líneas de transmisión</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Power className="h-12 w-12 text-cyan-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">20</div>
            <div className="text-blue-100 font-semibold">Millones de Torres</div>
            <div className="text-blue-200 text-sm">en todo el mundo</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Gauge className="h-12 w-12 text-teal-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">1,200</div>
            <div className="text-blue-100 font-semibold">kV Máximo (HVDC)</div>
            <div className="text-blue-200 text-sm">voltaje de transmisión</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">7,000</div>
            <div className="text-blue-100 font-semibold">GW</div>
            <div className="text-blue-200 text-sm">capacidad total de transmisión</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">6-8%</div>
            <div className="text-blue-100 font-semibold">Pérdidas Promedio</div>
            <div className="text-blue-200 text-sm">en la transmisión</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Shield className="h-12 w-12 text-purple-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">50,000+</div>
            <div className="text-blue-100 font-semibold">Subestaciones</div>
            <div className="text-blue-200 text-sm">en todo el mundo</div>
          </div>
        </div>
      </Section>

      {/* Challenges Section */}
      <Section
        title="Desafíos y Soluciones"
        subtitle="Los retos técnicos y ambientales de la transmisión eléctrica"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Desafíos Técnicos</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Pérdidas por resistencia (5-10%)</li>
              <li>• Congestión en horas pico</li>
              <li>• Fallos por tormentas y desastres</li>
              <li>• Envejecimiento de infraestructura</li>
              <li>• Integración de fuentes renovables variables</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Soluciones Innovadoras</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Superconductores para cero pérdidas</li>
              <li>• Redes inteligentes (Smart Grids)</li>
              <li>• Almacenamiento de energía distribuido</li>
              <li>• Microgrids para resiliencia</li>
              <li>• IA para predicción y optimización</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Future Section */}
      <Section
        title="El Futuro de la Transmisión"
        subtitle="Tecnologías emergentes que transformarán la red eléctrica"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Superconductores</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Transmisión sin pérdidas a temperatura ambiente</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Grid3X3 className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Redes Inteligentes</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Sistemas autoajustables con IA y IoT</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Microgrids</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Sistemas locales autónomos y resilientes</p>
          </div>
        </div>
      </Section>
    </div>
  );
}