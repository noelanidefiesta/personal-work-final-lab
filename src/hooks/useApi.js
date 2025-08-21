export function useApi(base = import.meta.env.VITE_API_URL || "http://localhost:3001") {
    async function get(path) {
        const r = await fetch(base + path);
        if (!r.ok) throw new Error("GET failed");
        return r.json();
    }
    async function post(path, body) {
        const r = await fetch(base + path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        if (!r.ok) throw new Error("POST failed");
        return r.json();
    }
    async function patch(path, body) {
        const r = await fetch(base + path, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        if (!r.ok) throw new Error("PATCH failed");
        return r.json();
    }
    async function del(path) {
        const r = await fetch(base + path, { method: "DELETE" });
        if (!r.ok) throw new Error("DELETE failed");
        return true;
    }
    return { get, post, patch, del };
}
