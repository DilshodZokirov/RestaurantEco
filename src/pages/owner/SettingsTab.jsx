import { useState } from "react";
import { updateRestaurant } from "../../utils/ownerApi";

export default function SettingsTab({ r, refresh }) {
    const [form, setForm] = useState({
        name: r.name, address: r.address, workHours: r.workHours, phone: r.phone || "",
    });
    const [msg, setMsg] = useState("");
    const [err, setErr] = useState("");
    const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const save = () => {
        try {
            updateRestaurant(r.id, form);
            setErr(""); setMsg("✅ Saqlandi"); refresh();
        } catch (e) {
            setMsg(""); setErr(e.message);
        }
    };

    return (
        <div className="box">
            <h2>Restoran ma'lumotlari</h2>
            <div className="form">
                <input placeholder="Nomi" value={form.name} onChange={set("name")} />
                <input placeholder="Manzil" value={form.address} onChange={set("address")} />
                <input placeholder="Ish vaqti (10:00 - 23:00)" value={form.workHours} onChange={set("workHours")} />
                <input placeholder="Telefon" value={form.phone} onChange={set("phone")} />
                <button onClick={save}>Saqlash</button>
            </div>
            {msg && <p className="msg">{msg}</p>}
            {err && <div className="alert">{err}</div>}
        </div>
    );
}