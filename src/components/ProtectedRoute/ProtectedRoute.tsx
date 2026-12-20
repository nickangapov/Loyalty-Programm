import { useContext } from "react";
import { Context } from "../../Context/Context";
import { Navigate, Outlet } from "react-router-dom";

export function ProtectedRoute() {
    const { isAuthenticated } = useContext(Context);

    return isAuthenticated ? <Outlet /> : <Navigate to='/login' replace />
}