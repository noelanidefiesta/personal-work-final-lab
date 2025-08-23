import { Link, Routes, Route } from "react-router-dom";
import { ProductsProvider } from "./context/ProductsContext"; // <-- import provider
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import ProductForm from "./pages/ProductForm";

export default function App() {
    return (
        <ProductsProvider>
            <nav>
                <Link to="/">Home</Link>
                <Link to="/products">Records</Link>
                <Link to="/products/new">Add Record</Link>
            </nav>

            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/new" element={<ProductForm />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                </Routes>
            </main>
        </ProductsProvider>
    );
}
