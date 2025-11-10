import { Section } from '@/components/Section';
import { InteractiveCard } from '@/components/InteractiveCard';
import {
  Power,
  Zap,
  BarChart3,
  Globe,
  TrendingUp,
  Shield,
  Gauge,
  MapPin,
  Settings,
  Activity
} from 'lucide-react';

export default function SubestacionesPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600">
        <div className="absolute inset-0 bg-black/30" />
        {/* Animated substation elements */}
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-cyan-300/40 rounded-full animate-pulse"
              style={{
                left: `${10 + (i * 8)}%`,
                top: `${20 + (i % 3) * 20}%`,
                animationDelay: `${i * 0.2}s`,
                animationDuration: `${1.5 + Math.random()}s`
              }}
            />
          ))}
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-6">
            <Power className="h-20 w-20 text-cyan-300" />
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Subestaciones
            <span className="block text-teal-300">Eléctricas</span>
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Los centros de transformación y control que regulan el flujo de electricidad,
            convirtiendo voltajes y protegiendo la red de transmisión y distribución.
          </p>
        </div>
      </section>

      {/* Overview Section */}
      <Section
        title="¿Qué son las Subestaciones?"
        subtitle="Los nodos críticos que transforman y controlan el flujo eléctrico"
        background="white"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Centros de Control y Transformación
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Las subestaciones son instalaciones eléctricas que transforman el voltaje de la energía
              para su transmisión eficiente y distribución segura. Actúan como puntos de control donde
              se regula el flujo de potencia, se protege la red contra fallos y se mide el consumo.
            </p>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Settings className="h-6 w-6 text-teal-500" />
                <span className="text-gray-700 dark:text-gray-300">Transformación de voltaje</span>
              </div>
              <div className="flex items-center space-x-3">
                <Shield className="h-6 w-6 text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Protección del sistema</span>
              </div>
              <div className="flex items-center space-x-3">
                <Activity className="h-6 w-6 text-cyan-500" />
                <span className="text-gray-700 dark:text-gray-300">Control y monitoreo</span>
              </div>
              <div className="flex items-center space-x-3">
                <Gauge className="h-6 w-6 text-purple-500" />
                <span className="text-gray-700 dark:text-gray-300">Medición y regulación</span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-2xl p-8">
            <div className="text-center mb-6">
              <Power className="h-16 w-16 text-teal-500 mx-auto mb-4" />
              <h4 className="text-xl font-bold text-gray-900 dark:text-white">Tipos de Subestaciones</h4>
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Subestaciones de Paso</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Cambian voltaje entre líneas de transmisión</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Subestaciones de Distribución</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Conectan transmisión con distribución local</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Subestaciones Terminales</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Finalizan líneas de transmisión</p>
              </div>
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 dark:text-white mb-2">Subestaciones Móviles</h5>
                <p className="text-sm text-gray-600 dark:text-gray-300">Unidades temporales para emergencias</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Components Section */}
      <Section
        title="Componentes Principales"
        subtitle="Los elementos esenciales que conforman una subestación"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Transformadores"
            description="Dispositivos que cambian el voltaje de la corriente eléctrica de alto a bajo o viceversa."
            icon={<Zap className="h-8 w-8" />}
            href="#transformadores"
            color="bg-teal-600"
            stats="Centro de control"
          />
          <InteractiveCard
            title="Interruptores"
            description="Dispositivos de conmutación que conectan o desconectan circuitos eléctricos."
            icon={<Power className="h-8 w-8" />}
            href="#interruptores"
            color="bg-cyan-600"
            stats="Protección"
          />
          <InteractiveCard
            title="Sistemas de Control"
            description="Equipos electrónicos que monitorean y regulan el funcionamiento de la subestación."
            icon={<Settings className="h-8 w-8" />}
            href="#sistemas-control"
            color="bg-blue-600"
            stats="SCADA"
          />
        </div>
      </Section>

      {/* Functions Section */}
      <Section
        title="Funciones de Control y Protección"
        subtitle="Las operaciones críticas que mantienen la estabilidad de la red"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-blue-50 dark:bg-blue-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-blue-800 dark:text-blue-400 mb-4">Funciones de Control</h3>
            <ul className="space-y-2 text-blue-700 dark:text-blue-300">
              <li>• Regulación automática de voltaje (AVR)</li>
              <li>• Control de frecuencia y potencia reactiva</li>
              <li>• Sincronización de generadores</li>
              <li>• Balanceo de carga entre líneas</li>
              <li>• Monitoreo en tiempo real (SCADA)</li>
              <li>• Control remoto y automatizado</li>
            </ul>
          </div>
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Sistemas de Protección</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Relevadores de protección diferencial</li>
              <li>• Interruptores automáticos</li>
              <li>• Sistemas de tierra y pararrayos</li>
              <li>• Protecciones contra sobrecargas</li>
              <li>• Detección de fallos y aislamiento</li>
              <li>• Coordinación de protecciones</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Technology Section */}
      <Section
        title="Tecnologías Modernas"
        subtitle="Innovaciones que hacen las subestaciones más inteligentes y eficientes"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <InteractiveCard
            title="Subestaciones GIS"
            description="Gas Insulated Switchgear: tecnología compacta con aislamiento en gas SF6."
            icon={<Shield className="h-8 w-8" />}
            href="#gis"
            color="bg-green-600"
            stats="Alta densidad"
          />
          <InteractiveCard
            title="Subestaciones Digitales"
            description="Equipos con comunicación digital IEC 61850 para mayor confiabilidad."
            icon={<Activity className="h-8 w-8" />}
            href="#digitales"
            color="bg-purple-600"
            stats="IEC 61850"
          />
          <InteractiveCard
            title="Subestaciones Inteligentes"
            description="Integración con IoT y IA para optimización automática del rendimiento."
            icon={<Gauge className="h-8 w-8" />}
            href="#inteligentes"
            color="bg-orange-600"
            stats="Smart Grid"
          />
        </div>
      </Section>

      {/* Statistics Section */}
      <Section
        title="Estadísticas Globales"
        subtitle="La importancia de las subestaciones en la infraestructura eléctrica"
        background="blue"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Power className="h-12 w-12 text-teal-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">50,000+</div>
            <div className="text-blue-100 font-semibold">Subestaciones</div>
            <div className="text-blue-200 text-sm">en todo el mundo</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Zap className="h-12 w-12 text-cyan-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">765</div>
            <div className="text-blue-100 font-semibold">kV Máximo</div>
            <div className="text-blue-200 text-sm">voltaje transformado</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <Settings className="h-12 w-12 text-blue-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">99.9%</div>
            <div className="text-blue-100 font-semibold">Disponibilidad</div>
            <div className="text-blue-200 text-sm">típica de operación</div>
          </div>
          <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 text-center">
            <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <div className="text-3xl font-bold text-gray-900 dark:text-white mb-2">70%</div>
            <div className="text-blue-100 font-semibold">de Fallos</div>
            <div className="text-blue-200 text-sm">prevenidos por protecciones</div>
          </div>
        </div>
      </Section>

      {/* Challenges Section */}
      <Section
        title="Desafíos y Soluciones"
        subtitle="Los retos técnicos y ambientales de las subestaciones modernas"
        background="white"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-red-50 dark:bg-red-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-red-800 dark:text-red-400 mb-4">Desafíos Técnicos</h3>
            <ul className="space-y-2 text-red-700 dark:text-red-300">
              <li>• Envejecimiento de equipos existentes</li>
              <li>• Integración con energías renovables variables</li>
              <li>• Ciberseguridad en sistemas digitales</li>
              <li>• Mantenimiento en áreas remotas</li>
              <li>• Coordinación de protecciones complejas</li>
            </ul>
          </div>
          <div className="bg-green-50 dark:bg-green-900/10 rounded-xl p-6">
            <h3 className="text-xl font-bold text-green-800 dark:text-green-400 mb-4">Soluciones Innovadoras</h3>
            <ul className="space-y-2 text-green-700 dark:text-green-300">
              <li>• Digitalización completa (IEC 61850)</li>
              <li>• Mantenimiento predictivo con IA</li>
              <li>• Subestaciones modulares prefabricadas</li>
              <li>• Sistemas de respaldo redundantes</li>
              <li>• Integración con microgrids</li>
            </ul>
          </div>
        </div>
      </Section>

      {/* Future Section */}
      <Section
        title="El Futuro de las Subestaciones"
        subtitle="Tecnologías emergentes que transformarán el control eléctrico"
        background="gray"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Activity className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Subestaciones Autónomas</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Operación automática con IA y machine learning</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Ciberseguridad Avanzada</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Protección contra ciberataques con blockchain</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Subestaciones Virtuales</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">Control distribuido sin infraestructura física</p>
          </div>
        </div>
      </Section>
    </div>
  );
}