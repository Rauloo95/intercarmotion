import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

function protectedRoute({ children }) {
    const { isAuthenticated } = useAuth();

    //si no hay token activo, se redirige a login
    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;

    }

    return children;

}
export default protectedRoute;