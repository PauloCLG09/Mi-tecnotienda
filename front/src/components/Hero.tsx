export default function Hero() {
  return (
    <section
      className="px-4 py-20 text-center text-white bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/fondo.jpg')",
      }}
    >
      <div className="max-w-3xl mx-auto bg-black/50 p-4 rounded">
        <h1 className="mb-4 text-4xl font-extrabold md:text-6xl">
          Bienvenido a Mi TecnoTienda
        </h1>
        <p className="mb-6 text-lg md:text-xl">
          Encuentra lo último en tecnología a precios increíbles
        </p>
      </div>
    </section>
  );
}
