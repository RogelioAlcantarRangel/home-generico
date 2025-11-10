import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Battery,
  Droplets,
  Thermometer,
  FlaskConical,
  BarChart3,
  Globe,
  TrendingUp,
  Zap,
  Lightbulb,
  Cpu
} from 'lucide-react';

export default function AlmacenamientoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section for Almacenamiento */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Almacenamiento de
            <span className="block text-purple-300">Energía</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Descubre las tecnologías que permiten almacenar energía para su uso cuando más se necesita.
            Desde baterías hasta sistemas avanzados, explora el futuro del almacenamiento energético.
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <Section
        title="Métodos de Almacenamiento de Energía"
        subtitle="Conoce las principales tecnologías para almacenar energía eléctrica, cada una con sus características, ventajas y aplicaciones específicas"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <InteractiveCard
            title="Baterías"
            description="Sistemas electroquímicos que almacenan energía en forma química para convertirla en eléctrica cuando se necesita."
            icon={<Battery className="h-8 w-8" />}
            href="/almacenamiento/baterias"
            color="bg-green-500"
            stats="Dominante en renovables"
          />
          <InteractiveCard
            title="Hidráulico"
            description="Almacena energía elevando agua a una altura superior y liberándola para generar electricidad mediante turbinas."
            icon={<Droplets className="h-8 w-8" />}
            href="/almacenamiento/hidraulico"
            color="bg-blue-500"
            stats="Mayor capacidad global"
          />
          <InteractiveCard
            title="Térmico"
            description="Almacena energía en forma de calor para posteriormente convertirla en electricidad o usarla directamente."
            icon={<Thermometer className="h-8 w-8" />}
            href="/almacenamiento/termico"
            color="bg-red-500"
            stats="Compatible con CSP"
          />
          <InteractiveCard
            title="Químico"
            description="Convierte energía eléctrica en combustibles químicos como hidrógeno para almacenamiento a largo plazo."
            icon={<FlaskConical className="h-8 w-8" />}
            href="/almacenamiento/quimico"
            color="bg-purple-500"
            stats="Alto potencial futuro"
          />
        </div>
      </Section>

      {/* Importance Section */}
      <Section
        title="Importancia en la Transición Energética"
        subtitle="El almacenamiento de energía es fundamental para integrar fuentes renovables variables y garantizar un suministro eléctrico confiable"
        background="gray"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Desafíos de las Energías Renovables
            </h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Intermitencia</h4>
                  <p className="text-gray-600 dark:text-gray-300">El sol y el viento no están disponibles 24/7, creando desequilibrios entre oferta y demanda.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Estabilidad de Red</h4>
                  <p className="text-gray-600 dark:text-gray-300">Las fluctuaciones rápidas requieren sistemas de respaldo para mantener la frecuencia y voltaje estables.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">Demanda Pico</h4>
                  <p className="text-gray-600 dark:text-gray-300">Los picos de consumo requieren capacidad adicional que el almacenamiento puede proporcionar eficientemente.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-6">
              <Zap className="h-16 w-16 text-purple-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Beneficios del Almacenamiento</h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-600 dark:text-gray-300">Mayor penetración de renovables</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-600 dark:text-gray-300">Reducción de costos operativos</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span className="text-gray-600 dark:text-gray-300">Mejor confiabilidad del suministro</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-600 dark:text-gray-300">Apoyo a la estabilidad de la red</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <span className="text-gray-600 dark:text-gray-300">Valorización de activos existentes</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Estadísticas Globales del Almacenamiento"
        subtitle="Datos sobre el crecimiento y capacidad del almacenamiento de energía en el mundo"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-purple-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">200</div>
            <div className="text-blue-100 font-semibold">GW de Capacidad</div>
            <div className="text-blue-200 text-sm">instalada globalmente</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Globe className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">50+</div>
            <div className="text-blue-100 font-semibold">Países</div>
            <div className="text-blue-200 text-sm">con proyectos activos</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">25%</div>
            <div className="text-blue-100 font-semibold">Crecimiento Anual</div>
            <div className="text-blue-200 text-sm">en capacidad instalada</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Battery className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">90%</div>
            <div className="text-blue-100 font-semibold">Baterías Líthium</div>
            <div className="text-blue-200 text-sm">del mercado actual</div>
          </div>
        </div>
      </Section>

      {/* Emerging Technologies Section */}
      <Section
        title="Tecnologías Emergentes"
        subtitle="Innovaciones que están transformando el panorama del almacenamiento de energía"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Lightbulb className="h-12 w-12 text-yellow-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Baterías de Estado Sólido</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Tecnología de próxima generación con mayor densidad energética, mayor seguridad y menores costos.
            </p>
            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Disponible comercialmente: 2025-2030
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Cpu className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Almacenamiento por Compresión de Aire</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Sistema que comprime aire para almacenar energía a gran escala con alta eficiencia y bajo costo.
            </p>
            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Capacidad: Hasta 1 GW
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <FlaskConical className="h-12 w-12 text-purple-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Hidrógeno Verde</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Producción de hidrógeno mediante electrólisis con energías renovables para almacenamiento a largo plazo.
            </p>
            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Eficiencia: 70-80%
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}