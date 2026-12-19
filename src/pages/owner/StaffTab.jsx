import { useState } from "react";
import { addStaff, removeStaff } from "../../utils/ownerApi";

const ROLES = { waiter: "Ofitsiant", chef: "Oshpaz", manager: "Menejer" };

export default function StaffTab({ r, refresh }) {
    const [form, setForm] = useState({ name: "", phone: "", password: "", role: "waiter" });
    const [err, setErr] = useState("");
    const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const add = async () => {
        try {
            await addStaff(r.id, form);
            setForm({ name: "", phone: "", password: "", role: "waiter" });
            setErr("");
            refresh();
        } catch (e) {
            setErr(e.message);
        }
    };

    return (
        <>
            <div className="box">
                <h2>Yangi xodim qo'shish</h2>
                <p className="muted small">Xodim shu telefon raqam va parol bilan tizimga kiradi.</p>
                <div className="form">
                    <input placeholder="Ism" value={form.name} onChange={set("name")} />
                    <input placeholder="Telefon" value={form.phone} onChange={set("phone")} />
                    <input type="password" placeholder="Parol" value={form.password} onChange={set("password")} />
                    <select value={form.role} onChange={set("role")}>
                        {Object.entries(ROLES).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                    </select>
                    <button onClick={add}>Qo'shish</button>
                </div>
                {err && <div className="alert">{err}</div>}
            </div>

            <ul className="list" style={{ marginTop: 18 }}>
                {r.staff.length === 0 && <li>Hozircha xodim yo'q</li>}
                {r.staff.map((s) => (
                    <li key={s.id}>
                        <span>{s.name} <span className="muted small">{s.phone}</span></span>
                        <span className="qty">
                            <span className="badge badge-soft">{ROLES[s.role]}</span>
                            <button className="btn-danger" onClick={() => { removeStaff(r.id, s.id); refresh(); }}>O'chirish</button>
                        </span>
                    </li>
                ))}
            </ul>
        </>
    );
}