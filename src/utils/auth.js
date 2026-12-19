import { loadDB, updateDB } from "./storage";

const SESSION = "yd-session";

export async function hash(text) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const publicUser = ({ passwordHash, ...rest }) => rest;

export function getSessionUser() {
    const id = Number(localStorage.getItem(SESSION));
    if (!id) return null;
    const u = loadDB().users.find((x) => x.id === id);
    return u ? publicUser(u) : null;
}

export async function registerUser({ name, phone, password, role, restaurantName }) {
    if (!name.trim() || !phone.trim()) throw new Error("Barcha maydonlarni to'ldiring");
    if (password.length < 6) throw new Error("Parol kamida 6 ta belgi bo'lishi kerak");
    if (role === "owner" && !restaurantName.trim()) throw new Error("Restoran nomini kiriting");

    const passwordHash = await hash(password);
    const cleanPhone = phone.replace(/\s/g, "");
    let created;

    updateDB((db) => {
        if (db.users.some((u) => u.phone === cleanPhone)) {
            throw new Error("Bu telefon raqam allaqachon ro'yxatdan o'tgan");
        }
        created = { id: Date.now(), name: name.trim(), phone: cleanPhone, passwordHash, role };
        db.users.push(created);

        if (role === "owner") {
            db.restaurants.push({
                id: Date.now() + 1,
                ownerId: created.id,
                name: restaurantName.trim(),
                address: "Manzil kiritilmagan",
                rating: 0,
                workHours: "10:00 - 23:00",
                tables: [
                    { id: 1, number: 1, seats: 2, status: "free" },
                    { id: 2, number: 2, seats: 4, status: "free" },
                    { id: 3, number: 3, seats: 6, status: "free" },
                    { id: 4, number: 4, seats: 8, status: "free" },
                ],
                menu: [
                    { id: 1, name: "Qiyma shashlik", price: 15000, category: "Shashlik", description: "Mol go'shtidan, ko'mirda pishirilgan" },
                    { id: 2, name: "Choy", price: 5000, category: "Ichimlik", description: "Qora yoki ko'k choy" },
                ],
                staff: [],
            });
        }
    });

    localStorage.setItem(SESSION, String(created.id));
    return publicUser(created);
}

export async function loginUser({ phone, password }) {
    const passwordHash = await hash(password);
    const cleanPhone = phone.replace(/\s/g, "");
    const u = loadDB().users.find((x) => x.phone === cleanPhone && x.passwordHash === passwordHash);
    if (!u) throw new Error("Telefon yoki parol noto'g'ri");
    localStorage.setItem(SESSION, String(u.id));
    return publicUser(u);
}

export function logoutUser() {
    localStorage.removeItem(SESSION);
}