import { updateDB } from "../../utils/storage";

const STATUS = {
    new: "Yangi",
    accepted: "Qabul qilindi",
    preparing: "Tayyorlanmoqda",
    ready: "Tayyor",
    delivered: "Yetkazildi",
    cancelled: "Bekor qilindi",
};

const NEXT = {
    new: "accepted",
    accepted: "preparing",
    preparing: "ready",
    ready: "delivered",
};

export default function OverviewTab({ r, db, refresh }) {
    const reservations = db.reservations.filter((x) => x.restaurantId === r.id);
    const orders = db.orders.filter((x) => x.restaurantId === r.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const active = reservations.filter((x) => x.status !== "cancelled").length;
    const revenue = orders.filter((o) => o.status !== "cancelled").reduce((s, o) => s + o.total, 0);
    const pending = orders.filter((o) => !["delivered", "cancelled"].includes(o.status)).length;

    const changeStatus = (id, status) => {
        updateDB((data) => {
            const order = data.orders.find((item) => item.id === id);
            if (order) order.status = status;
        });
        refresh();
    };

    return (
        <>
            <div className="stats" style={{ marginTop: 18 }}>
                <div className="stat"><b>{r.tables.length}</b><span>Stollar</span></div>
                <div className="stat"><b>{r.menu.length}</b><span>Menyu</span></div>
                <div className="stat"><b>{active}</b><span>Faol bronlar</span></div>
                <div className="stat"><b>{orders.length}</b><span>Jami buyurtmalar</span></div>
                <div className="stat"><b>{pending}</b><span>Jarayondagi buyurtmalar</span></div>
                <div className="stat"><b>{revenue.toLocaleString()}</b><span>Buyurtmalar summasi (so'm)</span></div>
            </div>

            <h2 className="section-title">Buyurtmalarni boshqarish</h2>
            <ul className="list">
                {orders.length === 0 && <li>Hozircha buyurtma yo'q</li>}
                {orders.map((o) => (
                    <li key={o.id}>
                        <div style={{ flex: 1 }}>
                            <b>{o.type === "table" ? "Stol buyurtmasi" : "Yetkazib berish"}</b>
                            <p className="muted small">{o.items.map((i) => `${i.name} × ${i.qty}`).join(", ")}</p>
                            <p className="muted small">{o.customerName || "Mijoz"} {o.tableNumber ? `· Stol №${o.tableNumber}` : ""} {o.address ? `· ${o.address}` : ""}</p>
                            <span className={`badge ${o.status === "cancelled" ? "badge-red" : "badge-soft"}`}>{STATUS[o.status] || "Yangi"}</span>
                        </div>
                        <div style={{ textAlign: "right", minWidth: 130 }}>
                            <b>{o.total.toLocaleString()} so'm</b>
                            {NEXT[o.status || "new"] && (
                                <button style={{ display: "block", marginTop: 8, fontSize: 12 }} onClick={() => changeStatus(o.id, NEXT[o.status || "new"])}>
                                    {STATUS[NEXT[o.status || "new"]]}
                                </button>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
        </>
    );
}
