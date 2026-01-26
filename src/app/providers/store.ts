import { configureStore } from '@reduxjs/toolkit';
import {
  type TypedUseSelectorHook,
  useDispatch as dispatchHook,
  useSelector as selectorHook,
} from 'react-redux';
import { authReducer } from '../../features/auth';
import { categoryReducer } from '../../entities/category/model';
import { userReducer } from '../../entities/user/model';
import { skillReducer } from '../../entities/skills/model';
import { subcategoryReducer } from '../../entities/subcategory/model';

const store = configureStore({
  reducer: {
    category: categoryReducer,
    subcategory: subcategoryReducer,
    users: userReducer,
    skills: skillReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => dispatchHook<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;
