export default function BateriasPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-green-500 via-lime-500 to-emerald-500">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Almacenamiento
            <span className="block text-green-200">en Baterías</span>
          </h1>
          <p className="text-xl md:text-2xl text-lime-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Sistemas electroquímicos que almacenan energía en forma química
            para convertirla en eléctrica cuando se necesita.
          </p>
        </div>
      </section>
    </div>
  );
}