export default function TransmisionPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Transmisión de
            <span className="block text-blue-200">Electricidad</span>
          </h1>
          <p className="text-xl md:text-2xl text-cyan-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            La red eléctrica que transporta la energía desde su origen hasta el destino final,
            conectando generadores con consumidores.
          </p>
        </div>
      </section>
    </div>
  );
}