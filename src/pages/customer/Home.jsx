import { Link } from "react-router-dom";
import { loadDB } from "../../utils/storage";

export default function Home() {
    const { restaurants } = loadDB();

    return (
        <>
            <header className="hero">
                <div className="hero-inner">
                    <h1>Yashil Dasturxon</h1>
                    <p>Sevimli restoraningizda stol band qiling, ovqat buyurtma bering va baholang.</p>
                    <div className="hero-badges">
                        <span>🪑 Stol bron qilish</span>
                        <span>🛵 Yetkazib berish</span>
                        <span>⭐ Baholash</span>
                    </div>
                </div>
            </header>

            <div className="container">
                <h2 className="section-title">Restoranlar</h2>
                <div className="grid">
                    {restaurants.map((r) => (
                        <Link key={r.id} to={`/restaurant/${r.id}`} className="card rest-card">
                            <div className="rest-cover">🍽️</div>
                            <div className="rest-body">
                                <h3>{r.name}</h3>
                                <p className="muted">📍 {r.address}</p>
                                <div className="rest-meta">
                                    <span className="badge">⭐ {r.rating || "Yangi"}</span>
                                    <span className="badge badge-soft">🕒 {r.workHours}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}