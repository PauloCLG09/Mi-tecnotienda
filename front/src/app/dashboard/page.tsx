"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getUserOrders } from "@/services/orders";
import { motion } from "framer-motion";

type User = {
  name: string;
  email: string;
  address: string;
  phone: string;
};

type Product = {
  id: number;
  name: string;
  price: number;
};

type Order = {
  id: number;
  status: string;
  date: string;
  products: Product[];
};

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token || !storedUser) {
      router.push("/login");
      return;
    }

    try {
      const parsedUser: User = JSON.parse(storedUser);
      setUser(parsedUser);

      const fetchOrders = async () => {
        try {
          const data = await getUserOrders(token);
          setOrders(data);
        } catch (err) {
          console.error("Error al obtener órdenes:", err);
        } finally {
          setLoadingOrders(false);
        }
      };

      fetchOrders();
    } catch (err) {
      console.error("Error al parsear los datos de usuario:", err);
      router.push("/login");
    }
  }, []);

  return (
    <section className="max-w-5xl px-6 py-12 mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold text-gray-800">Dashboard del Usuario</h1>
        <p className="text-lg text-gray-600 mt-2">Aquí puedes ver y gestionar tu cuenta.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        
        <motion.div
          className="p-6 bg-white rounded-lg shadow-md border border-gray-200"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-xl font-semibold">Mis pedidos</h2>
          {loadingOrders ? (
            <p className="text-sm text-gray-500">Cargando tus pedidos...</p>
          ) : orders.length === 0 ? (
            <p className="text-sm text-gray-500">Aún no has realizado compras.</p>
          ) : (
            <ul className="space-y-2 max-h-64 overflow-y-auto pr-2">
              {orders.map((order) => (
                <li key={order.id} className="p-3 bg-gray-50 rounded border">
                  <p className="text-sm font-medium">
                    Orden #{order.id} - {order.status}
                  </p>
                  <p className="text-xs text-gray-600">
                    Fecha: {new Date(order.date).toLocaleDateString()}
                  </p>
                  <ul className="ml-4 mt-1 text-xs list-disc">
                    {order.products.map((product) => (
                      <li key={product.id}>
                        {product.name} - ${product.price}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </motion.div>

       
        <motion.div
          className="p-6 bg-white rounded-lg shadow-md border border-gray-200"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="mb-4 text-xl font-semibold">Mi perfil</h2>
          {user ? (
            <div className="space-y-3 text-sm text-gray-700">
              <p>
                <strong>Nombre:</strong> {user.name}
              </p>
              <p>
                <strong>Correo:</strong> {user.email}
              </p>
              <p>
                <strong>Dirección:</strong> {user.address}
              </p>
              <p>
                <strong>Teléfono:</strong> {user.phone}
              </p>
            </div>
          ) : (
            <p>No se encontró información del usuario.</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
