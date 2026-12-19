import { setReservationStatus } from "../../utils/ownerApi";

const LABEL = { active: "Kutilmoqda", confirmed: "Tasdiqlangan", cancelled: "Bekor qilingan" };

export default function ReservationsTab({ r, db, refresh }) {
    const list = db.reservations
        .filter((x) => x.restaurantId === r.id)
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));

    const change = (id, status) => {
        setReservationStatus(id, status);
        refresh();
    };

    return (
        <ul className="list" style={{ marginTop: 18 }}>
            {list.length === 0 && <li>Hozircha bron yo'q</li>}
            {list.map((x) => (
                <li key={x.id}>
                    <span>
                        <b>Stol №{r.tables.find((t) => t.id === x.tableId)?.number}</b> | {x.date} {x.time} | {x.guests} kishi
                        <br /><span className="muted small">{x.customerName}, {x.phone}</span>
                    </span>
                    <span className="qty">
                        <span className={`badge ${x.status === "cancelled" ? "badge-red" : x.status === "active" ? "badge-soft" : ""}`}>
                            {LABEL[x.status]}
                        </span>
                        {x.status === "active" && <button onClick={() => change(x.id, "confirmed")}>Tasdiqlash</button>}
                        {x.status !== "cancelled" && <button className="btn-danger" onClick={() => change(x.id, "cancelled")}>Bekor</button>}
                    </span>
                </li>
            ))}
        </ul>
    );
}