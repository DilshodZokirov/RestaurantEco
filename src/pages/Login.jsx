import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
    const { login } = useAuth();
    const nav = useNavigate();
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        try {
            const u = await login({ phone, password });
            nav(u.role === "owner" ? "/owner" : u.role === "staff" ? "/staff" : "/");
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-page">
            <form className="auth-card" onSubmit={submit}>
                <div className="auth-logo">🌿</div>
                <h1>Xush kelibsiz</h1>
                <p className="muted">Yashil Dasturxon hisobingizga kiring</p>
                {error && <div className="alert">{error}</div>}
                <label>Telefon raqam</label>
                <input placeholder="+998 90 123 45 67" value={phone} onChange={(e) => setPhone(e.target.value)} />
                <label>Parol</label>
                <input type="password" placeholder="••••••" value={password} onChange={(e) => setPassword(e.target.value)} />
                <button className="btn btn-block">Kirish</button>
                <p className="muted center">
                    Hisobingiz yo'qmi? <Link to="/register">Ro'yxatdan o'tish</Link>
                </p>
            </form>
        </div>
    );
}