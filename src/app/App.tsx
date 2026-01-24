import { Provider } from 'react-redux';
import { useEffect } from 'react';
import AppRouter from './AppRouter';
import store, { useAppDispatch } from './providers/store';
import { getCategory } from '../entities/category/model';

const AppContent = () => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getCategory());
  }, [dispatch]);

  return <AppRouter />;
};

const App = () => (
  <Provider store={store}>
    <AppContent />
  </Provider>
);

export default App;
