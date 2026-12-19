import { useState } from "react";
import { useParams } from "react-router-dom";
import { loadDB } from "../../utils/storage";
import BookingForm from "../../components/BookingForm";
import DeliveryCart from "../../components/DeliveryCart";
import Reviews from "../../components/Reviews";

export default function RestaurantPage() {
    const { id } = useParams();
    const [tab, setTab] = useState("book");
    const r = loadDB().restaurants.find((x) => x.id === Number(id));
    if (!r) return <div className="container">Restoran topilmadi</div>;

    return (
        <div className="container">
            <h1>{r.name}</h1>
            <p>📍 {r.address} | ⭐ {r.rating} | 🕒 {r.workHours}</p>
            <div className="tabs">
                <button className={tab === "book" ? "active" : ""} onClick={() => setTab("book")}>Bron</button>
                <button className={tab === "delivery" ? "active" : ""} onClick={() => setTab("delivery")}>Yetkazib berish</button>
                <button className={tab === "reviews" ? "active" : ""} onClick={() => setTab("reviews")}>Baholash</button>
            </div>
            {tab === "book" && <BookingForm restaurant={r} />}
            {tab === "delivery" && <DeliveryCart restaurant={r} />}
            {tab === "reviews" && <Reviews restaurantId={r.id} />}
        </div>
    );
}