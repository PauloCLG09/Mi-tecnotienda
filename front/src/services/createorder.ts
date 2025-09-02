import { toast } from "react-toastify";

const APIURL = process.env.NEXT_PUBLIC_API_URL
 
export async function createOrder(token: string, userId:number, products: number[]) {

    try {
        const response = await fetch(`${APIURL}/orders`, {
            method: "POST",
            headers: {"Content-Type": "application/json",

                Authorization: token,
 
            },
            body: JSON.stringify({
                userId,
                products
            })
        })
        
        if(response.ok) {
            alert("La compra fue realizada con exito")
            return response.json();
        } else {
            alert("Fallo al registrar la compra")

            throw new Error("Fallo el servidor al registrar la compra")
        }
    } catch (error: any) {
        throw new Error(error)
    }
};

















































// "use client";
// import { useCart } from "@/context/CartContext";
// import { useAuth } from "@/context/AuthContext";
// import { useRouter } from "next/navigation";
// import { useState } from "react";

// export default function CreateOrderButton() {
//   const { cartItems, clearCart } = useCart();
//   const { token, userId } = useAuth();
//   const router = useRouter();

//   const [processingCheckout, setProcessingCheckout] = useState(false);

//   const handleCheckout = async () => {
//     if (!token || !userId || cartItems.length === 0) return;

//     setProcessingCheckout(true);

//     try {
//       const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${token}`,
//         },
//         body: JSON.stringify({
//           userId,
//           products: cartItems.map((item) => item.id),
//         }),
//       });

//       if (res.ok) {
//         clearCart();
//         router.push("/orders");
//       }
//     } catch (error) {
//       console.error("Error al crear orden:", error);
//     } finally {
//       setProcessingCheckout(false);
//     }
//   };

//   return (
//     <button
//       onClick={handleCheckout}
//       disabled={processingCheckout}
//       className={`w-full py-2 text-white rounded transition ${processingCheckout ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
//         }`}
//     >
//       {processingCheckout ? "Procesando..." : "Crear Orden"}
//     </button>
//   );
// }
