import { Provider } from 'react-redux';
import { useEffect } from 'react';
import AppRouter from './AppRouter';
import store, { useAppDispatch } from './providers/store';
import { getCategory } from '../entities/category/model';
import { getUsersThunk } from '../entities/user/model';
import { hydrateAuthFromStorage } from '../features/auth';
import { fetchSubcategories } from '../entities/subcategory/model';

const AppContent = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getCategory());
    dispatch(fetchSubcategories());
    dispatch(getUsersThunk()).finally(() => {
      dispatch(hydrateAuthFromStorage());
    });
  }, [dispatch]);

  return <AppRouter />;
};

const App = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;
