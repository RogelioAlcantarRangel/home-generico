export default function GeneracionPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-500 via-emerald-500 to-teal-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Generación de
            <span className="block text-green-200">Electricidad</span>
          </h1>
          <p className="text-xl md:text-2xl text-emerald-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Las fuentes de energía que convierten diferentes formas de energía en electricidad,
            desde fuentes renovables hasta convencionales.
          </p>
        </div>
      </section>
    </div>
  );
}