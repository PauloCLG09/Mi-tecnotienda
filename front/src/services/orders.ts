"use server"

import { axiosApiBack } from ".";


export const postOrders = async (token: string, body: any) => {

    try {
        const res = await axiosApiBack.post("/orders", body, {
            headers: {

                Authorization: token,
            },
        });

        if (!res.data) {
            console.warn("Order not created", res.data);
            return {
                message: "Order not created",
                error: res?.data || "ocurrio un error"
            };
        }
        return res.data;
    } catch (e) {
        if (e instanceof Error) {
            console.warn("Error fetching product list", e?.message);

            return {
                message: "Order not created",
                error: e?.message || "ocurrio un error",
            };
        }
        return null
    }
}

export const getUserOrders = async (token: string) => {
   try{
    const res = await axiosApiBack.get("/users/orders", {
        headers: {
            Authorization:  token,
        }
    });

    return res.data;
   } catch (error) {
    console.error ("Error al obtener las órdenes", error);
    return[];
   }
}