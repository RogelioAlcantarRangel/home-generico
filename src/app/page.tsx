import { Hero } from '@/components/Hero';
import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Zap,
  Power,
  Battery,
  Sun,
  Wind,
  Droplets,
  Flame,
  Atom,
  Cable,
  Zap as Tower,
  Grid3X3,
  BatteryCharging,
  Waves,
  Thermometer,
  FlaskRound as FlaskConqueror
} from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      {/* Overview Section */}
      <Section
        id="overview"
        title="El Sistema Eléctrico Completo"
        subtitle="Descubre cómo se genera, transmite y almacena la energía eléctrica que alimenta nuestro mundo moderno"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8" role="region" aria-labelledby="overview-title">
          <InteractiveCard
            title="Generación"
            description="Explora las diferentes formas de producir energía eléctrica, desde fuentes renovables hasta convencionales."
            icon={<Power className="h-8 w-8" />}
            href="/generacion"
            color="bg-green-500"
            stats="5 tecnologías principales"
          />
          <InteractiveCard
            title="Transmisión"
            description="Conoce la infraestructura que transporta la electricidad desde las plantas hasta los consumidores."
            icon={<Cable className="h-8 w-8" />}
            href="/transmision"
            color="bg-blue-500"
            stats="3 componentes clave"
          />
          <InteractiveCard
            title="Almacenamiento"
            description="Descubre las tecnologías que permiten almacenar energía para su uso cuando más se necesita."
            icon={<Battery className="h-8 w-8" />}
            href="/almacenamiento"
            color="bg-purple-500"
            stats="4 métodos innovadores"
          />
        </div>
      </Section>

      {/* Generation Section */}
      <Section
        id="generacion"
        title="Generación de Electricidad"
        subtitle="Las fuentes de energía que convierten diferentes formas de energía en electricidad"
        background="white"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          role="region"
          aria-labelledby="generacion-title"
        >
          <InteractiveCard
            title="Hidroeléctrica"
            description="La energía del agua en movimiento genera electricidad a través de turbinas."
            icon={<Droplets className="h-6 w-6" />}
            href="/generacion/hidroelectrica"
            color="bg-blue-500"
          />
          <InteractiveCard
            title="Solar"
            description="Los paneles solares convierten la luz del sol directamente en energía eléctrica."
            icon={<Sun className="h-6 w-6" />}
            href="/generacion/solar"
            color="bg-yellow-500"
          />
          <InteractiveCard
            title="Eólica"
            description="Las turbinas eólicas transforman la energía del viento en electricidad."
            icon={<Wind className="h-6 w-6" />}
            href="/generacion/eolica"
            color="bg-cyan-500"
          />
          <InteractiveCard
            title="Térmica"
            description="La quema de combustibles fósiles produce vapor que mueve turbinas generadoras."
            icon={<Flame className="h-6 w-6" />}
            href="/generacion/termica"
            color="bg-red-500"
          />
          <InteractiveCard
            title="Nuclear"
            description="La fisión nuclear genera calor que se convierte en energía eléctrica."
            icon={<Atom className="h-6 w-6" />}
            href="/generacion/nuclear"
            color="bg-indigo-500"
          />
        </div>
      </Section>

      {/* Transmission Section */}
      <Section
        id="transmision"
        title="Transmisión de Electricidad"
        subtitle="La red eléctrica que transporta la energía desde su origen hasta el destino final"
        background="blue"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          role="region"
          aria-labelledby="transmision-title"
        >
          <InteractiveCard
            title="Redes de Alta Tensión"
            description="Líneas de transmisión que transportan electricidad a largas distancias con mínima pérdida."
            icon={<Cable className="h-6 w-6" />}
            href="/transmision/alta-tension"
            color="bg-orange-500"
          />
          <InteractiveCard
            title="Subestaciones"
            description="Puntos de transformación donde se cambia el voltaje de la electricidad para su distribución."
            icon={<Tower className="h-6 w-6" />}
            href="/transmision/subestaciones"
            color="bg-teal-500"
          />
          <InteractiveCard
            title="Distribución"
            description="La red final que lleva la electricidad a hogares, empresas e industrias."
            icon={<Grid3X3 className="h-6 w-6" />}
            href="/transmision/distribucion"
            color="bg-emerald-500"
          />
        </div>
      </Section>

      {/* Storage Section */}
      <Section
        id="almacenamiento"
        title="Almacenamiento de Energía"
        subtitle="Tecnologías que permiten guardar energía para su uso futuro y balancear la red eléctrica"
        background="white"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          role="region"
          aria-labelledby="almacenamiento-title"
        >
          <InteractiveCard
            title="Baterías"
            description="Sistemas de almacenamiento químico que convierten energía eléctrica en química y viceversa."
            icon={<BatteryCharging className="h-6 w-6" />}
            href="/almacenamiento/baterias"
            color="bg-lime-500"
          />
          <InteractiveCard
            title="Hidráulico"
            description="Almacenamiento por bombeo que usa agua para guardar energía potencial."
            icon={<Waves className="h-6 w-6" />}
            href="/almacenamiento/hidraulico"
            color="bg-sky-500"
          />
          <InteractiveCard
            title="Térmico"
            description="Almacenamiento de calor para generar electricidad cuando se necesita."
            icon={<Thermometer className="h-6 w-6" />}
            href="/almacenamiento/termico"
            color="bg-rose-500"
          />
          <InteractiveCard
            title="Química"
            description="Conversión de energía eléctrica en compuestos químicos para almacenamiento."
            icon={<FlaskConqueror className="h-6 w-6" />}
            href="/almacenamiento/quimica"
            color="bg-violet-500"
          />
        </div>
      </Section>

      {/* Interactive Features Section */}
      <Section
        id="caracteristicas"
        title="Características Interactivas"
        subtitle="Experimenta el sistema eléctrico de manera inmersiva con nuestras herramientas interactivas"
        background="gradient"
      >
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          role="region"
          aria-labelledby="caracteristicas-title"
        >
          <article className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Visualizaciones 3D
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Explora plantas eléctricas y sistemas de transmisión en 3D interactivo.
            </p>
          </article>

          <article className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
              <Power className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Simuladores
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Calcula eficiencia energética y simula escenarios de generación.
            </p>
          </article>

          <article className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-lg">
            <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4" aria-hidden="true">
              <Battery className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Mapas Interactivos
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Navega por redes de transmisión y distribución a nivel global.
            </p>
          </article>
        </div>
      </Section>
    </div>
  );
}
