import { Provider } from 'react-redux';
import { useEffect, useRef } from 'react';
import AppRouter from './AppRouter';
import store, { useAppDispatch, useAppSelector } from './providers/store';
import { fetchCategories } from '../entities/category/model';
import { getUsersThunk } from '../entities/user/model';
import { hydrateAuthFromStorage } from '../features/auth';
import { fetchSubcategories } from '../entities/subcategory/model';
import { fetchSkills } from '../entities/skills/model';
import { fetchCities } from '../entities/city/model';

const AppContent = () => {
  const didInit = useRef(false);
  const dispatch = useAppDispatch();

  const usersCount = useAppSelector((s) => s.users.users.length);
  const credentialsCount = useAppSelector((s) => Object.keys(s.users.credentialsByEmail).length);

  useEffect(() => {
    // 1. Сначала загружаем аутентификацию
    dispatch(hydrateAuthFromStorage());

    // 2. Затем загружаем остальные данные, но только один раз
    if (didInit.current) return;
    didInit.current = true;
    const shouldFetchUsers = usersCount === 0 || credentialsCount === 0;

    Promise.all([
      dispatch(fetchSkills()).unwrap(),
      dispatch(fetchCategories()).unwrap(),
      dispatch(fetchSubcategories()).unwrap(),
      dispatch(fetchCities()).unwrap(),
    ])
      .then(() => (shouldFetchUsers ? dispatch(getUsersThunk()).unwrap() : undefined))
      .catch((e) => {
        console.error('Ошибка инициализации приложения', e);
      });
  }, [dispatch, usersCount, credentialsCount]);

  return <AppRouter />;
};

const App = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;
