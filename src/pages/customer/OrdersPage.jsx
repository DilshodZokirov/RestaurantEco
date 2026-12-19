import { useMemo, useState } from "react";
import { loadDB } from "../../utils/storage";
import { useAuth } from "../../context/AuthContext";

const LABEL = {
    new: "Yangi buyurtma",
    accepted: "Restoran tasdiqladi",
    preparing: "Tayyorlanmoqda",
    ready: "Tayyor",
    delivered: "Yetkazildi",
    cancelled: "Bekor qilindi",
};

export default function OrdersPage() {
    const { user } = useAuth();
    const [version, setVersion] = useState(0);
    const orders = useMemo(() => {
        const db = loadDB();
        return db.orders.filter((order) => order.customerId === user?.id)
            .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }, [user, version]);

    return (
        <main className="container">
            <h1 className="page-title">Buyurtmalarim</h1>
            <p className="muted">Buyurtmalaringiz holatini shu yerdan kuzatib boring.</p>
            <button style={{ margin: "14px 0" }} onClick={() => setVersion((v) => v + 1)}>Holatni yangilash</button>
            {orders.length === 0 ? (
                <div className="box">
                    <h3>Hozircha buyurtma yo'q</h3>
                    <p className="muted">Restorandan taom buyurtma qilganingizdan so'ng, buyurtmangiz shu yerda ko'rinadi.</p>
                </div>
            ) : (
                <div style={{ display: "grid", gap: 14 }}>
                    {orders.map((order) => (
                        <article className="box" key={order.id}>
                            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                                <div>
                                    <h3>Buyurtma #{String(order.id).slice(-6)}</h3>
                                    <p className="muted small">{new Date(order.createdAt).toLocaleString("uz-UZ")}</p>
                                </div>
                                <span className={`badge ${order.status === "cancelled" ? "badge-red" : "badge-soft"}`}>
                                    {LABEL[order.status] || "Yangi"}
                                </span>
                            </div>
                            <ul style={{ listStyle: "none", margin: "14px 0" }}>
                                {order.items.map((item) => (
                                    <li key={item.id} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                                        <span>{item.name} × {item.qty}</span>
                                        <b>{(item.price * item.qty).toLocaleString()} so'm</b>
                                    </li>
                                ))}
                            </ul>
                            <div style={{ borderTop: "1px solid #e8eee9", paddingTop: 12, display: "flex", justifyContent: "space-between" }}>
                                <b>Jami</b><b>{order.total.toLocaleString()} so'm</b>
                            </div>
                        </article>
                    ))}
                </div>
            )}
        </main>
    );
}
