export default function QuimicoPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-500 via-indigo-500 to-blue-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Almacenamiento
            <span className="block text-indigo-200">Químico</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            El almacenamiento químico convierte energía eléctrica en compuestos químicos
            estables como hidrógeno o combustibles sintéticos.
          </p>
        </div>
      </section>
    </div>
  );
}