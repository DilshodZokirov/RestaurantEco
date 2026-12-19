import { useState } from "react";
import { useParams } from "react-router-dom";
import { loadDB } from "../utils/storage";

export default function QRMenu() {
    const { rid, tableNo } = useParams();
    const r = loadDB().restaurants.find((x) => x.id === Number(rid));
    const [selected, setSelected] = useState(null);
    if (!r) return <div className="container">Restoran topilmadi</div>;

    return (
        <div className="container">
            <h1>{r.name}</h1>
            <p className="muted">Stol №{tableNo}</p>
            <ul className="list" style={{ marginTop: 16 }}>
                {r.menu.map((m) => (
                    <li key={m.id} className="clickable" onClick={() => setSelected(m)}>
                        <span>{m.name}</span>
                        <b>{m.price.toLocaleString()} so'm</b>
                    </li>
                ))}
            </ul>

            {selected && (
                <div className="modal-bg" onClick={() => setSelected(null)}>
                    <div className="modal" onClick={(e) => e.stopPropagation()}>
                        {selected.image && <img src={selected.image} alt={selected.name} className="dish-img" />}
                        <h2>{selected.name}</h2>
                        <p>{selected.description}</p>
                        <h3>{selected.price.toLocaleString()} so'm</h3>
                        <button onClick={() => setSelected(null)}>Yopish</button>
                    </div>
                </div>
            )}
        </div>
    );
}