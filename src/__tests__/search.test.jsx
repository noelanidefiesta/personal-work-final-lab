import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../App";

const sample = {
    store_info: [{ id: 1, name: "Needle & Groove Records", description: "Independent vinyl shop", phone_number: "555-5555" }],
    products: [
        { id: 1, name: "Kind of Blue", description: "Miles Davis 1959 modal jazz classic", origin: "Jazz", price: 28.99, image: "", stock: 8 },
        { id: 2, name: "Abbey Road", description: "The Beatles 1969 studio album", origin: "Rock", price: 24.99, image: "", stock: 5 }
    ]
};

describe("Search", () => {
    beforeEach(() => {
        vi.spyOn(global, "fetch").mockImplementation((url) => {
            if (String(url).includes("/store_info")) return Promise.resolve({ ok: true, json: async () => sample.store_info });
            if (String(url).includes("/products")) return Promise.resolve({ ok: true, json: async () => sample.products });
            return Promise.resolve({ ok: true, json: async () => [] });
        });
    });
    afterEach(() => vi.restoreAllMocks());

    it("filters records by query", async () => {
        render(<BrowserRouter><App /></BrowserRouter>);
        fireEvent.click(screen.getByRole("link", { name: /Records/i }));
        const input = await screen.findByTestId("search-input");
        fireEvent.change(input, { target: { value: "abbey" } });
        const cards = await screen.findAllByTestId("product-card");
        expect(cards.length).toBe(1);
        expect(screen.getByText(/Abbey Road/i)).toBeInTheDocument();
    });
});
