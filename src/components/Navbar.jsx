import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const nav = useNavigate();

    return (
        <nav className="navbar">
            <Link to="/" className="logo">🌿 Yashil Dasturxon</Link>
            <div className="links">
                <Link to="/">Restoranlar</Link>
                {user?.role === "owner" && <Link to="/owner">Boshqaruv paneli</Link>}\n                {user?.role === "customer" && <Link to="/orders">Buyurtmalarim</Link>}
                {user?.role === "staff" && <Link to="/staff">Ish paneli</Link>}
                {user ? (
                    <>
                        <span className="user-chip">👤 {user.name}</span>
                        <button className="btn btn-light" onClick={() => { logout(); nav("/"); }}>Chiqish</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Kirish</Link>
                        <Link to="/register" className="btn btn-light">Ro'yxatdan o'tish</Link>
                    </>
                )}
            </div>
        </nav>
    );
}