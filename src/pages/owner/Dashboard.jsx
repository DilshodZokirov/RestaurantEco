import { useState } from "react";
import { loadDB } from "../../utils/storage";
import { useAuth } from "../../context/AuthContext";
import OverviewTab from "./OverviewTab";
import TablesTab from "./TablesTab";
import MenuTab from "./MenuTab";
import StaffTab from "./StaffTab";
import ReservationsTab from "./ReservationsTab";
import SettingsTab from "./SettingsTab";

const TABS = [
    ["overview", "📊 Umumiy"],
    ["tables", "🪑 Stollar"],
    ["menu", "📖 Menyu"],
    ["staff", "👥 Xodimlar"],
    ["reservations", "📅 Bronlar"],
    ["settings", "⚙️ Sozlamalar"],
];

export default function Dashboard() {
    const { user } = useAuth();
    const [db, setDb] = useState(loadDB());
    const [tab, setTab] = useState("overview");
    const refresh = () => setDb(loadDB());

    const r = db.restaurants.find((x) => x.ownerId === user.id);
    if (!r) return <div className="container"><div className="box">Restoran topilmadi</div></div>;

    const props = { r, db, refresh };

    return (
        <div className="container">
            <h1 className="page-title">{r.name} <span className="muted">boshqaruv paneli</span></h1>
            <div className="tabs">
                {TABS.map(([key, label]) => (
                    <button key={key} className={tab === key ? "active" : ""} onClick={() => setTab(key)}>
                        {label}
                    </button>
                ))}
            </div>
            {tab === "overview" && <OverviewTab {...props} />}
            {tab === "tables" && <TablesTab {...props} />}
            {tab === "menu" && <MenuTab {...props} />}
            {tab === "staff" && <StaffTab {...props} />}
            {tab === "reservations" && <ReservationsTab {...props} />}
            {tab === "settings" && <SettingsTab {...props} />}
        </div>
    );
}