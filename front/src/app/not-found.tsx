import Link from "next/link";



export default function NotFound() {
  return (
    <main className="text-center mt-20">
      <h1 className="text-4xl font-bold">404 - Página no encontrada</h1>
      <p className="mt-4"> la página no existe.</p>
      <Link
        href="/"
        className="inline-block mt-6 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Volver al inicio
      </Link>
    </main>
  );
}