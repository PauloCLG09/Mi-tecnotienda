"use client";

import Link from "next/link";
import { routes } from "@/routes";
import { useAuth } from "@/context/AuthContext";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";



export default function NavBar() {
  const { isAuthenticated, logout } = useAuth();
  const { cartItems } = useCart();
  const router = useRouter();
  const { clearCart } = useCart();


  const totalQuantity = cartItems.reduce((acc, item) => acc + item.quantity, 0);


  const handleLogout = () => {
    clearCart()
    logout();
    router.push("/login");
  };

  return (
    <nav className="flex gap-4 px-6 py-4 text-white bg-blue-600 shadow-md">
      <div className="flex items-center justify-between w-full mx-auto max-w-7xl">
        <Link href={routes.home} className="text-xl font-bold">
          Mi TecnoTienda
        </Link>
      

        <div className="hidden space-x-6 md:flex items-center">
          <Link href={routes.cart} className="relative transition hover:text-gray-200">
            <ShoppingCart className="w-6 h-6" />
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-red-600 text-xs font-bold text-white">
                {totalQuantity}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              <Link href="/dashboard" className="hover:underline">
                Mi Cuenta
              </Link>
  
              <button onClick={handleLogout} className="hover:underline text-red-300">
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:underline">
                Iniciar Sesión
              </Link>
              <Link href="/register" className="hover:underline">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
