'use client'

import { useEffect, useState } from "react";
import { IProduct } from "@/app/types";
import Card from "@/components/Card";
import { motion } from "framer-motion";

export default function ProductList() {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/api/products')
            .then((res) => res.json())
            .then((data) => {
                setProducts(data);
                setLoading(false);
            });
    },[]);

    if (loading) return<p>Cargando productos...</p>;

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
           {products.map((product) => (
            <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 * product.id }}
                >
                    <Card product={product} />
                </motion.div>
           ))}
        </div>
    );
}