import { useMemo, useState, useEffect } from 'react';
import { MainPageView } from './MainPage/MainPageView';
import { RegistrationStep3Modal } from '../pages/modals/RegistrationStep3Modal';

import { useAppDispatch, useAppSelector } from '../app/providers/store';
import { toggleLike } from '../entities/user/model/userSlice';

import { selectIsAuthenticated, selectCurrentUserId } from '../features/auth/index';

// ---- типы фильтров ----
type SkillType = 'all' | 'learn' | 'teach';
type Gender = 'all' | 'male' | 'female';

type SelectedItem = { id: number; name: string };

type FiltersValue = {
  skillType: SkillType;
  gender: Gender;
  selectedSkills: SelectedItem[]; // subcategory ids
  selectedCities: SelectedItem[]; // city ids
};

const defaultFilters: FiltersValue = {
  skillType: 'all',
  gender: 'all',
  selectedSkills: [],
  selectedCities: [],
};

// приводим gender пользователя к 'male' | 'female' | 'unknown'
const normalizeGender = (g?: string): 'male' | 'female' | 'unknown' => {
  const s = (g ?? '').trim().toLowerCase();

  if (!s) return 'unknown';

  // варианты на русском
  if (s.includes('муж')) return 'male';
  if (s.includes('жен')) return 'female';

  // варианты на англ
  if (s === 'male' || s === 'm') return 'male';
  if (s === 'female' || s === 'f') return 'female';

  return 'unknown';
};

