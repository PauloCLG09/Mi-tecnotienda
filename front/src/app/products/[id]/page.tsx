'use client'

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { IProduct } from "@/app/types";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { toast } from "react-toastify";


export default function ProductDetail() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();


  const [product, setProduct] = useState<IProduct | null>(null);
  const [loading, setLoading] = useState(true);



  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`)
      .then((res) => res.json())
      .then((data: IProduct[]) => {
        const found = data.find((p) => p.id === parseInt(id as string));
        setProduct(found || null);
        setLoading(false);
      });
  }, [id]);


  const handleAddToCart = () => {
    if (!isAuthenticated) {
      toast.error("Debes iniciar sesión para realizar una orden");
      router.push("/login");
      return;
    }

    if (product) {
      addToCart(product)
    }
  }


  if (loading) return <p className="p-8">Cargando producto...</p>;

  if (!product) {
    return (
      <div className="p-8 text-red-600">
        <p>Producto no encontrado</p>
        <Link href="/" className="inline-block mt-4 text-blue-600 underline">
          Volver al Inicio
        </Link>
      </div>
    );
  }


  return (
    <section className="max-w-6xl px-6 py-12 mx-auto">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="object-contain w-full max-w-md rounded shadow"
          />
        </div>

        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">{product.name}</h1>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-2xl font-semibold text-blue-600">${product.price}</p>

          <button onClick={handleAddToCart} className="px-6 py-3 text-white transition bg-blue-600 rounded hover:bg-blue-700">
            Agregar al carrito
          </button>

          <div>
            <Link href="/" className="text-sm text-blue-500 underline">
              Volver al inicio
            </Link>
          </div>
        </div>
      </div>
    </section>
  )

}