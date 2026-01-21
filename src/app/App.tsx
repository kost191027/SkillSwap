import { Provider } from 'react-redux';
import AppRouter from './AppRouter';
import store from './providers/store';

const App = () => (
  <Provider store={store}>
    <AppRouter />
  </Provider>
);

export default App;
