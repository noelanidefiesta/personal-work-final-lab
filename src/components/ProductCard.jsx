import { Link } from "react-router-dom";

export default function ProductCard({ p }) {
    return (
        <div className="card" data-testid="product-card">
            <img src={p.image} alt={p.name} />
            <div className="card-body">
                <strong>{p.name}</strong>
                <div>{p.description}</div>
                <div className="row">
                    <span>${Number(p.price).toFixed(2)}</span>
                    <span>•</span>
                    <span>{p.origin}</span>
                </div>
                <Link to={`/products/${p.id}`}>View</Link>
            </div>
        </div>
    );
}
