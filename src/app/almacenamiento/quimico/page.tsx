import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  FlaskConical,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Droplets,
  Fuel,
  Battery,
  Flame,
  Factory
} from 'lucide-react';

export default function QuimicoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <FlaskConical className="h-20 w-20 text-purple-300 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Almacenamiento
            <span className="block text-indigo-200">Químico</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            El almacenamiento químico convierte energía eléctrica en compuestos químicos
            estables como hidrógeno o combustibles sintéticos, permitiendo almacenamiento
            a largo plazo y transporte de energía.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Cómo Funciona el Almacenamiento Químico?"
        subtitle="La conversión de energía eléctrica en moléculas químicas para almacenamiento a largo plazo"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Power-to-X: Electricidad a Químicos
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Los sistemas Power-to-X utilizan electricidad renovable para producir combustibles
              químicos sintéticos. El proceso más común es la electrólisis del agua para
              producir hidrógeno, que puede almacenarse o convertirse en otros compuestos.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Energía eléctrica renovable</span>
              </div>
              <div className="flex items-center space-x-3">
                <Droplets className="h-6 w-6 text-cyan-500" />
                <span className="text-gray-700 dark:text-gray-300">Electrólisis del agua</span>
              </div>
              <div className="flex items-center space-x-3">
                <FlaskConical className="h-6 w-6 text-purple-500" />
                <span className="text-gray-700 dark:text-gray-300">Producción de hidrógeno/ combustibles</span>
              </div>
              <div className="flex items-center space-x-3">
                <Fuel className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">Almacenamiento y transporte</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <FlaskConical className="h-16 w-16 text-purple-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Tecnologías Power-to-X</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Power-to-Hydrogen</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Producción de hidrógeno verde mediante electrólisis</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Power-to-Methane</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Conversión de hidrógeno + CO2 en metano sintético</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Power-to-Liquid</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Producción de combustibles líquidos sintéticos</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Power-to-Ammonia</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Síntesis de amoníaco para almacenamiento y transporte</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Technologies Section */}
      <Section
        title="Tecnologías de Electrölisis y Síntesis"
        subtitle="Los procesos clave para convertir electricidad en compuestos químicos"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Electrólisis Alcalina"
            description="Tecnología madura y económica. Utiliza electrolito alcalino para separar agua en hidrógeno y oxígeno."
            icon={<Droplets className="h-8 w-8" />}
            href="#electrolisis-alcalina"
            color="bg-blue-500"
            stats="Tecnología establecida"
          />
          <InteractiveCard
            title="Electrólisis PEM"
            description="Membranas de intercambio protónico. Mayor eficiencia y densidad de corriente, pero más costosa."
            icon={<Zap className="h-8 w-8" />}
            href="#electrolisis-pem"
            color="bg-green-500"
            stats="Alta eficiencia"
          />
          <InteractiveCard
            title="Electrólisis SOEC"
            description="Células de óxido sólido. Operan a altas temperaturas, permitiendo integración con calor residual."
            icon={<Flame className="h-8 w-8" />}
            href="#electrolisis-soec"
            color="bg-red-500"
            stats="Próxima generación"
          />
        </div>
      </Section>

      {/* Applications Section */}
      <Section
        title="Aplicaciones Futuras"
        subtitle="Cómo el almacenamiento químico transformará diversos sectores"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Battery className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Almacenamiento Estacional</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Respaldo para períodos de baja generación renovable</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Transporte Internacional</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Exportación de energía entre continentes</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Fuel className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Combustibles Sostenibles</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Reemplazo de combustibles fósiles en aviación y marina</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Factory className="h-8 w-8 text-indigo-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Industria Química</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Producción sostenible de amoníaco y fertilizantes</p>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Estadísticas del Almacenamiento Químico"
        subtitle="Crecimiento impulsado por la necesidad de almacenamiento a largo plazo"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-purple-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">100</div>
            <div className="text-purple-700 font-semibold">MW de Electrölisis</div>
            <div className="text-purple-600 text-sm">capacidad instalada</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-indigo-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">30%</div>
            <div className="text-purple-700 font-semibold">Crecimiento Anual</div>
            <div className="text-purple-600 text-sm">en capacidad de electrólisis</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <FlaskConical className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">70-80%</div>
            <div className="text-purple-700 font-semibold">Eficiencia</div>
            <div className="text-purple-600 text-sm">de electrólisis moderna</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Fuel className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">10</div>
            <div className="text-purple-700 font-semibold">Millones de Toneladas</div>
            <div className="text-purple-600 text-sm">de hidrógeno verde proyectadas</div>
          </div>
        </div>
      </Section>

      {/* Advantages & Challenges Section */}
      <Section
        title="Ventajas y Desafíos"
        subtitle="El potencial transformador y los obstáculos técnicos del almacenamiento químico"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Ventajas</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Almacenamiento a largo plazo (meses/años)</li>
              <li>• Alta densidad energética</li>
              <li>• Transporte a largas distancias</li>
              <li>• Integración con infraestructura existente</li>
              <li>• Versatilidad de aplicaciones</li>
              <li>• Reducción de emisiones en múltiples sectores</li>
            </ul>
          </div>
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Desafíos</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Eficiencia energética total baja (40-50%)</li>
              <li>• Costos de inversión elevados</li>
              <li>• Dependencia de agua de alta pureza</li>
              <li>• Infraestructura de almacenamiento especializada</li>
              <li>• Pérdidas durante compresión/almacenamiento</li>
              <li>• Seguridad en manejo de hidrógeno</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Future Technologies Section */}
      <Section
        title="Tecnologías Emergentes"
        subtitle="Innovaciones que harán viable el almacenamiento químico a gran escala"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-blue-50 to-cyan-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Zap className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Electrólisis Avanzada</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Nuevos materiales catalizadores y diseños de celdas que aumentan
              la eficiencia y reducen costos. Objetivo: eficiencia superior al 80% a bajo costo.
            </p>
            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Desarrollo: 2025-2030
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-emerald-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Fuel className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Almacenamiento Sólido</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Hidrógeno absorbido en materiales sólidos (hidruros metálicos,
              MOFs). Mayor seguridad y densidad volumétrica que el gas comprimido.
            </p>
            <div className="text-sm font-semibold text-green-600 dark:text-green-400">
              Capacidad: 5-10% en peso
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-50 to-pink-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Globe className="h-12 w-12 text-purple-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Estrategias Integradas</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Combinación de electrólisis con captura de CO2 para producción
              de combustibles sintéticos. Utilización de calor residual para mejorar eficiencia.
            </p>
            <div className="text-sm font-semibold text-purple-600 dark:text-purple-400">
              Eficiencia total: 50-60%
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}