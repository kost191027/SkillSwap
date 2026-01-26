import { ReactElement, useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "./store";
import { hydrateAuthFromStorage, selectIsAuthenticated } from "../../features/auth";

interface ProtectedRouteProps {
    children: ReactElement;
}

export const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
    const dispatch = useAppDispatch();
    const isAuthenticated = useAppSelector(selectIsAuthenticated);
    const location = useLocation();
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);

    useEffect(() => {
        dispatch(hydrateAuthFromStorage());
        setIsCheckingAuth(false);
    }, [dispatch]);

    if (isCheckingAuth) {
        return <div>Загрузка...</div>
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    return children;
};