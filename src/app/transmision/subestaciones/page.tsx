export default function SubestacionesPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-teal-500 via-blue-500 to-indigo-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            <span className="block text-teal-200">Subestaciones</span>
            Eléctricas
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Puntos de transformación donde se cambia el voltaje de la electricidad
            para su transmisión y distribución eficiente.
          </p>
        </div>
      </section>
    </div>
  );
}