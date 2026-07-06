import { Navigate } from "react-router-dom";
import useUser from "./useUser";
import Spinner from "../../ui/Spinner";
import DoctorDashboard from "../../pages/dashboard/DoctorDashboard";
import AdminDashboard from "../../pages/dashboard/AdminDashboard";

export default function DashboardRedirect() {
  const { user, isLoading } = useUser();

  if (isLoading) return <Spinner />;

  if (user?.role === "user") return <Navigate to="/dashboard/user" replace />;
  if (user?.role === "doctor") return <DoctorDashboard />;
  if (user?.role === "admin") return <AdminDashboard />;

  return <Navigate to="/login" replace />;
}
