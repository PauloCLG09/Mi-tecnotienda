"use client";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import CreateOrderButton from "@/app/cart/create-order-button";

export default function CartPage() {
  const { isAuthenticated } = useAuth();
  const { cartItems, removeFromCart } = useCart();
  const router = useRouter();

  const [checkingAuth, setCheckingAuth] = useState(true);
  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    } else {
      setCheckingAuth(false);
    }
  }, [isAuthenticated, router]);
  
  //si el usuario compra mas de 5 productos , este sera destacado
  if (checkingAuth) return null;

  
  return (
    <section className="px-6 py-12 mx-auto max-w-7xl">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">Carrito de compras</h1>

      {
      cartItems.length >= 5 && (
        <div > 
        CLIENTE DESTACADO
        </div>
)}


      {cartItems.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            {cartItems.map((item) => (
              <div key={item.product.id} className="flex items-center gap-4 p-4 bg-white rounded shadow">
                <div className="w-24 h-24 bg-gray-100 rounded overflow-hidden">
                  {item.product.image && (
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="object-cover w-full h-full"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.product.name}</h2>
                  <p className="text-sm text-gray-600">{item.product.description}</p>
                  <p className="text-sm">Cantidad: {item.quantity}</p>
                </div>
                <p className="font-semibold text-blue-600">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => removeFromCart(item.product.id)}
                  className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700"
                >
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="p-6 space-y-4 bg-white rounded shadow">
            <h2 className="text-xl font-bold">Resumen</h2>
            <div className="flex justify-between">
              <span>Total:</span>
              <span className="font-bold">
                ${cartItems
                  .reduce((acc, item) => acc + item.product.price * item.quantity, 0)
                  .toFixed(2)}
              </span>
            </div>

            <CreateOrderButton />
          </div>
        </div>
      )}
    </section>
  );
}
