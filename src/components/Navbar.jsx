import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <nav className="navbar eco-navbar">
      <Link to="/" className="logo eco-logo"><span className="eco-logo-mark">✳</span><span>Yashil<span className="eco-logo-light">Dasturxon</span><small>FOOD · PEOPLE · MOMENTS</small></span></Link>
      <div className="links eco-nav-links">
        <Link to="/">Kashf etish</Link>
        {user?.role === "owner" && <Link to="/owner">Boshqaruv paneli</Link>}
        {user?.role === "customer" && <Link to="/orders">Buyurtmalarim</Link>}
        {user?.role === "staff" && <Link to="/staff">Ish paneli</Link>}
        {user ? (
          <>
            <span className="user-chip">👤 {user.name}</span>
            <button className="btn btn-light eco-nav-button" onClick={() => { logout(); nav("/"); }}>Chiqish</button>
          </>
        ) : (
          <>
            <Link to="/login">Kirish</Link>
            <Link to="/register" className="btn btn-light eco-nav-button">Boshlash <span>↗</span></Link>
          </>
        )}
      </div>
    </nav>
  );
}
