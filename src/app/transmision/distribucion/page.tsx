export default function DistribucionPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Distribución
            <span className="block text-emerald-200">Eléctrica</span>
          </h1>
          <p className="text-xl md:text-2xl text-teal-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La red final que lleva la electricidad a hogares, empresas e industrias,
            completando el sistema eléctrico.
          </p>
        </div>
      </section>
    </div>
  );
}