import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

import { LoginPageView } from './login/LoginPageView';
import type { LoginErrors, LoginFormData } from './login/LoginPageView';

import { useAppDispatch, useAppSelector } from '../app/providers/store';
import {
  loginThunk,
  clearAuthError,
  selectAuthError,
  selectAuthStatus,
  selectIsAuthenticated,
} from '../features/auth';
import { selectUsersLoading, selectUsersError } from '../entities/user/model';

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Страница входа.
 * Реализует валидацию полей и проверку существования пользователя в Сторе.
 */
const LoginPage = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const authStatus = useAppSelector(selectAuthStatus);
  const authError = useAppSelector(selectAuthError);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  const usersLoading = useAppSelector(selectUsersLoading);
  const usersError = useAppSelector(selectUsersError);

  const fromPathname = useMemo(() => {
    const state = location.state as { from?: { pathname?: string } } | null;
    return state?.from?.pathname || '/';
  }, [location.state]);

  const [formData, setFormData] = useState<LoginFormData>({ email: '', password: '' });
  const [errors, setErrors] = useState<LoginErrors>({});

  useEffect(() => {
    if (isAuthenticated) {
      navigate(fromPathname, { replace: true });
    }
  }, [isAuthenticated, fromPathname, navigate]);

  useEffect(() => {
    if (authError) {
      setErrors((prev) => ({ ...prev, common: authError }));
    }
  }, [authError]);

  const validate = (data: LoginFormData): LoginErrors => {
    const next: LoginErrors = {};

    const email = (data.email || '').trim();
    const password = data.password || '';

    if (!email) next.email = 'Введите email';
    else if (!emailRegex.test(email)) next.email = 'Некорректный email';

    if (!password) next.password = 'Введите пароль';

    if (usersLoading) next.common = 'Пользователи загружаются, попробуйте ещё раз';
    if (usersError) next.common = usersError;

    return next;
  };

  const onChange = (data: LoginFormData) => {
    setFormData(data);

    if (Object.keys(errors).length) setErrors({});
    dispatch(clearAuthError());
  };

  const onSubmit = async () => {
    const nextErrors = validate(formData);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    try {
      await dispatch(
        loginThunk({
          email: (formData.email || '').trim(),
          password: formData.password || '',
        })
      ).unwrap();

      navigate(fromPathname, { replace: true });
    } catch (e) {
      const msg = typeof e === 'string' ? e : 'Ошибка авторизации';
      setErrors({ common: msg });
    }
  };

  return (
    <LoginPageView
      formData={formData}
      errors={errors}
      onChange={onChange}
      onSubmit={onSubmit}
      onRegisterClick={() => navigate('/register')}
      onLogoClick={() => navigate('/')}
      onClose={() => navigate('/')}
    />
  );
};

export default LoginPage;
