import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
    const { register } = useAuth();
    const nav = useNavigate();
    const [form, setForm] = useState({
        name: "", phone: "", password: "", role: "customer", restaurantName: "",
    });
    const [error, setError] = useState("");

    const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

    const submit = async (e) => {
        e.preventDefault();
        try {
            await register(form);
            nav(form.role === "owner" ? "/owner" : "/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={submit}>
                <div className="auth-logo">🌿</div>
                <h1>Ro'yxatdan o'tish</h1>
                <p className="muted">Yashil Dasturxon oilasiga qo'shiling</p>
                {error && <div className="alert">{error}</div>}

                <div className="role-switch">
                    <button type="button" className={form.role === "customer" ? "on" : ""} onClick={() => setForm({ ...form, role: "customer" })}>
                        🍽️ Mijoz
                    </button>
                    <button type="button" className={form.role === "owner" ? "on" : ""} onClick={() => setForm({ ...form, role: "owner" })}>
                        🏪 Restoran egasi
                    </button>
                </div>

                <label>Ism</label>
                <input placeholder="Ismingiz" value={form.name} onChange={set("name")} />
                <label>Telefon raqam</label>
                <input placeholder="+998 90 123 45 67" value={form.phone} onChange={set("phone")} />
                <label>Parol</label>
                <input type="password" placeholder="Kamida 6 ta belgi" value={form.password} onChange={set("password")} />
                {form.role === "owner" && (
                    <>
                        <label>Restoran nomi</label>
                        <input placeholder="Masalan: Rayxon" value={form.restaurantName} onChange={set("restaurantName")} />
                    </>
                )}
                <button className="btn btn-block">Ro'yxatdan o'tish</button>
                <p className="muted center">
                    Hisobingiz bormi? <Link to="/login">Kirish</Link>
                </p>
            </form>
        </div>
    );
}