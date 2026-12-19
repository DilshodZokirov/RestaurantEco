import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { loadDB } from "../../utils/storage";

const covers = [
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1100&q=85",
  "https://images.unsplash.com/photo-1515003197210-e0cd7184f8b5?auto=format&fit=crop&w=1100&q=85",
];

export default function Home() {
  const { restaurants } = loadDB();
  const [query, setQuery] = useState("");
  const filteredRestaurants = useMemo(
    () => restaurants.filter((r) => `${r.name} ${r.address}`.toLowerCase().includes(query.toLowerCase())),
    [restaurants, query]
  );

  return (
    <main className="eco-home">
      <section className="eco-hero">
        <div className="eco-hero-glow eco-glow-one" />
        <div className="eco-hero-glow eco-glow-two" />
        <div className="eco-hero-inner">
          <div className="eco-hero-copy">
            <span className="eco-eyebrow"><i /> TA'M • MUHIT • TAJRIBA</span>
            <h1>Yaxshi taom.<br /><em>Yaxshi kayfiyat.</em></h1>
            <p>Sevimli joyingizni toping, stolni oldindan band qiling yoki mazali taomni eshigingizgacha buyurtma qiling.</p>
            <div className="eco-hero-actions">
              <a className="eco-primary-link" href="#restaurants">Restoranlarni ko'rish <span>↗</span></a>
              <span className="eco-trust-note"><b>✦</b> Bir joyda barcha qulayliklar</span>
            </div>
            <div className="eco-hero-stats">
              <div><strong>01</strong><span>Oson bron</span></div>
              <div><strong>02</strong><span>Tez buyurtma</span></div>
              <div><strong>03</strong><span>Yoqimli tajriba</span></div>
            </div>
          </div>
          <div className="eco-hero-art" aria-label="Restoran taomi tasviri">
            <div className="eco-art-orbit orbit-a" />
            <div className="eco-art-orbit orbit-b" />
            <div className="eco-art-label"><span>CHEF'S CHOICE</span><b>Fresh & delicious</b></div>
            <div className="eco-food-frame">
              <img src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=90" alt="Yangi tayyorlangan mazali taom" />
            </div>
            <div className="eco-float-card eco-float-top"><span>✦</span><div><b>Yangi ta'mlar</b><small>Har kuni siz uchun</small></div></div>
            <div className="eco-float-card eco-float-bottom"><span>★</span><div><b>Sevimli joyingiz</b><small>Bir necha bosishda</small></div></div>
            <div className="eco-art-stamp">ECO<br /><small>FOOD</small></div>
          </div>
        </div>
        <div className="eco-hero-bottom"><span>01 / DISCOVER</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="eco-benefits">
        <div><span className="benefit-icon">⌂</span><div><b>Stolni band qiling</b><small>Navbatsiz, qulay va tez</small></div></div>
        <div><span className="benefit-icon">✳</span><div><b>Sevimli taomingiz</b><small>Menyuni ko'ring va tanlang</small></div></div>
        <div><span className="benefit-icon">➜</span><div><b>Eshigingizgacha</b><small>Buyurtmangizni kuzating</small></div></div>
      </section>

      <section className="eco-restaurants" id="restaurants">
        <div className="eco-section-heading">
          <div><span className="eco-eyebrow dark-eyebrow">SIZ UCHUN TANLANDI</span><h2>Ta'mga boy <em>manzillar.</em></h2><p>Yangi joylarni kashf qiling va keyingi sevimli restoraningizni toping.</p></div>
          <label className="eco-search"><span>⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Restoran yoki manzil..." aria-label="Restoran qidirish" /></label>
        </div>
        <div className="eco-restaurant-grid">
          {filteredRestaurants.map((r, index) => (
            <Link key={r.id} to={`/restaurant/${r.id}`} className="eco-restaurant-card">
              <div className="eco-card-image">
                <img src={covers[index % covers.length]} alt={r.name} loading="lazy" />
                <span className="eco-card-rating">★ {r.rating || "Yangi"}</span>
                <span className="eco-card-arrow">↗</span>
              </div>
              <div className="eco-card-content">
                <div className="eco-card-kicker">RESTAURANT · TOSHKENT</div>
                <h3>{r.name}</h3>
                <p>⌖ {r.address}</p>
                <div className="eco-card-footer"><span>◷ {r.workHours}</span><b>Joyni ko'rish <i>→</i></b></div>
              </div>
            </Link>
          ))}
          {filteredRestaurants.length === 0 && <div className="eco-empty">Bu so'rov bo'yicha restoran topilmadi. Boshqa nom bilan qidirib ko'ring.</div>}
        </div>
      </section>
      <section className="eco-cta">
        <div><span className="eco-eyebrow">YANGI TAJRIBAGA TAYYORMISIZ?</span><h2>Bugun o'zingizga<br /><em>mazali lahza</em> sovg'a qiling.</h2></div>
        <a href="#restaurants">Restoran tanlash <span>↗</span></a>
      </section>
      <footer className="eco-footer"><Link to="/" className="eco-footer-brand">🌿 Yashil Dasturxon</Link><span>Yaxshi taomlar, unutilmas lahzalar.</span><span>© {new Date().getFullYear()} RestaurantEco</span></footer>
    </main>
  );
}
