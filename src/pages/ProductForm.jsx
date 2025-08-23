import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useProducts } from "../context/ProductsContext";

export default function ProductForm() {
    const { addProduct } = useProducts();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [origin, setOrigin] = useState("");
    const [price, setPrice] = useState("");
    const [image, setImage] = useState("");
    const [stock, setStock] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        const saved = await addProduct({
            name,
            description,
            origin,
            price: Number(price),
            image,
            stock: Number(stock),
        });
        navigate(`/products/${saved.id}`);
    }

    return (
        <section>
            <h2>Add Record</h2>
            <form
                onSubmit={handleSubmit}
                style={{ display: "grid", gap: 10, maxWidth: 520 }}
            >
                <input
                    data-testid="name-input"
                    placeholder="Title"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <textarea
                    data-testid="description-input"
                    placeholder="Notes"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <input
                    data-testid="origin-input"
                    placeholder="Genre"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                />
                <input
                    data-testid="price-input"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />
                <input
                    data-testid="image-input"
                    placeholder="Cover image URL"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                />
                <input
                    data-testid="stock-input"
                    placeholder="Stock"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                />
                <button data-testid="submit-btn" type="submit" disabled={!name || !price}>
                    Create
                </button>
            </form>
        </section>
    );
}
