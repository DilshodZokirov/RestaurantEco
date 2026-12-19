import { useState } from "react";
import { addTable, changeSeats, deleteTable } from "../../utils/ownerApi";

export default function TablesTab({ r, refresh }) {
    const [number, setNumber] = useState(r.tables.length + 1);
    const [seats, setSeats] = useState(4);
    const [err, setErr] = useState("");

    const run = (fn) => {
        try { fn(); setErr(""); refresh(); } catch (e) { setErr(e.message); }
    };

    const add = () => run(() => {
        addTable(r.id, { number: Number(number), seats: Number(seats) });
        setNumber(Number(number) + 1);
    });

    return (
        <>
            <div className="box">
                <h2>Yangi stol qo'shish</h2>
                <div className="form">
                    <input type="number" min="1" placeholder="Stol raqami" value={number} onChange={(e) => setNumber(e.target.value)} />
                    <input type="number" min="1" placeholder="Necha kishilik" value={seats} onChange={(e) => setSeats(e.target.value)} />
                    <button onClick={add}>Qo'shish</button>
                </div>
                {err && <div className="alert">{err}</div>}
            </div>

            <div className="grid" style={{ marginTop: 18 }}>
                {r.tables.map((t) => (
                    <div key={t.id} className="card table-card">
                        <h3>Stol №{t.number}</h3>
                        <div className="qty">
                            <button onClick={() => run(() => changeSeats(r.id, t.id, -1))}>-</button>
                            <b>{t.seats} kishilik</b>
                            <button onClick={() => run(() => changeSeats(r.id, t.id, 1))}>+</button>
                        </div>
                        <p className="small muted" style={{ marginTop: 8 }}>
                            <a href={`/menu/${r.id}/${t.number}`} target="_blank" rel="noreferrer">QR menyu havolasi</a>
                        </p>
                        <button className="btn-danger" style={{ marginTop: 8 }} onClick={() => run(() => deleteTable(r.id, t.id))}>
                            O'chirish
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}