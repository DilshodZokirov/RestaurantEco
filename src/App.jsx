import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/customer/Home";
import RestaurantPage from "./pages/customer/RestaurantPage";
import Dashboard from "./pages/owner/Dashboard";
import StaffHome from "./pages/staff/StaffHome";
import QRMenu from "./pages/QRMenu";
import Login from "./pages/Login";\nimport OrdersPage from "./pages/customer/OrdersPage";
import Register from "./pages/Register";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />\n        <Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
        <Route path="/register" element={<Register />} />
        <Route path="/restaurant/:id" element={<ProtectedRoute><RestaurantPage /></ProtectedRoute>} />
        <Route path="/owner" element={<ProtectedRoute role="owner"><Dashboard /></ProtectedRoute>} />
        <Route path="/staff" element={<ProtectedRoute role="staff"><StaffHome /></ProtectedRoute>} />
        <Route path="/menu/:rid/:tableNo" element={<QRMenu />} />
      </Routes>
    </>
  );
}