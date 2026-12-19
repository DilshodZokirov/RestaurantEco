import { useState } from "react";
import { updateDB } from "../utils/storage";
import { useAuth } from "../context/AuthContext";

export default function DeliveryCart({ restaurant }) {
    const { user } = useAuth();
    const [cart, setCart] = useState({});
    const [address, setAddress] = useState("");
    const [phone, setPhone] = useState("");
    const [msg, setMsg] = useState("");

    const change = (id, d) =>
        setCart((c) => {
            const q = (c[id] || 0) + d;
            const n = { ...c };
            if (q <= 0) delete n[id]; else n[id] = q;
            return n;
        });

    const items = restaurant.menu.filter((m) => cart[m.id]);
    const total = items.reduce((s, m) => s + m.price * cart[m.id], 0);

    const order = () => {
        if (!items.length) return setMsg("Savat bo'sh");
        if (!address.trim() || !phone.trim()) return setMsg("Manzil va telefonni kiriting");
        updateDB((db) => {
            db.orders.push({
                id: Date.now(),
                restaurantId: restaurant.id,
                customerId: user?.id,
                customerName: user?.name || "Mehmon",
                type: "delivery",
                items: items.map((m) => ({ id: m.id, name: m.name, price: m.price, qty: cart[m.id] })),
                total, address: address.trim(), phone: phone.trim(),
                status: "new",
                createdAt: new Date().toISOString(),
            });
        });
        setCart({});
        setMsg("✅ Buyurtma qabul qilindi");
    };

    return (
        <div className="box">
            <h2>Yetkazib berish</h2>
            <ul className="list">
                {restaurant.menu.map((m) => (
                    <li key={m.id}>
                        <span>{m.name} - {m.price.toLocaleString()} so'm</span>
                        <span className="qty">
                            <button onClick={() => change(m.id, -1)}>-</button>
                            <b>{cart[m.id] || 0}</b>
                            <button onClick={() => change(m.id, 1)}>+</button>
                        </span>
                    </li>
                ))}
            </ul>
            <h3>Jami: {total.toLocaleString()} so'm</h3>
            <div className="form">
                <input placeholder="Manzil" value={address} onChange={(e) => setAddress(e.target.value)} />
                <input placeholder="Telefon" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <button onClick={order}>Buyurtma berish</button>
            </div>
            {msg && <p className="msg">{msg}</p>}
        </div>
    );
}
