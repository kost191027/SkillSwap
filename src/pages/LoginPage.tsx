import React from 'react';
import { useForm } from '../shared/lib/hooks/useForm';
import { loginValidation } from '../shared/lib/validation/login';
import { LoginPageView, type LoginFormData } from './login/LoginPageView';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/providers/store';
import { getUsersThunk, setCurrentUser, setError } from '../entities/user/model/userSlice';
import {
  selectAllUsers,
  selectCurrentUser,
  selectUsersError,
} from '../entities/user/model/selectors';

/**
 * Страница входа. 
 * Реализует валидацию полей и проверку существования пользователя в Сторе.
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const users = useAppSelector(selectAllUsers);
  const currentUser = useAppSelector(selectCurrentUser);
  const reduxError = useAppSelector(selectUsersError);

  // Подгружаем пользователей в Стор, чтобы не читать файлы напрямую (требование Тимлида)
  React.useEffect(() => {
    if (users.length === 0) {
      dispatch(getUsersThunk());
    }
  }, [dispatch, users.length]);

  // Редирект после успешной "авторизации"
  React.useEffect(() => {
    if (currentUser) {
      navigate('/');
    }
  }, [currentUser, navigate]);

  const { values, errors, touched, handleChange, handleBlur, handleSubmit, isValid } = useForm(
    { email: '', password: '' },
    loginValidation
  );

  const handleLogin = (data: LoginFormData) => {
    // Проверка наличия пользователя в загруженном списке (бизнес-валидация)
    const user = users.find((u) => u.email === data.email && u.password === data.password);

    if (user) {
      dispatch(setCurrentUser(user));
    } else {
      // Устанавливаем общую ошибку согласно UX-требованию (generic error message)
      dispatch(setError('Некорректный email или пароль'));
    }
  };

  const getErrors = () => {
    const displayErrors: Partial<Record<keyof LoginFormData | 'common', string>> = {};

    // Ошибки из Стора (результат проверки существования) показываются как общие
    if (reduxError) {
      displayErrors.common = reduxError;
    } else {
      // Ошибки полей показываются после блюра
      if (touched.email) displayErrors.email = errors.email;
      if (touched.password) displayErrors.password = errors.password;
    }

    return displayErrors;
  };

  return (
    <LoginPageView
      formData={values}
      errors={getErrors()}
      isValid={isValid}
      onChange={(data) => {
        if (reduxError) dispatch(setError(null)); // Сброс ошибки при вводе
        if (data.email !== values.email) handleChange('email', data.email);
        if (data.password !== values.password) handleChange('password', data.password);
      }}
      onBlur={(field) => handleBlur(field as keyof LoginFormData)}
      onSubmit={() => handleSubmit(handleLogin)}
      onLogoClick={() => navigate('/')}
      onClose={() => navigate('/')}
    />
  );
};

export default LoginPage;
