import { useState } from "react";
import { loadDB, updateDB } from "../utils/storage";

export default function Reviews({ restaurantId }) {
    const [list, setList] = useState(
        loadDB().reviews.filter((r) => r.restaurantId === restaurantId)
    );
    const [stars, setStars] = useState(5);
    const [name, setName] = useState("");
    const [text, setText] = useState("");

    const send = () => {
        if (!name.trim()) return;
        const review = { id: Date.now(), restaurantId, name, stars, text };
        updateDB((db) => {
            db.reviews.push(review);
            const mine = db.reviews.filter((r) => r.restaurantId === restaurantId);
            const avg = mine.reduce((s, r) => s + r.stars, 0) / mine.length;
            db.restaurants.find((r) => r.id === restaurantId).rating = Number(avg.toFixed(1));
        });
        setList([...list, review]);
        setName(""); setText("");
    };

    return (
        <div className="box">
            <h2>Baholash</h2>
            <div className="form">
                <input placeholder="Ismingiz" value={name} onChange={(e) => setName(e.target.value)} />
                <select value={stars} onChange={(e) => setStars(Number(e.target.value))}>
                    {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{"⭐".repeat(n)}</option>)}
                </select>
                <input placeholder="Izoh" value={text} onChange={(e) => setText(e.target.value)} />
                <button onClick={send}>Yuborish</button>
            </div>
            <ul className="list">
                {list.map((r) => (
                    <li key={r.id}><span>{r.name}: {r.text}</span><b>{"⭐".repeat(r.stars)}</b></li>
                ))}
            </ul>
        </div>
    );
}