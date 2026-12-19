import { updateDB } from "./storage";
import { hash } from "./auth";

const find = (db, id) => db.restaurants.find((r) => r.id === id);

export function addTable(rid, { number, seats }) {
    if (!number || number < 1 || !seats || seats < 1) throw new Error("Stol raqami va sig'imini to'g'ri kiriting");
    updateDB((db) => {
        const r = find(db, rid);
        if (r.tables.some((t) => t.number === number)) throw new Error("Bunday raqamli stol mavjud");
        r.tables.push({ id: Date.now(), number, seats, status: "free" });
        r.tables.sort((a, b) => a.number - b.number);
    });
}

export function changeSeats(rid, tid, delta) {
    updateDB((db) => {
        const t = find(db, rid).tables.find((x) => x.id === tid);
        t.seats = Math.max(1, t.seats + delta);
    });
}

export function deleteTable(rid, tid) {
    updateDB((db) => {
        if (db.reservations.some((x) => x.tableId === tid && x.restaurantId === rid && x.status !== "cancelled")) {
            throw new Error("Bu stolda faol bronlar bor. Avval ularni bekor qiling");
        }
        const r = find(db, rid);
        r.tables = r.tables.filter((t) => t.id !== tid);
    });
}

export function saveMenuItem(rid, item) {
    const price = Number(item.price);
    if (!item.name.trim() || !price || price < 0) throw new Error("Taom nomi va narxini kiriting");
    updateDB((db) => {
        const r = find(db, rid);
        const data = {
            name: item.name.trim(),
            price,
            category: item.category.trim() || "Boshqa",
            description: item.description.trim(),
            image: item.image.trim(),
        };
        if (item.id) {
            const i = r.menu.findIndex((m) => m.id === item.id);
            r.menu[i] = { ...r.menu[i], ...data };
        } else {
            r.menu.push({ id: Date.now(), ...data });
        }
    });
}

export function deleteMenuItem(rid, mid) {
    updateDB((db) => {
        const r = find(db, rid);
        r.menu = r.menu.filter((m) => m.id !== mid);
    });
}

export function updateRestaurant(rid, patch) {
    if (!patch.name.trim()) throw new Error("Restoran nomi bo'sh bo'lmasligi kerak");
    updateDB((db) => Object.assign(find(db, rid), patch));
}

export function setReservationStatus(id, status) {
    updateDB((db) => {
        db.reservations.find((x) => x.id === id).status = status;
    });
}

export async function addStaff(rid, { name, phone, password, role }) {
    if (!name.trim() || !phone.trim()) throw new Error("Ism va telefonni kiriting");
    if (password.length < 6) throw new Error("Parol kamida 6 ta belgi bo'lishi kerak");
    const passwordHash = await hash(password);
    const cleanPhone = phone.replace(/\s/g, "");
    updateDB((db) => {
        if (db.users.some((u) => u.phone === cleanPhone)) throw new Error("Bu telefon raqam band");
        const userId = Date.now();
        db.users.push({
            id: userId, name: name.trim(), phone: cleanPhone, passwordHash,
            role: "staff", staffRole: role, restaurantId: rid,
        });
        find(db, rid).staff.push({ id: userId + 1, userId, name: name.trim(), phone: cleanPhone, role });
    });
}

export function removeStaff(rid, staffId) {
    updateDB((db) => {
        const r = find(db, rid);
        const s = r.staff.find((x) => x.id === staffId);
        if (!s) return;
        r.staff = r.staff.filter((x) => x.id !== staffId);
        if (s.userId) db.users = db.users.filter((u) => u.id !== s.userId);
    });
}