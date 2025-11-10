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
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Sistema Eléctrico
            <span className="block text-blue-300">Interactivo</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Explora el sistema eléctrico moderno: generación, transmisión y almacenamiento de energía con visualizaciones interactivas
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              El Sistema Eléctrico Completo
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Descubre cómo se genera, transmite y almacena la energía eléctrica que alimenta nuestro mundo moderno
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <Power className="h-12 w-12 text-green-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Generación</h3>
              <p className="text-gray-600 dark:text-gray-300">Explora las diferentes formas de producir energía eléctrica, desde fuentes renovables hasta convencionales.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <Cable className="h-12 w-12 text-blue-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Transmisión</h3>
              <p className="text-gray-600 dark:text-gray-300">Conoce la infraestructura que transporta la electricidad desde las plantas hasta los consumidores.</p>
            </div>
            <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg">
              <Battery className="h-12 w-12 text-purple-500 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Almacenamiento</h3>
              <p className="text-gray-600 dark:text-gray-300">Descubre las tecnologías que permiten almacenar energía para su uso cuando más se necesita.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
