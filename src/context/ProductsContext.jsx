import { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const ProductsCtx = createContext(null);

async function apiGet(path) {
    const res = await fetch(path);
    return res.json();
}
async function apiPost(path, body) {
    const res = await fetch(path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    return res.json().catch(() => ({}));
}
async function apiPatch(path, body) {
    const res = await fetch(path, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    return res.json().catch(() => ({}));
}
async function apiDelete(path) {
    await fetch(path, { method: "DELETE" });
}

export function useProducts() {
    return useContext(ProductsCtx);
}

export function ProductsProvider({ children }) {
    const [products, setProducts] = useState([]);
    const [store, setStore] = useState(null);
    const [loading, setLoading] = useState(true);
    const [q, setQ] = useState("");
    const searchRef = useRef(null);

    useEffect(() => {
        let active = true;
        (async () => {
            try {
                const [info, list] = await Promise.all([
                    apiGet("/store_info"),
                    apiGet("/products"),
                ]);
                if (!active) return;
                setStore(info?.[0] ?? null);
                setProducts(Array.isArray(list) ? list : []);
            } finally {
                setLoading(false);
            }
        })();
        return () => {
            active = false;
        };
    }, []);

    const filtered = useMemo(() => {
        const s = q.trim().toLowerCase();
        if (!s) return products;
        return products.filter((p) =>
            String(p.name ?? "").toLowerCase().includes(s) ||
            String(p.description ?? "").toLowerCase().includes(s) ||
            String(p.origin ?? "").toLowerCase().includes(s)
        );
    }, [q, products]);

    async function addProduct(p) {
        const created = await apiPost("/products", p);
        const safe = {
            ...p,
            ...created,
            price: Number(created.price ?? p.price ?? 0),
            stock: Number(created.stock ?? p.stock ?? 0),
        };
        setProducts((prev) => [...prev, safe]);
        return safe;
    }

    async function updatePrice(id, price) {
        const payload = { price: Number(price) };
        const saved = await apiPatch(`/products/${id}`, payload);
        const newPrice = Number(saved.price ?? payload.price);
        setProducts((prev) =>
            prev.map((p) => (p.id === id ? { ...p, price: newPrice } : p))
        );
        return { ...saved, price: newPrice };
    }

    async function removeProduct(id) {
        await apiDelete(`/products/${id}`);
        setProducts((prev) => prev.filter((p) => p.id !== id));
    }

    const value = useMemo(
        () => ({
            store,
            products,
            filtered,
            loading,
            q,
            setQ,
            searchRef,
            addProduct,
            updatePrice,
            removeProduct,
        }),
        [store, products, filtered, loading, q]
    );

    return <ProductsCtx.Provider value={value}>{children}</ProductsCtx.Provider>;
}
