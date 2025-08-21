import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../App";

const sample = {
    store_info: [{ id: 1, name: "Needle & Groove Records", description: "Independent vinyl shop", phone_number: "555-5555" }],
    products: [{ id: 1, name: "Kind of Blue", description: "Miles Davis 1959 modal jazz classic", origin: "Jazz", price: 28.99, image: "", stock: 8 }]
};

describe("Routing", () => {
    beforeEach(() => {
        vi.spyOn(global, "fetch").mockImplementation((url) => {
            if (String(url).includes("/store_info")) return Promise.resolve({ ok: true, json: async () => sample.store_info });
            if (String(url).includes("/products")) return Promise.resolve({ ok: true, json: async () => sample.products });
            return Promise.resolve({ ok: true, json: async () => [] });
        });
    });
    afterEach(() => vi.restoreAllMocks());

    it("renders Home and Records routes", async () => {
        render(<BrowserRouter><App /></BrowserRouter>);
        expect(await screen.findByText(/Record Admin/i)).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /Records/i })).toBeInTheDocument();
    });
});
