import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Grid3X3,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Shield,
  Gauge,
  MapPin,
  Home,
  Battery,
  Wifi
} from 'lucide-react';

export default function DistribucionPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-600 via-green-600 to-teal-600">
        <div className="absolute inset-0 bg-black/30" />
        {/* Animated distribution network */}
        <div className="absolute inset-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-8 bg-green-300/40"
              style={{
                left: `${15 + (i * 5)}%`,
                top: `${25 + (i % 4) * 15}%`,
                transform: `rotate(${i * 15}deg)`,
                animation: `pulse 2s infinite ${i * 0.15}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Grid3X3 className="h-20 w-20 text-green-300" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Distribución
            <span className="block text-emerald-300">Eléctrica</span>
          </h1>
          <p className="text-xl md:text-2xl text-green-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La red final que lleva la electricidad desde las subestaciones hasta los consumidores,
            adaptando voltajes y garantizando suministro confiable a hogares e industrias.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Qué es la Distribución Eléctrica?"
        subtitle="La última milla que conecta la red de transmisión con los consumidores finales"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              De Alto Voltaje a Consumo Final
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              La distribución eléctrica transforma el alto voltaje de las subestaciones en voltajes
              seguros para uso doméstico e industrial. Esta red compleja incluye líneas aéreas,
              subterráneas, postes, transformadores y sistemas de medición inteligente.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Home className="h-6 w-6 text-emerald-500" />
                <span className="text-gray-700 dark:text-gray-300">Voltajes de media y baja tensión</span>
              </div>
              <div className="flex items-center space-x-3">
                <Grid3X3 className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">Red urbana vs rural</span>
              </div>
              <div className="flex items-center space-x-3">
                <Battery className="h-6 w-6 text-teal-500" />
                <span className="text-gray-700 dark:text-gray-300">Almacenamiento distribuido</span>
              </div>
              <div className="flex items-center space-x-3">
                <Wifi className="h-6 w-6 text-cyan-500" />
                <span className="text-gray-700 dark:text-gray-300">Medición inteligente (smart meters)</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Grid3X3 className="h-16 w-16 text-emerald-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Niveles de Distribución</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Media Tensión (MT)</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">1 kV - 36 kV: Alimenta barrios y pequeñas industrias</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Baja Tensión (BT)</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">220V/380V: Voltaje final para consumidores</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Red Urbana</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Densamente interconectada, alta confiabilidad</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Red Rural</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Líneas aéreas extensas, menor densidad</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Systems Section */}
      <Section
        title="Sistemas de Distribución"
        subtitle="Arquitecturas que optimizan la entrega de energía eléctrica"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Distribución Urbana</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• Redes subterráneas en centros urbanos</li>
              <li>• Alta densidad de consumidores</li>
              <li>• Múltiples alimentadores por zona</li>
              <li>• Transformadores en postes o sótanos</li>
              <li>• Mayor inversión inicial, menor mantenimiento</li>
              <li>• Menor impacto visual y ambiental</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Distribución Rural</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Líneas aéreas de media tensión</li>
              <li>• Grandes distancias entre consumidores</li>
              <li>• Transformadores en postes individuales</li>
              <li>• Sistemas de respaldo limitados</li>
              <li>• Costo por km más bajo</li>
              <li>• Mayor susceptibilidad a tormentas</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Smart Technology Section */}
      <Section
        title="Medición Inteligente (Smart Meters)"
        subtitle="La revolución digital en la medición y gestión del consumo eléctrico"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Medidores Inteligentes"
            description="Dispositivos que miden consumo en tiempo real y comunican bidireccionalmente."
            icon={<Gauge className="h-8 w-8" />}
            href="#smart-meters"
            color="bg-emerald-600"
            stats="Tiempo real"
          />
          <InteractiveCard
            title="Gestión de Demanda"
            description="Control automático de cargas para optimizar el uso de la red eléctrica."
            icon={<TrendingUp className="h-8 w-8" />}
            href="#demand-management"
            color="bg-green-600"
            stats="Optimización"
          />
          <InteractiveCard
            title="Detección de Fallos"
            description="Identificación automática de problemas en la red para respuesta rápida."
            icon={<Shield className="h-8 w-8" />}
            href="#fault-detection"
            color="bg-teal-600"
            stats="Autodiagnóstico"
          />
        </div>
      </Section>

      {/* Integration Section */}
      <Section
        title="Integración con Renovables"
        subtitle="Cómo la distribución se adapta a las fuentes de energía distribuida"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-yellow-800 dark:text-yellow-400 mb-4">Generación Distribuida</h3>
            <ul className="space-y-2 text-yellow-700 dark:text-yellow-300">
              <li>• Paneles solares en techos residenciales</li>
              <li>• Pequeñas turbinas eólicas</li>
              <li>• Sistemas de cogeneración</li>
              <li>• Almacenamiento en baterías</li>
              <li>• Inyección de energía a la red</li>
              <li>• Cambio de consumidores a prosumidores</li>
            </ul>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-purple-800 dark:text-purple-400 mb-4">Microgrids</h3>
            <ul className="space-y-2 text-purple-700 dark:text-purple-300">
              <li>• Sistemas autónomos locales</li>
              <li>• Operación en isla durante fallos</li>
              <li>• Integración de múltiples fuentes</li>
              <li>• Control inteligente de energía</li>
              <li>• Resiliencia ante desastres</li>
              <li>• Optimización económica local</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Estadísticas de Distribución"
        subtitle="Datos sobre la red que llega a cada consumidor"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Grid3X3 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">200</div>
            <div className="text-blue-100 font-semibold">Millones de km</div>
            <div className="text-blue-200 text-sm">de líneas de distribución</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Home className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">1.2</div>
            <div className="text-blue-100 font-semibold">Mil Millones</div>
            <div className="text-blue-200 text-sm">de puntos de suministro</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Gauge className="h-12 w-12 text-teal-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">500</div>
            <div className="text-blue-100 font-semibold">Millones</div>
            <div className="text-blue-200 text-sm">de medidores inteligentes</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-cyan-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">8-12%</div>
            <div className="text-blue-100 font-semibold">Pérdidas Típicas</div>
            <div className="text-blue-200 text-sm">en redes de distribución</div>
          </div>
        </div>
      </Section>

      {/* Challenges Section */}
      <Section
        title="Desafíos y Soluciones"
        subtitle="Los retos de modernizar y mantener la red de distribución"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Desafíos Actuales</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Envejecimiento de infraestructura</li>
              <li>• Pérdidas técnicas en líneas antiguas</li>
              <li>• Integración de generación distribuida</li>
              <li>• Crecimiento urbano desordenado</li>
              <li>• Eventos climáticos extremos</li>
              <li>• Ciberseguridad en sistemas inteligentes</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Soluciones Modernas</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Redes inteligentes (Smart Grids)</li>
              <li>• Digitalización completa de la red</li>
              <li>• Almacenamiento distribuido</li>
              <li>• Automatización y control remoto</li>
              <li>• Mantenimiento predictivo con IA</li>
              <li>• Microgrids para resiliencia</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Future Section */}
      <Section
        title="El Futuro de la Distribución"
        subtitle="Tecnologías emergentes que transformarán la última milla eléctrica"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Battery className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Vehículos Eléctricos</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Integración masiva de V2G (Vehicle-to-Grid)</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wifi className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">IoT y 5G</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Comunicación ultrarrápida para control en tiempo real</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Blockchain</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Transacciones peer-to-peer de energía</p>
          </div>
        </div>
      </Section>
    </div>
  );
}