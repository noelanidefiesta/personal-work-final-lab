import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../App";

describe("CRUD", () => {
    beforeEach(() => {
        vi.spyOn(global, "fetch")
            .mockImplementationOnce(() => Promise.resolve({ ok: true, json: async () => [{ id: 1, name: "Needle & Groove Records", description: "Independent vinyl shop", phone_number: "555-5555" }] }))
            .mockImplementationOnce(() => Promise.resolve({ ok: true, json: async () => [] }));
    });
    afterEach(() => vi.restoreAllMocks());

    it("creates a record, patches price, and deletes it", async () => {
        render(<BrowserRouter><App /></BrowserRouter>);

        vi.spyOn(global, "fetch")
            .mockResolvedValueOnce({ ok: true, json: async () => ({ id: 10, name: "Test Pressing", description: "Promo copy", origin: "Rock", price: 22, image: "", stock: 1 }) });

        fireEvent.click(screen.getByRole("link", { name: /Add Record/i }));
        fireEvent.change(await screen.findByTestId("name-input"), { target: { value: "Test Pressing" } });
        fireEvent.change(screen.getByTestId("description-input"), { target: { value: "Promo copy" } });
        fireEvent.change(screen.getByTestId("origin-input"), { target: { value: "Rock" } });
        fireEvent.change(screen.getByTestId("price-input"), { target: { value: "22" } });
        fireEvent.change(screen.getByTestId("image-input"), { target: { value: "" } });
        fireEvent.change(screen.getByTestId("stock-input"), { target: { value: "1" } });
        fireEvent.click(screen.getByTestId("submit-btn"));

        await waitFor(() => expect(global.fetch).toHaveBeenCalledTimes(3));
        expect(await screen.findByText(/Test Pressing/i)).toBeInTheDocument();

        vi.spyOn(global, "fetch").mockResolvedValueOnce({ ok: true, json: async () => ({ price: 25 }) });
        fireEvent.change(screen.getByTestId("edit-price-input"), { target: { value: "25" } });
        fireEvent.click(screen.getByTestId("save-price-btn"));

        await waitFor(() => expect(global.fetch).toHaveBeenCalled());
        expect(screen.getByDisplayValue("25")).toBeInTheDocument();

        vi.spyOn(global, "fetch").mockResolvedValueOnce({ ok: true, json: async () => ({}) });
        fireEvent.click(screen.getByTestId("delete-btn"));
        await waitFor(() => expect(screen.getByRole("heading", { name: /Records/i })).toBeInTheDocument());
    });
});
