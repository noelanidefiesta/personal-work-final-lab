import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useApi } from "../hooks/useApi";

const ProductsCtx = createContext(null);

export function useProducts() {
    return useContext(ProductsCtx);
}

export function ProductsProvider({ children }) {
    const api = useApi();
    const [products, setProducts] = useState([]);
    const [store, setStore] = useState(null);
    const [loading, setLoading] = useState(true);
    const [q, setQ] = useState("");
    const searchRef = useRef(null);

    useEffect(() => {
        let active = true;
        async function load() {
            try {
                const [info, list] = await Promise.all([api.get("/store_info"), api.get("/products")]);
                if (!active) return;
                setStore(info[0] || null);
                setProducts(list);
            } finally {
                setLoading(false);
            }
        }
        load();
        return () => { active = false; };
    }, []);

    const filtered = useMemo(() => {
        const s = q.trim().toLowerCase();
        if (!s) return products;
        return products.filter(p =>
            String(p.name || "").toLowerCase().includes(s) ||
            String(p.description || "").toLowerCase().includes(s) ||
            String(p.origin || "").toLowerCase().includes(s)
        );
    }, [q, products]);

    async function addProduct(p) {
        const saved = await api.post("/products", p);
        setProducts(prev => [...prev, saved]);
        return saved;
    }

    async function updatePrice(id, price) {
        const saved = await api.patch(`/products/${id}`, { price: Number(price) });
        setProducts(prev => prev.map(p => (p.id === id ? { ...p, price: saved.price } : p)));
        return saved;
    }

    async function removeProduct(id) {
        await api.del(`/products/${id}`);
        setProducts(prev => prev.filter(p => p.id !== id));
    }

    const value = useMemo(
        () => ({ store, products, filtered, loading, q, setQ, searchRef, addProduct, updatePrice, removeProduct }),
        [store, products, filtered, loading, q]
    );

    return <ProductsCtx.Provider value={value}>{children}</ProductsCtx.Provider>;
}
