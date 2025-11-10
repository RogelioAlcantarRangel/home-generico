import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Flame,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Factory,
  Cog,
  Gauge,
  Fuel,
  Thermometer
} from 'lucide-react';

export default function TermicaPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-500 via-orange-600 to-yellow-600">
        <div className="absolute inset-0 bg-black/30" />
        {/* Animated flame effect */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-8 bg-orange-300/40 rounded-full origin-bottom animate-pulse"
              style={{
                left: `${10 + i * 6}%`,
                bottom: '15%',
                animationDelay: `${i * 0.1}s`,
                animationDuration: `${1 + Math.random()}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Flame className="h-20 w-20 text-orange-300 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Energía
            <span className="block text-red-200">Térmica</span>
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La quema controlada de combustibles fósiles genera calor que se convierte en electricidad.
            Explora esta tecnología tradicional pero esencial en el mix energético global.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Cómo Funciona la Energía Térmica?"
        subtitle="La conversión de energía química en térmica y luego en eléctrica"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Ciclo Termodinámico
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Las plantas térmicas convierten la energía química almacenada en combustibles fósiles
              en energía térmica mediante combustión. Este calor se usa para generar vapor que
              mueve turbinas conectadas a generadores eléctricos.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Fuel className="h-6 w-6 text-red-500" />
                <span className="text-gray-700 dark:text-gray-300">Combustión de combustible fósil</span>
              </div>
              <div className="flex items-center space-x-3">
                <Thermometer className="h-6 w-6 text-orange-500" />
                <span className="text-gray-700 dark:text-gray-300">Generación de calor</span>
              </div>
              <div className="flex items-center space-x-3">
                <Cog className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Producción de vapor</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Generación de electricidad</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Factory className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Componentes de una Planta Térmica</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Caldera</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Quema combustible para generar vapor de agua</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Turbina</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Convierte energía térmica en energía mecánica</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Generador</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Transforma energía mecánica en electricidad</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Sistema de Refrigeración</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Enfría el vapor condensándolo de nuevo</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Types Section */}
      <Section
        title="Tipos de Plantas Térmicas"
        subtitle="Diferentes tecnologías basadas en el tipo de combustible y ciclo termodinámico"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Carbón"
            description="Plantas que queman carbón mineral. Han sido tradicionales pero están en declive por emisiones."
            icon={<Flame className="h-8 w-8" />}
            href="#carbon"
            color="bg-gray-600"
            stats="35% térmica global"
          />
          <InteractiveCard
            title="Gas Natural"
            description="Más eficientes y limpias que el carbón. Usan turbinas de gas o ciclo combinado."
            icon={<Gauge className="h-8 w-8" />}
            href="#gas"
            color="bg-blue-500"
            stats="45% térmica global"
          />
          <InteractiveCard
            title="Fuel Oil"
            description="Usadas principalmente como respaldo. Menos eficientes pero flexibles para picos de demanda."
            icon={<Fuel className="h-8 w-8" />}
            href="#fuel-oil"
            color="bg-orange-500"
            stats="20% térmica global"
          />
        </div>
      </Section>

      {/* Efficiency Section */}
      <Section
        title="Eficiencia y Rendimiento"
        subtitle="Cómo se mide y mejora la eficiencia de las plantas térmicas"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Factores de Eficiencia</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• Ciclo termodinámico utilizado</li>
              <li>• Temperatura de combustión</li>
              <li>• Diseño de turbinas y generadores</li>
              <li>• Sistema de refrigeración</li>
              <li>• Mantenimiento y operación</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Eficiencias Típicas</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-green-700 dark:text-green-300">Carbón (viejo)</span>
                <span className="font-semibold text-green-600">30-35%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-700 dark:text-green-300">Carbón (moderno)</span>
                <span className="font-semibold text-green-600">40-45%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-700 dark:text-green-300">Gas Natural (simple)</span>
                <span className="font-semibold text-green-600">35-40%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-green-700 dark:text-green-300">Ciclo Combinado</span>
                <span className="font-semibold text-green-600">55-60%</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Impacto de la Energía Térmica"
        subtitle="La térmica sigue siendo fundamental en el mix energético global"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">16,000</div>
            <div className="text-blue-100 font-semibold">TWh Generados</div>
            <div className="text-blue-200 text-sm">en 2023</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Globe className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">6,500</div>
            <div className="text-blue-100 font-semibold">GW Capacidad</div>
            <div className="text-blue-200 text-sm">instalada global</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">2%</div>
            <div className="text-blue-100 font-semibold">Crecimiento Anual</div>
            <div className="text-blue-200 text-sm">en países en desarrollo</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Factory className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8,000+</div>
            <div className="text-blue-100 font-semibold">Plantas Activas</div>
            <div className="text-blue-200 text-sm">en todo el mundo</div>
          </div>
        </div>
      </Section>

      {/* Environmental Impact Section */}
      <Section
        title="Impacto Ambiental y Transición"
        subtitle="Desafíos ambientales y el camino hacia una energía más limpia"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Emisiones y Contaminantes</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• CO₂: Principal contribuyente al cambio climático</li>
              <li>• NOx y SOx: Contribuyen a la lluvia ácida</li>
              <li>• Partículas: Afectan la salud respiratoria</li>
              <li>• Mercurio: Tóxico para ecosistemas</li>
              <li>• Agua: Calentamiento de ríos y lagos</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Transición Energética</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Mejora de eficiencia en plantas existentes</li>
              <li>• Transición de carbón a gas natural</li>
              <li>• Captura y almacenamiento de carbono (CCS)</li>
              <li>• Híbridos con energías renovables</li>
              <li>• Rol de respaldo para renovables variables</li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}