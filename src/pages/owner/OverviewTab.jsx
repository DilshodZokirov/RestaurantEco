export default function OverviewTab({ r, db }) {
    const reservations = db.reservations.filter((x) => x.restaurantId === r.id);
    const orders = db.orders.filter((x) => x.restaurantId === r.id);
    const active = reservations.filter((x) => x.status !== "cancelled").length;
    const revenue = orders.reduce((s, o) => s + o.total, 0);

    return (
        <>
            <div className="stats" style={{ marginTop: 18 }}>
                <div className="stat"><b>{r.tables.length}</b><span>Stollar</span></div>
                <div className="stat"><b>{r.menu.length}</b><span>Menyu</span></div>
                <div className="stat"><b>{active}</b><span>Faol bronlar</span></div>
                <div className="stat"><b>{orders.length}</b><span>Buyurtmalar</span></div>
                <div className="stat"><b>{revenue.toLocaleString()}</b><span>Yetkazib berish tushumi (so'm)</span></div>
            </div>

            <h2 className="section-title">Yetkazib berish buyurtmalari</h2>
            <ul className="list">
                {orders.length === 0 && <li>Hozircha buyurtma yo'q</li>}
                {orders.map((o) => (
                    <li key={o.id}>
                        <span>{o.items.map((i) => `${i.name} x${i.qty}`).join(", ")} | {o.address} | {o.phone}</span>
                        <b>{o.total.toLocaleString()} so'm</b>
                    </li>
                ))}
            </ul>
        </>
    );
}