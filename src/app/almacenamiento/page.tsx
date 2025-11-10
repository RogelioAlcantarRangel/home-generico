export default function AlmacenamientoPage() {
  return (
    <div className="min-h-screen">
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-600">
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            Almacenamiento de
            <span className="block text-purple-300">Energía</span>
          </h1>
          <p className="text-xl md:text-2xl text-purple-100 mb-8 max-w-3xl mx-auto leading-relaxed">
            Descubre las tecnologías que permiten almacenar energía para su uso cuando más se necesita.
            Desde baterías hasta sistemas avanzados, explora el futuro del almacenamiento energético.
          </p>
        </div>
      </section>
    </div>
  );
}