const MainPage = () => {
  const dispatch = useAppDispatch();

  // UI state
  const [searchValue, setSearchValue] = useState('');
  const [filters, setFilters] = useState<FiltersValue>(defaultFilters);
  
  // State для модалки регистрации
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);

  // redux state
  const allUsers = useAppSelector((state) => state.users.users);
  const isLoading = useAppSelector((state) => state.users.isLoading);
  const error = useAppSelector((state) => state.users.error);

  const isAuth = useAppSelector(selectIsAuthenticated);
  const currentUserId = useAppSelector(selectCurrentUserId);

  const currentUser = useMemo(() => {
    if (!currentUserId) return null;
    return allUsers.find((u) => u.id === currentUserId) ?? null;
  }, [allUsers, currentUserId]);

  // режим "подходящие предложения": включается если есть поиск или любой фильтр
  const isMatchMode = useMemo(() => {
    const hasSearch = searchValue.trim().length > 0;
    const hasFilters =
      filters.skillType !== 'all' ||
      filters.gender !== 'all' ||
      filters.selectedSkills.length > 0 ||
      filters.selectedCities.length > 0;

    return hasSearch || hasFilters;
  }, [searchValue, filters]);

  // основной фильтр: поиск ТОЛЬКО по навыку + фильтры слева
  const matchedUsers = useMemo(() => {
    const q = searchValue.trim().toLowerCase();

    // выбранные подкатегории (из FilterTree навыков)
    const selectedSubcategoryIds = filters.selectedSkills.map((s) => s.id);
    const selectedCityIds = filters.selectedCities.map((c) => c.id);

    console.log('selected ids:', filters.selectedSkills.map(s => s.id));
    console.log('example user teach:', {
      skillId: allUsers[0]?.skillCanTeach?.id,
      subcategoryId: allUsers[0]?.skillCanTeach?.subcategoryId,
      want: allUsers[0]?.subcategoriesWantToLearn?.map(sc => sc.id),
    });


    return allUsers.filter((u) => {
      // не показываем самого себя
      if (currentUserId && u.id === currentUserId) return false;

      // 1) Пол автора (универсально)
      if (filters.gender !== 'all') {
        const ug = normalizeGender(u.gender);
        if (ug !== filters.gender) return false;
      }

      // 2) Город
      if (selectedCityIds.length > 0) {
        // защита, если location вдруг пустой
        const cityId = u.location?.id;
        if (!cityId || !selectedCityIds.includes(cityId)) return false;
      }

      // 3) Поиск по навыку (только skillCanTeach.name)
      if (q) {
        const teachSkillName = u.skillCanTeach?.name?.toLowerCase?.() ?? '';
        if (!teachSkillName.includes(q)) return false;
      }

      // 4) Фильтр по выбранным подкатегориям + режим (learn/teach/all)
      if (selectedSubcategoryIds.length > 0) {
        // может научить выбранной подкатегории
        const canTeachSelected = selectedSubcategoryIds.includes(
          u.skillCanTeach?.subcategoryId
        );

        // хочет научиться выбранной подкатегории
        const wantsLearnSelected = (u.subcategoriesWantToLearn ?? []).some((sc) =>
          selectedSubcategoryIds.includes(sc.id)
        );

        if (filters.skillType === 'teach') {
          if (!canTeachSelected) return false;
        } else if (filters.skillType === 'learn') {
          if (!wantsLearnSelected) return false;
        } else {
          // all
          if (!canTeachSelected && !wantsLearnSelected) return false;
        }
      }

      return true;
    });
  }, [allUsers, searchValue, filters, currentUserId]);

  // приводим пользователей к формату карточек (isLiked/likesCount)
  const toCardUsers = useMemo(() => {
    const likedSet = new Set(currentUser?.likedUserIds ?? []);
    return (list: typeof allUsers) =>
      list.map((u) => ({
        ...u,
        isLiked: likedSet.has(u.id),
        likesCount: u.liked,
      }));
  }, [currentUser]);

  // секция "Подходящие предложения" — ✅ НЕ режем список
  const matchUsers = useMemo(() => {
    if (!isMatchMode) return [];
    return toCardUsers(matchedUsers);
  }, [isMatchMode, matchedUsers, toCardUsers]);

  // обычные секции (когда нет поиска/фильтров)
  const popularUsers = useMemo(() => {
    if (isMatchMode) return [];
    return toCardUsers([...allUsers].sort((a, b) => b.liked - a.liked)).slice(0, 10);
  }, [isMatchMode, allUsers, toCardUsers]);

  const newUsers = useMemo(() => {
    if (isMatchMode) return [];
    return toCardUsers([...allUsers].sort((a, b) => b.id - a.id)).slice(0, 10);
  }, [isMatchMode, allUsers, toCardUsers]);

  const recommendedUsers = useMemo(() => {
    if (isMatchMode) return [];

    const base = currentUser
      ? allUsers.filter((u) => !currentUser.likedUserIds.includes(u.id))
      : allUsers;

    return toCardUsers(base).slice(0, 10);
  }, [isMatchMode, allUsers, currentUser, toCardUsers]);

  // Демо: показываем модалку через 1.5 секунды после загрузки
  useEffect(() => {
    const timer = setTimeout(() => {
      // В реальном приложении здесь будет проверка,
      // нужно ли показывать модалку регистраци
      
      // Для демонстрации раскомментируйте следующую строку:
      // setIsRegistrationModalOpen(true);
    }, 1500);
    
    return () => clearTimeout(timer);
  }, []);

  // лайки
  const handleLikeClick = (targetUserId: number) => {
    if (!currentUserId) return;
    dispatch(toggleLike({ currentUserId, targetUserId }));
  };

  const handleSearchChange = (value: string) => {
    setSearchValue(value);
  };

  // Функция для открытия модалки (можно вызывать из других компонентов)
  const handleOpenRegistrationModal = () => {
    setIsRegistrationModalOpen(true);
  };

  return (
    <>
      <MainPageView
        popularUsers={popularUsers}
        newUsers={newUsers}
        recommendedUsers={recommendedUsers}
        isMatchMode={isMatchMode}
        matchUsers={matchUsers}
        isAuth={isAuth}
        searchValue={searchValue}
        onSearchChange={handleSearchChange}
        filters={filters}
        onFiltersChange={setFilters}
        isLoading={isLoading}
        error={error ?? undefined}
        onLikeClick={handleLikeClick}
        // Передаем функцию открытия модалки, если нужно
        // onOpenRegistrationModal={handleOpenRegistrationModal}
      />

      {/* Модалка регистрации (шаг 3) */}
      <RegistrationStep3Modal
        isOpen={isRegistrationModalOpen}
        onClose={() => setIsRegistrationModalOpen(false)}
        onConfirm={() => {
          console.log('Регистрация завершена');
          setIsRegistrationModalOpen(false);
          // Дополнительная логика после подтверждения
        }}
        onEdit={() => {
          console.log('Переход к редактированию');
          setIsRegistrationModalOpen(false);
          // Навигация к шагу редактирования
        }}
        skillTitle="Игра на барабанах"
        skillCategory="Творчество и искусство / Музыка и звук"
        skillDescription="Привет! Я играю на барабанах уже больше 10 лет — от репетиций в гараже до выступлений на сцене с живыми группами. Научу основам техники (и как не отбить себе пальцы), играть любимые ритмы и разбирать песни, импровизировать и звучать уверенно даже без партитуры"
      />
    </>
  );
};

export default MainPage;