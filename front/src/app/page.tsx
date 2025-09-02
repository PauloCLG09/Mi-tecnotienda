
import Hero from "@/components/Hero";
import ProductList from "@/components/ProductList";



export default function Home() {
  return (
    <main className="flex flex-col">
  
      <Hero />

      <section className= "px-8 py-4">

      
      </section>

      <section className="px-8 py-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-gray-800 text-center">
          Nuestros Productos
        </h1>
        <ProductList />
      </section>
    </main>
  );
}
