import type { ReactElement } from 'react';
import { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from './store';
import { hydrateAuthFromStorage, selectIsAuthenticated } from '../../features/auth';

interface ProtectedRouteProps {
  onlyUnAuth?: boolean;
  children?: ReactElement;
}

export const ProtectedRoute = ({ onlyUnAuth = false, children }: ProtectedRouteProps) => {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const location = useLocation();
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    dispatch(hydrateAuthFromStorage());
    const timer = setTimeout(() => {
      setIsCheckingAuth(false);
    }, 0);

    return () => clearTimeout(timer);
  }, [dispatch]);

  if (isCheckingAuth) {
    return <div>Загрузка...</div>;
  }

  if (onlyUnAuth && isAuthenticated) {
    const redirect = location.state?.from || { pathname: '/' };
    return <Navigate to={redirect} replace />;
  }

  if (!onlyUnAuth && !isAuthenticated) {
    return <Navigate to='/login' state={{ from: location }} replace />;
  }

  return children;
};
