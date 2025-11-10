import { HeroSection, StatsSection, Section, InteractiveCard } from '@/components';
import { generationStats, generationTechnologies } from '@/data';

export default function GeneracionPage() {
  return (
    <div className="min-h-screen">
      <HeroSection
        title="Generación de Electricidad"
        subtitle="Descubre las diferentes formas de convertir energía en electricidad. Desde fuentes renovables hasta convencionales, explora cómo se genera la energía que alimenta nuestro mundo."
        gradient="generation"
      />

      {/* Overview Section */}
      <Section
        title="Fuentes de Energía Eléctrica"
        subtitle="Conoce los principales métodos para generar electricidad, cada uno con sus ventajas, desafíos y aplicaciones específicas"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {generationTechnologies.map((tech) => (
            <InteractiveCard
              key={tech.title}
              title={tech.title}
              description={tech.description}
              icon={tech.icon}
              href={tech.href}
              color={tech.color}
              stats={tech.stats}
            />
          ))}
        </div>
      </Section>

      {/* Process Section */}
      <Section
        title="El Proceso de Generación"
        subtitle="Entiende cómo se convierte la energía primaria en electricidad utilizable"
        background="gray"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                De la Energía Primaria a la Electricidad
              </h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">1</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Captura de Energía</h4>
                    <p className="text-gray-600 dark:text-gray-300">Se obtiene energía de fuentes primarias como combustibles fósiles, nuclear, hidráulica, solar, eólica, etc.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">2</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Conversión</h4>
                    <p className="text-gray-600 dark:text-gray-300">La energía primaria se transforma en energía mecánica mediante turbinas, motores o procesos químicos</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">3</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Generación</h4>
                    <p className="text-gray-600 dark:text-gray-300">La energía mecánica rota generadores que producen electricidad mediante inducción electromagnética</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold">4</span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">Transmisión y Distribución</h4>
                    <p className="text-gray-600 dark:text-gray-300">La electricidad se transmite a alta tensión y se distribuye a baja tensión hasta los consumidores finales</p>
                  </div>
                </div>
              </div>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg">
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl font-bold">%</span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Eficiencia Típica</h4>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Hidroeléctrica</span>
                <span className="font-semibold text-green-600">85-95%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Solar Fotovoltaica</span>
                <span className="font-semibold text-yellow-600">15-25%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Eólica (onshore)</span>
                <span className="font-semibold text-cyan-600">40-50%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Térmica (carbón)</span>
                <span className="font-semibold text-red-600">35-42%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Nuclear (PWR)</span>
                <span className="font-semibold text-indigo-600">33-37%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600 dark:text-gray-300">Gas Natural (CCGT)</span>
                <span className="font-semibold text-blue-600">55-62%</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <StatsSection
        title="Estadísticas Globales"
        subtitle="Datos sobre la generación de electricidad en el mundo actual"
        stats={generationStats}
      />
    </div>
  );
}