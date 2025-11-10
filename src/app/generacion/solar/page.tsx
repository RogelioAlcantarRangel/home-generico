import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Sun,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Battery,
  PanelTop,
  Waves,
  Home,
  Factory
} from 'lucide-react';

export default function SolarPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-yellow-400 via-orange-500 to-red-500">
        <div className="absolute inset-0 bg-black/20" />
        {/* Animated sun rays */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-32 bg-yellow-300/20 origin-bottom animate-pulse"
              style={{
                left: `${10 + i * 7}%`,
                bottom: '20%',
                transform: `rotate(${i * 30}deg)`,
                animationDelay: `${i * 0.1}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Sun className="h-20 w-20 text-yellow-300 animate-pulse" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Energía
            <span className="block text-yellow-200">Solar</span>
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La luz del sol se convierte directamente en electricidad mediante paneles solares.
            Descubre esta tecnología limpia y sostenible que transforma la radiación solar en energía utilizable.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Cómo Funciona la Energía Solar?"
        subtitle="El efecto fotovoltaico: convirtiendo fotones en electrones"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Principio Fotovoltaico
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Los paneles solares utilizan células fotovoltaicas hechas de silicio semiconductor.
              Cuando la luz solar incide en estas células, los fotones liberan electrones,
              creando un flujo de corriente eléctrica continua que puede ser utilizada o almacenada.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Sun className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Fotones de luz solar</span>
              </div>
              <div className="flex items-center space-x-3">
                <PanelTop className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Células fotovoltaicas</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-orange-500" />
                <span className="text-gray-700 dark:text-gray-300">Liberación de electrones</span>
              </div>
              <div className="flex items-center space-x-3">
                <Battery className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">Corriente eléctrica continua</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <PanelTop className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Componentes de un Sistema Solar</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Paneles Solares</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Convierten luz solar en electricidad DC</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Inversor</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Convierte DC a AC para uso doméstico</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Baterías</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Almacenan energía para uso nocturno</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Sistema de Montaje</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Estructuras para orientar paneles al sol</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Types Section */}
      <Section
        title="Tipos de Energía Solar"
        subtitle="Diferentes tecnologías y aplicaciones para diversos usos"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Fotovoltaica"
            description="Convierte luz solar directamente en electricidad usando células solares. Ideal para hogares y empresas."
            icon={<PanelTop className="h-8 w-8" />}
            href="#fotovoltaica"
            color="bg-yellow-500"
            stats="99% del mercado"
          />
          <InteractiveCard
            title="Térmica"
            description="Usa calor solar para generar vapor que mueve turbinas. Eficiente para plantas de gran escala."
            icon={<Sun className="h-8 w-8" />}
            href="#termica"
            color="bg-orange-500"
            stats="1% del mercado"
          />
          <InteractiveCard
            title="Híbrida"
            description="Combina fotovoltaica con térmica para mayor eficiencia. Reduce costos y aumenta producción."
            icon={<Waves className="h-8 w-8" />}
            href="#hibrida"
            color="bg-red-500"
            stats="Tecnología emergente"
          />
        </div>
      </Section>

      {/* Applications Section */}
      <Section
        title="Aplicaciones de la Energía Solar"
        subtitle="Desde hogares hasta plantas industriales, la solar se adapta a todas las escalas"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Home className="h-8 w-8 text-yellow-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Doméstica</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Paneles en techos para autoconsumo residencial</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Factory className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Industrial</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Instalaciones a gran escala para fábricas</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Globe className="h-8 w-8 text-red-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Utilidad</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Granjas solares que alimentan la red eléctrica</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Battery className="h-8 w-8 text-amber-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Off-Grid</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Sistemas autónomos para áreas remotas</p>
          </div>
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Crecimiento de la Energía Solar"
        subtitle="La solar se ha convertido en la fuente de energía renovable de más rápido crecimiento"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <BarChart3 className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">1,400</div>
            <div className="text-yellow-700 font-semibold">TWh Generados</div>
            <div className="text-yellow-600 text-sm">en 2023</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-orange-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">25%</div>
            <div className="text-yellow-700 font-semibold">Crecimiento Anual</div>
            <div className="text-yellow-600 text-sm">últimos 5 años</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Globe className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">100+</div>
            <div className="text-yellow-700 font-semibold">Países</div>
            <div className="text-yellow-600 text-sm">con energía solar</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Zap className="h-12 w-12 text-amber-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">1,200</div>
            <div className="text-yellow-700 font-semibold">GW Capacidad</div>
            <div className="text-yellow-600 text-sm">instalada global</div>
          </div>
        </div>
      </Section>

      {/* Advantages Section */}
      <Section
        title="Ventajas de la Energía Solar"
        subtitle="Por qué la solar es una de las tecnologías más prometedoras para el futuro energético"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Beneficios Ambientales</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Cero emisiones durante operación</li>
              <li>• Energía renovable e infinita</li>
              <li>• Reducción de gases de efecto invernadero</li>
              <li>• Baja huella de carbono en producción</li>
            </ul>
          </div>
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Beneficios Económicos</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• Costos en disminución constante</li>
              <li>• Generación de empleos verdes</li>
              <li>• Independencia energética</li>
              <li>• Retorno de inversión atractivo</li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}