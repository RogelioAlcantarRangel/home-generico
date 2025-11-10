import { HeroSection, Section, InteractiveCard, StatsSection } from '@/components';
import { Droplets, Waves, Zap, Mountain, Dam, Cog, Gauge } from 'lucide-react';

export default function HidroelectricaPage() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title="Energía Hidroeléctrica"
        subtitle="La fuerza del agua en movimiento genera electricidad limpia y renovable. Descubre cómo funciona esta tecnología ancestral pero moderna."
        icon={<Droplets className="h-20 w-20 text-blue-300" />}
        gradient="hydro"
      >
        {/* Animated water effect */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-blue-300/30 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </HeroSection>

      {/* Overview Section */}
      <Section
        title="¿Qué es la Energía Hidroeléctrica?"
        subtitle="La conversión de la energía potencial y cinética del agua en energía eléctrica"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Principio Básico
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              La energía hidroeléctrica aprovecha la fuerza del agua en movimiento para generar electricidad.
              El agua almacenada en presas se libera a través de turbinas que convierten la energía cinética
              en energía mecánica, la cual se transforma en electricidad mediante generadores.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mountain className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Energía potencial del agua almacenada</span>
              </div>
              <div className="flex items-center space-x-3">
                <Waves className="h-6 w-6 text-cyan-500" />
                <span className="text-gray-700 dark:text-gray-300">Conversión a energía cinética</span>
              </div>
              <div className="flex items-center space-x-3">
                <Cog className="h-6 w-6 text-teal-500" />
                <span className="text-gray-700 dark:text-gray-300">Turbinas hidráulicas</span>
              </div>
              <div className="flex items-center space-x-3">
                <Zap className="h-6 w-6 text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Generación de electricidad</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Dam className="h-16 w-16 text-blue-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Componentes Principales</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Presa</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Almacena agua y crea la diferencia de altura necesaria</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Turbina</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Convierte la energía del agua en energía mecánica</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Generador</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Transforma la energía mecánica en electricidad</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Transformador</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Aumenta el voltaje para transmisión</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Types Section */}
      <Section
        title="Tipos de Centrales Hidroeléctricas"
        subtitle="Diferentes diseños y escalas para diversos entornos y necesidades"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Gran Escala"
            description="Presas masivas que generan miles de megavatios. Ejemplos: Three Gorges (China), Itaipu (Brasil-Paraguay)."
            icon={<Dam className="h-8 w-8" />}
            href="#gran-escala"
            color="bg-blue-600"
            stats=">100 MW"
          />
          <InteractiveCard
            title="Mediana Escala"
            description="Instalaciones de tamaño moderado, ideales para ríos con buen caudal. Generan de 10 a 100 MW."
            icon={<Waves className="h-8 w-8" />}
            href="#mediana-escala"
            color="bg-cyan-600"
            stats="10-100 MW"
          />
          <InteractiveCard
            title="Pequeña Escala"
            description="Micro y mini centrales para comunidades locales. Generan menos de 10 MW pero son más flexibles."
            icon={<Droplets className="h-8 w-8" />}
            href="#pequena-escala"
            color="bg-teal-600"
            stats="<10 MW"
          />
        </div>
      </Section>

      {/* Advantages Section */}
      <Section
        title="Ventajas de la Energía Hidroeléctrica"
        subtitle="Por qué es una de las fuentes de energía renovable más importantes"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Alta Eficiencia</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">85-95% de eficiencia en la conversión</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">∞</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Renovable</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">El ciclo del agua es infinito</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-cyan-100 dark:bg-cyan-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gauge className="h-8 w-8 text-cyan-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Regulable</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Puede ajustarse a la demanda</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-teal-100 dark:bg-teal-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <div className="w-6 h-6 bg-teal-600 rounded-full flex items-center justify-center">
                <span className="text-white text-xs">$</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Bajo Costo</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Costo por kWh muy competitivo</p>
          </div>
        </div>
      </Section>

      <StatsSection
        title="Estadísticas Mundiales"
        subtitle="La energía hidroeléctrica en números"
        stats={[
          {
            icon: <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-white text-lg font-bold">⚡</span></div>,
            value: "4,300",
            label: "TWh Generados",
            description: "en 2023",
            color: "text-blue-500"
          },
          {
            icon: <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center mx-auto mb-4"><span className="text-white text-lg">🌍</span></div>,
            value: "150",
            label: "Países",
            description: "con hidroeléctrica",
            color: "text-cyan-500"
          },
          {
            icon: <Dam className="h-12 w-12 text-teal-500 mx-auto mb-4" />,
            value: "3,700+",
            label: "Presas",
            description: "en operación",
            color: "text-teal-500"
          },
          {
            icon: <Cog className="h-12 w-12 text-blue-500 mx-auto mb-4" />,
            value: "1,300",
            label: "GW Capacidad",
            description: "instalada global",
            color: "text-blue-500"
          }
        ]}
      />

      {/* Challenges Section */}
      <Section
        title="Desafíos y Consideraciones"
        subtitle="Aspectos ambientales y técnicos a tener en cuenta"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Impacto Ambiental</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Inundación de grandes áreas</li>
              <li>• Pérdida de biodiversidad</li>
              <li>• Cambios en ecosistemas fluviales</li>
              <li>• Emisiones de metano de presas</li>
            </ul>
          </div>
          <div className="bg-yellow-50 dark:bg-yellow-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-yellow-800 dark:text-yellow-400 mb-4">Desafíos Técnicos</h3>
            <ul className="space-y-2 text-yellow-700 dark:text-yellow-300">
              <li>• Dependencia de condiciones climáticas</li>
              <li>• Costos iniciales elevados</li>
              <li>• Tiempo de construcción largo</li>
              <li>• Mantenimiento de infraestructuras</li>
            </ul>
          </div>
        </div>
      </Section>
    </div>
  );
}