export default function TermicoPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-red-500 via-orange-500 to-yellow-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Almacenamiento
            <span className="block text-red-200">Térmico</span>
          </h1>
          <p className="text-xl md:text-2xl text-orange-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Almacena energía en forma de calor para posteriormente convertirla en electricidad
            o usarla directamente en sistemas térmicos.
          </p>
        </div>
      </section>
    </div>
  );
}