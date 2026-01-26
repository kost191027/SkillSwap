import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainPage from '../pages/MainPage';
import ProfilePage from '../pages/ProfilePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import FavoritesPage from '../pages/FavoritesPage';
import PageNotFound from '../pages/PageNotFound';
import SkillPage from '../pages/SkillPage';
import ErrorPage from '../pages/ErrorPage';
import { PersonalDataContainer } from '../widgets/PersonalData';
import { UserRequests } from '../widgets/UserRequests';
import { UserExchanges } from '../widgets/UserExchanges';
import { UserFavorites } from '../widgets/UserFavorites';
import { UserSkills } from '../widgets/UserSkills';
import { ProtectedRoute } from './providers/ProtectedRoute';

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<MainPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/register' element={<RegisterPage />} />
      <Route
        path='/profile'
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to='personal' replace />} />
        <Route path='personal' element={<PersonalDataContainer />} />
        <Route path='requests' element={<UserRequests />} />
        <Route path='exchanges' element={<UserExchanges />} />
        <Route path='favorites' element={<UserFavorites />} />
        <Route path='skills' element={<UserSkills />} />
      </Route>
      <Route path='/favorites' element={<FavoritesPage />} />
      <Route path='/skill/:id' element={<SkillPage />} />
      <Route path='/error' element={<ErrorPage />} />
      <Route path='*' element={<PageNotFound />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
