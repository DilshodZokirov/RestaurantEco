import { useState } from "react";
import { loadDB, updateDB } from "../utils/storage";
import { findFreeTables, isTableFree } from "../utils/booking";

export default function BookingForm({ restaurant }) {
    const today = new Date().toISOString().slice(0, 10);
    const [date, setDate] = useState(today);
    const [time, setTime] = useState("19:00");
    const [guests, setGuests] = useState(2);
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [free, setFree] = useState(null);
    const [msg, setMsg] = useState("");

    const search = () => {
        setMsg("");
        setFree(findFreeTables(loadDB(), restaurant, date, time, guests));
    };

    const book = (table) => {
        if (!name.trim() || !phone.trim()) {
            setMsg("Ism va telefon raqamini kiriting");
            return;
        }
        let ok = false;
        updateDB((db) => {
            if (isTableFree(db, restaurant.id, table.id, date, time)) {
                db.reservations.push({
                    id: Date.now(),
                    restaurantId: restaurant.id,
                    tableId: table.id,
                    date, time, guests,
                    customerName: name,
                    phone,
                    status: "active",
                });
                ok = true;
            }
        });
        if (ok) {
            setMsg(`✅ Stol №${table.number} ${date} kuni ${time} ga bron qilindi`);
            setFree(null);
        } else {
            setMsg("Bu stol band bo'lib qoldi, qayta qidiring");
            search();
        }
    };

    return (
        <div className="box">
            <h2>Stol bron qilish</h2>
            <div className="form">
                <input type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
                <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                <input type="number" min="1" max="30" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
                <input placeholder="Ismingiz" value={name} onChange={(e) => setName(e.target.value)} />
                <input placeholder="Telefon" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <button onClick={search}>Bo'sh stollarni qidirish</button>
            </div>
            {msg && <p className="msg">{msg}</p>}
            {free && free.length === 0 && <p>Bu vaqtga bo'sh stol yo'q</p>}
            {free && free.length > 0 && (
                <div className="grid">
                    {free.map((t) => (
                        <div key={t.id} className="card">
                            <h3>Stol №{t.number}</h3>
                            <p>{t.seats} kishilik</p>
                            <button onClick={() => book(t)}>Bron qilish</button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}