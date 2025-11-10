import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Cable,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Shield,
  Gauge,
  MapPin,
  Waves,
  Power
} from 'lucide-react';

export default function AltaTensionPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-orange-600 via-red-600 to-yellow-600">
        <div className="absolute inset-0 bg-black/30" />
        {/* Animated high voltage lines */}
        <div className="absolute inset-0">
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full h-0.5 bg-yellow-300/60"
              style={{
                top: `${20 + i * 8}%`,
                left: '0',
                transform: `rotate(${i * 3}deg)`,
                animation: `pulse 3s infinite ${i * 0.3}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Cable className="h-20 w-20 text-yellow-300" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Redes de
            <span className="block text-orange-300">Alta Tensión</span>
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Líneas de transmisión que operan a 115 kV y superiores, transportando grandes cantidades
            de energía con mínimas pérdidas a través de largas distancias.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Qué son las Redes de Alta Tensión?"
        subtitle="La infraestructura crítica que transporta energía a voltajes ultra altos"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Principio de Alto Voltaje
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Las redes de alta tensión utilizan voltajes extremadamente altos (115 kV y superiores)
              para minimizar las pérdidas por resistencia durante la transmisión. La electricidad viaja
              a través de líneas aéreas o cables subterráneos desde las plantas generadoras hasta
              las subestaciones de distribución.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-orange-500" />
                <span className="text-gray-700 dark:text-gray-300">Voltajes de 115 kV a 1,200 kV</span>
              </div>
              <div className="flex items-center space-x-3">
                <Cable className="h-6 w-6 text-red-500" />
                <span className="text-gray-700 dark:text-gray-300">Líneas aéreas y subterráneas</span>
              </div>
              <div className="flex items-center space-x-3">
                <Power className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Torres de alta tensión</span>
              </div>
              <div className="flex items-center space-x-3">
                <Gauge className="h-6 w-6 text-purple-500" />
                <span className="text-gray-700 dark:text-gray-300">Mínimas pérdidas por distancia</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Cable className="h-16 w-16 text-orange-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Componentes del Sistema</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Conductores</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Aluminio con núcleo de acero para alta capacidad</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Torres de Transmisión</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Estructuras metálicas que soportan los conductores</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Aislamiento</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Cerámica o polímero para prevenir descargas</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Sistemas de Protección</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Pararrayos y desconectadores automáticos</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Technologies Section */}
      <Section
        title="Tecnologías HVAC vs HVDC"
        subtitle="Dos enfoques para la transmisión de alta tensión"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Corriente Alterna (HVAC)</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• Tecnología madura y ampliamente usada</li>
              <li>• Fácil transformación de voltaje</li>
              <li>• Sincronización automática de frecuencia</li>
              <li>• Menos costosa para distancias cortas</li>
              <li>• Mayor capacidad de sobrecarga temporal</li>
              <li>• Voltajes típicos: 115 kV - 765 kV</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Corriente Continua (HVDC)</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Menores pérdidas en largas distancias</li>
              <li>• Mejor control del flujo de potencia</li>
              <li>• Interconexión de redes asíncronas</li>
              <li>• Ideal para transmisión submarina</li>
              <li>• Menor huella electromagnética</li>
              <li>• Voltajes típicos: ±320 kV - ±800 kV</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Projects Section */}
      <Section
        title="Ejemplos de Proyectos Reales"
        subtitle="Grandes infraestructuras de transmisión alrededor del mundo"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Línea de Transmisión Jinping-Sunan (China)"
            description="La línea de transmisión HVDC más larga del mundo: 2,090 km, ±800 kV, capacidad de 7,200 MW."
            icon={<Cable className="h-8 w-8" />}
            href="#jinping-sunan"
            color="bg-red-600"
            stats="2,090 km"
          />
          <InteractiveCard
            title="Interconexión Quebec-New England (EE.UU.-Canadá)"
            description="Sistema HVDC de ±450 kV que conecta redes de 60 Hz y 50 Hz, capacidad de 2,000 MW."
            icon={<Globe className="h-8 w-8" />}
            href="#quebec-new-england"
            color="bg-blue-600"
            stats="2,000 MW"
          />
          <InteractiveCard
            title="Línea de Transmisión Ultrahigh Voltage (China)"
            description="Líneas HVAC de 1,100 kV que transmiten 5,000 MW a 1,000 km de distancia."
            icon={<Zap className="h-8 w-8" />}
            href="#uhv-china"
            color="bg-orange-600"
            stats="1,100 kV"
          />
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Estadísticas de Alta Tensión"
        subtitle="Datos específicos sobre las redes de transmisión de alta tensión"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Cable className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">75</div>
            <div className="text-blue-100 font-semibold">Millones de km</div>
            <div className="text-blue-200 text-sm">de líneas {'>'}115 kV</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Gauge className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">1,200</div>
            <div className="text-blue-100 font-semibold">kV Máximo</div>
            <div className="text-blue-200 text-sm">voltaje de transmisión</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Power className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">20</div>
            <div className="text-blue-100 font-semibold">Millones de Torres</div>
            <div className="text-blue-200 text-sm">en todo el mundo</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">3-5%</div>
            <div className="text-blue-100 font-semibold">Pérdidas Típicas</div>
            <div className="text-blue-200 text-sm">en líneas de alta tensión</div>
          </div>
        </div>
      </Section>

      {/* Advantages Section */}
      <Section
        title="Ventajas y Desafíos"
        subtitle="Los beneficios y obstáculos de las redes de alta tensión"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Ventajas Principales</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Eficiencia en transmisión a largas distancias</li>
              <li>• Menores pérdidas por resistencia</li>
              <li>• Capacidad para transportar grandes cantidades de energía</li>
              <li>• Interconexión de regiones geográficas amplias</li>
              <li>• Mejor aprovechamiento de recursos renovables remotos</li>
            </ul>
          </div>
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Desafíos Técnicos</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Costos iniciales muy elevados</li>
              <li>• Impacto visual y ambiental significativo</li>
              <li>• Complejidad en el mantenimiento</li>
              <li>• Riesgos de fallos catastróficos</li>
              <li>• Interferencia electromagnética</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Future Section */}
      <Section
        title="El Futuro de la Alta Tensión"
        subtitle="Innovaciones que transformarán las redes de transmisión"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Cable className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Superconductores</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Transmisión sin pérdidas a temperatura ambiente</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Redes Inteligentes</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Monitoreo en tiempo real con sensores IoT</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Transmisión Submarina</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Conexión de continentes con HVDC</p>
          </div>
        </div>
      </Section>
    </div>
  );
}