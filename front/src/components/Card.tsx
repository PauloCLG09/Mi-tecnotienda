"use client";
import { IProduct } from "@/app/types";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

type CardProps = {
  product: IProduct;
};

export default function Card({ product }: CardProps) {
  const { isAuthenticated } = useAuth();
  const { addToCart, removeFromCart, cartItems } = useCart();
  const router = useRouter();

  const [added, setAdded] = useState(false);

  useEffect(() => {
    setAdded(cartItems.some(item => item.product.id === product.id));
  }, [cartItems, product.id]);

  const handleAddOrRemove = () => {
    if (!isAuthenticated) {
      toast.error("Debes iniciar sesión para agregar productos al carrito");
      router.push("/login");
      return;
    }

    if (added) {
      removeFromCart(product.id);
    } else {
      addToCart(product);
    }
    setAdded(!added);
  };

  return (
    <div className="p-4 transition border rounded shadow hover:shadow-lg bg-gray-100">
      <Link href={`/products/${product.id}`} className="block">
        <motion.div
          className="relative w-full h-48 mb-4 rounded overflow-hidden"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 768px) 600px, 100vw"
            className="object-contain"
          />
        </motion.div>

        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-sm text-gray-600">{product.description}</p>
        <p className="mt-2 font-bold text-green-600">${product.price}</p>
        <p className="mt-1 text-xs text-gray-500">{product.category?.name}</p>
      </Link>

      <button
        onClick={handleAddOrRemove}
        disabled={added}
        className={`w-full px-4 py-2 mt-3 font-medium text-white transition rounded ${added
            ? "bg-green-500 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700"
          }`}
      >
        {added ? "Producto añadido" : "Agregar al Carrito"}
      </button>
    </div>
  );
}
