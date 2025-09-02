import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../hook/user-auth";

export default function Authenticated({ children }) {
  const { authUser, loading } = useAuth();
  const location = useLocation();

  // ระหว่างกำลังเช็ค session ให้แสดง loader (หรือ null) ห้ามรีไดเรกท์
  if (loading) return null; // หรือ <FullScreenSpinner />

  if (!authUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return children;
}
