import { useAuth } from "../../context/AuthContext";

const ROLES = { waiter: "Ofitsiant", chef: "Oshpaz", manager: "Menejer" };

export default function StaffHome() {
    const { user } = useAuth();
    return (
        <div className="container">
            <div className="box">
                <h1>Salom, {user.name} 👋</h1>
                <p className="muted">Lavozimingiz: {ROLES[user.staffRole]}</p>
                <p>Ish paneli keyingi bosqichda tayyor bo'ladi.</p>
            </div>
        </div>
    );
}