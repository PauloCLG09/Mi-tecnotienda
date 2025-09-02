"use client";

import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createOrder } from "@/services/createorder";
import { toast } from "react-toastify";

export default function CreateOrderButton() {
  const { cartItems, clearCart } = useCart();
  const { token, userId } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!token || !userId || cartItems.length === 0)  {
      toast.error("No se puede crear la orden. Verifica tu sesión y carrito.");
      return;
    }

    setLoading(true);

    try {
      const response = await createOrder(
        token,
        userId,
        cartItems.map(item => item.product.id)
      );

      toast.success("¡Orden creada exitosamente!");
      clearCart();

      router.push("/dashboard");
    } catch (error) {
      console.error("Error al crear orden:", error);
      toast.error("Hubo un error al crear la orden. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`w-full py-2 text-white rounded ${loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"}`}
    >
      {loading ? "Procesando..." : "Crear Orden"}
    </button>
  );
}
