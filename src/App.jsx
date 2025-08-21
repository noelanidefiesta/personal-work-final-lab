import { Routes, Route } from "react-router-dom";
import { ProductsProvider } from "./context/ProductsContext";
import NavBar from "./components/NavBar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import ProductForm from "./pages/ProductForm";

export default function App() {
    return (
        <ProductsProvider>
            <NavBar />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/new" element={<ProductForm />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="*" element={<div>Not Found</div>} />
                </Routes>
            </main>
        </ProductsProvider>
    );
}
