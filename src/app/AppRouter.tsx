import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Error404Page from '../pages/Error404Page';
import FavoritesPage from '../pages/FavoritesPage';
import LoginPage from '../pages/LoginPage';
import MainPage from '../pages/MainPage';
import ProfilePage from '../pages/ProfilePage';
import RegisterPage from '../pages/register/RegisterPage';
import SkillPage from '../pages/SkillPage';
import { PersonalData } from '../widgets/PersonalData';
import { UserExchanges } from '../widgets/UserExchanges';
import { UserFavorites } from '../widgets/UserFavorites';
import UserRequests from '../widgets/UserRequests';
import { UserSkills } from '../widgets/UserSkills';
import { ProtectedRoute } from './providers/ProtectedRoute';

const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      {/* Публичные маршруты */}
      <Route path='/' element={<MainPage />} />
      <Route
        path='/login'
        element={
          <ProtectedRoute onlyUnAuth>
            <LoginPage />
          </ProtectedRoute>
        }
      />
      <Route
        path='/register'
        element={
          <ProtectedRoute onlyUnAuth>
            <RegisterPage />
          </ProtectedRoute>
        }
      />
      <Route path='/skill/:id' element={<SkillPage />} />
      <Route path='/error' element={<Error404Page />} />
      {/* Все защищённые маршруты */}
      {/* Профиль ( если не авторизован то отправляет на /login )*/}
      <Route
        path='/profile'
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to='personal' replace />} />
        <Route path='personal' element={<PersonalData />} />
        <Route path='requests' element={<UserRequests items={[]} />} />
        <Route path='exchanges' element={<UserExchanges />} />
        <Route path='favorites' element={<UserFavorites />} />
        <Route path='skills' element={<UserSkills />} />
      </Route>
      <Route
        path='/favorites'
        element={
          <ProtectedRoute>
            <FavoritesPage />
          </ProtectedRoute>
        }
      />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
