import { useState } from "react";
import { saveMenuItem, deleteMenuItem } from "../../utils/ownerApi";

const empty = { id: null, name: "", price: "", category: "", description: "", image: "" };

export default function MenuTab({ r, refresh }) {
    const [form, setForm] = useState(empty);
    const [err, setErr] = useState("");
    const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const run = (fn) => {
        try { fn(); setErr(""); refresh(); } catch (e) { setErr(e.message); }
    };

    const save = () => run(() => {
        saveMenuItem(r.id, form);
        setForm(empty);
    });

    const categories = [...new Set(r.menu.map((m) => m.category))];

    return (
        <>
            <div className="box">
                <h2>{form.id ? "Taomni tahrirlash" : "Yangi taom qo'shish"}</h2>
                <div className="form">
                    <input placeholder="Taom nomi" value={form.name} onChange={set("name")} />
                    <input type="number" placeholder="Narxi (so'm)" value={form.price} onChange={set("price")} />
                    <input placeholder="Kategoriya" list="cats" value={form.category} onChange={set("category")} />
                    <datalist id="cats">{categories.map((c) => <option key={c} value={c} />)}</datalist>
                    <input placeholder="Tavsif" value={form.description} onChange={set("description")} />
                    <input placeholder="Rasm havolasi (ixtiyoriy)" value={form.image} onChange={set("image")} />
                    <button onClick={save}>{form.id ? "Saqlash" : "Qo'shish"}</button>
                    {form.id && <button className="btn-gray" onClick={() => setForm(empty)}>Bekor qilish</button>}
                </div>
                {err && <div className="alert">{err}</div>}
            </div>

            {categories.map((c) => (
                <div key={c}>
                    <h2 className="section-title">{c}</h2>
                    <ul className="list">
                        {r.menu.filter((m) => m.category === c).map((m) => (
                            <li key={m.id}>
                                <span><b>{m.name}</b><br /><span className="muted small">{m.description}</span></span>
                                <span className="qty">
                                    <b>{m.price.toLocaleString()} so'm</b>
                                    <button onClick={() => setForm({ ...empty, ...m })}>✏️</button>
                                    <button className="btn-danger" onClick={() => run(() => deleteMenuItem(r.id, m.id))}>🗑</button>
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </>
    );
}
