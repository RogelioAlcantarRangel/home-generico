import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Thermometer,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Sun,
  Flame,
  Snowflake,
  Home,
  Factory
} from 'lucide-react';

export default function TermicoPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Thermometer className="h-20 w-20 text-red-300 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Almacenamiento
            <span className="block text-orange-200">Térmico</span>
          </h1>
          <p className="text-xl md:text-2xl text-red-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            El almacenamiento térmico permite guardar energía en forma de calor o frío,
            siendo especialmente útil para aplicaciones solares concentradas y sistemas de climatización.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Cómo Funciona el Almacenamiento Térmico?"
        subtitle="Los principios físicos que permiten almacenar energía térmica para su uso posterior"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Almacenamiento de Calor y Frío
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Los sistemas térmicos almacenan energía elevando la temperatura de un material
              (calor sensible) o cambiando su estado de fase (calor latente). Esta energía
              puede recuperarse posteriormente para generar electricidad o usarse directamente.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Sun className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Captura de energía solar o residual</span>
              </div>
              <div className="flex items-center space-x-3">
                <Thermometer className="h-6 w-6 text-red-500" />
                <span className="text-gray-700 dark:text-gray-300">Almacenamiento en materiales térmicos</span>
              </div>
              <div className="flex items-center space-x-3">
                <Flame className="h-6 w-6 text-orange-500" />
                <span className="text-gray-700 dark:text-gray-300">Liberación controlada de calor</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Generación de electricidad o calor útil</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Thermometer className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Tipos de Almacenamiento Térmico</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Calor Sensible</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Aumento de temperatura sin cambio de fase (agua, sales, rocas)</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Calor Latente</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Cambio de fase (fusión/congelación) con alta densidad energética</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Termoquímico</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Reacciones químicas reversibles para almacenamiento a largo plazo</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Sensible-Frío</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Almacenamiento de frío para aplicaciones de climatización</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Types Section */}
      <Section
        title="Aplicaciones del Almacenamiento Térmico"
        subtitle="Diferentes usos según el tipo de energía térmica almacenada"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="CSP - Calor"
            description="Almacenamiento de calor para plantas solares concentradas. Permite generación continua de electricidad."
            icon={<Sun className="h-8 w-8" />}
            href="#csp-calor"
            color="bg-red-500"
            stats="Tecnología madura"
          />
          <InteractiveCard
            title="CSP - Vapor"
            description="Almacenamiento directo de vapor sobrecalentado. Mayor eficiencia pero temperaturas más altas."
            icon={<Flame className="h-8 w-8" />}
            href="#csp-vapor"
            color="bg-orange-500"
            stats="Alta eficiencia"
          />
          <InteractiveCard
            title="Climatización"
            description="Almacenamiento de frío/calor para edificios. Reduce picos de demanda eléctrica en sistemas HVAC."
            icon={<Snowflake className="h-8 w-8" />}
            href="#climatizacion"
            color="bg-blue-500"
            stats="Crecimiento rápido"
          />
        </div>
      </Section>

      {/* Materials Section */}
      <Section
        title="Materiales y Sistemas Utilizados"
        subtitle="Los materiales clave que hacen posible el almacenamiento térmico eficiente"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Thermometer className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Sales Fundidas</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Nitrato de sodio/potasio para altas temperaturas</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Flame className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Aceites Sintéticos</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Para temperaturas moderadas en CSP</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Snowflake className="h-8 w-8 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Hielo/Agua</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Para almacenamiento de frío</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Rocas y Concreto</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Materiales abundantes y económicos</p>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Estadísticas del Almacenamiento Térmico"
        subtitle="Crecimiento impulsado principalmente por aplicaciones solares concentradas"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">25</div>
            <div className="text-red-700 font-semibold">GW Termales</div>
            <div className="text-red-600 text-sm">capacidad instalada</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">15%</div>
            <div className="text-red-700 font-semibold">Crecimiento Anual</div>
            <div className="text-red-600 text-sm">en CSP con almacenamiento</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Thermometer className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">565°C</div>
            <div className="text-red-700 font-semibold">Temperatura Máxima</div>
            <div className="text-red-600 text-sm">en sistemas avanzados</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Zap className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">90%</div>
            <div className="text-red-700 font-semibold">Eficiencia</div>
            <div className="text-red-600 text-sm">en recuperación de calor</div>
          </div>
        </div>
      </Section>

      {/* Advantages & Challenges Section */}
      <Section
        title="Ventajas y Desafíos"
        subtitle="Beneficios únicos y limitaciones del almacenamiento térmico"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Ventajas</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Alta densidad energética</li>
              <li>• Costos relativamente bajos</li>
              <li>• Almacenamiento a largo plazo</li>
              <li>• Integración perfecta con CSP</li>
              <li>• Múltiples aplicaciones (calor/frío)</li>
              <li>• Materiales abundantes disponibles</li>
            </ul>
          </div>
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Desafíos</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Pérdidas por conducción/convección</li>
              <li>• Limitaciones de temperatura</li>
              <li>• Necesidad de aislamiento térmico</li>
              <li>• Complejidad de sistemas</li>
              <li>• Dependencia de aplicaciones específicas</li>
              <li>• Mantenimiento de integridad estructural</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Integration with Renewables Section */}
      <Section
        title="Integración con Energías Renovables"
        subtitle="Cómo el almacenamiento térmico potencia la efectividad de las renovables"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-gradient-to-br from-red-50 to-orange-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Sun className="h-12 w-12 text-red-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">CSP + Almacenamiento</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Las plantas solares concentradas con almacenamiento térmico pueden generar
              electricidad 24/7, superando la limitación de intermitencia solar.
            </p>
            <div className="text-sm font-semibold text-red-600 dark:text-red-400">
              Capacidad: Hasta 15 horas de almacenamiento
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Home className="h-12 w-12 text-blue-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Climatización Residencial</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Almacenamiento de frío/calor reduce la demanda pico eléctrica en verano/invierno.
              Especialmente efectivo con bombas de calor y paneles solares térmicos.
            </p>
            <div className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Ahorro: 30-50% en costos de climatización
            </div>
          </div>
          <div className="bg-gradient-to-br from-green-50 to-teal-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8">
            <Factory className="h-12 w-12 text-green-500 mb-4" />
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">Procesos Industriales</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              Almacenamiento de calor residual de procesos industriales para reutilización.
              Reduce consumo energético y mejora eficiencia de plantas manufactureras.
            </p>
            <div className="text-sm font-semibold text-green-600 dark:text-green-400">
              Eficiencia: 70-90% de recuperación
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
}