import { useProducts } from "../context/ProductsContext";

export default function Home() {
    const { store } = useProducts();
    return (
        <section>
            <h1>Record Admin</h1>
            <p>Manage vinyl records for your shop.</p>
            {store ? (
                <div className="row" style={{ marginTop: 8 }}>
                    <strong>{store.name}</strong>
                    <span>{store.description}</span>
                    <span>{store.phone_number}</span>
                </div>
            ) : null}
        </section>
    );
}
