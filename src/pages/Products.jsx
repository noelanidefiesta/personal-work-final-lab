import { useId } from "react";
import { useProducts } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";

export default function Products() {
    const { filtered, loading, q, setQ, searchRef } = useProducts();
    const id = useId();
    return (
        <section>
            <h2>Records</h2>
            <div className="row" style={{ marginBottom: 12 }}>
                <label htmlFor={id}>Search</label>
                <input
                    id={id}
                    ref={searchRef}
                    data-testid="search-input"
                    value={q}
                    onChange={e => setQ(e.target.value)}
                    placeholder="Search by name, description, genre"
                />
            </div>
            {loading ? <p data-testid="loading">Loading...</p> : null}
            <div className="grid">
                {filtered.map(p => <ProductCard key={p.id} p={p} />)}
            </div>
        </section>
    );
}
