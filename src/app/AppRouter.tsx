import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainPage from '../pages/MainPage';
import ProfilePage from '../pages/ProfilePage';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import FavoritesPage from '../pages/FavoritesPage';
import SkillPage from '../pages/SkillPage';
import Error404Page from '../pages/Error404Page';
import { PersonalData } from '../widgets/PersonalData';
import { UserExchanges } from '../widgets/UserExchanges';
import { UserFavorites } from '../widgets/UserFavorites';
import { UserSkills } from '../widgets/UserSkills';
import { ProtectedRoute } from './providers/ProtectedRoute';
import UserRequests from '../widgets/UserRequests';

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
        <Route path='personal' element={<PersonalData />} />
        <Route path='requests' element={<UserRequests items={[]} />} />
        <Route path='exchanges' element={<UserExchanges />} />
        <Route path='favorites' element={<UserFavorites />} />
        <Route path='skills' element={<UserSkills />} />
      </Route>
      <Route path='/favorites' element={<FavoritesPage />} />
      <Route path='/skill/:id' element={<SkillPage />} />
      <Route path='/error' element={<Error404Page />} />
    </Routes>
  </BrowserRouter>
);

export default AppRouter;
