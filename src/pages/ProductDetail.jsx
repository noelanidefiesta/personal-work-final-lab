import { useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { useProducts } from "../context/ProductsContext";

export default function ProductDetail() {
    const { id } = useParams();
    const { products, updatePrice, removeProduct } = useProducts();
    const navigate = useNavigate();

    const product = products.find((p) => String(p.id) === String(id));
    const [price, setPrice] = useState(product ? product.price : "");

    if (!product) {
        return (
            <section>
                <h2>Not Found</h2>
            </section>
        );
    }

    async function handleSave() {
        await updatePrice(product.id, price);
    }

    async function handleDelete() {
        await removeProduct(product.id);
        navigate("/products", { replace: true });
    }

    return (
        <section>
            <h2>{product.name}</h2>
            <div className="row">
                <img
                    src={product.image}
                    alt={product.name}
                    style={{ width: 240, height: 160, objectFit: "cover", borderRadius: 12 }}
                />
                <div>
                    <p>{product.description}</p>
                    <p>Origin: {product.origin}</p>
                    <p>Stock: {product.stock}</p>
                    <div className="row">
                        <input
                            data-testid="edit-price-input"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="Price"
                        />
                        <button data-testid="save-price-btn" onClick={handleSave}>Save Price</button>
                        <button data-testid="delete-btn" onClick={handleDelete}>Delete</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
