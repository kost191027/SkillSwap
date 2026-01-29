import { useMemo, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MainPageView } from './MainPage/MainPageView';
import { RegistrationStep3Modal } from '../pages/modals/RegistrationStep3Modal';

import { useAppDispatch, useAppSelector } from '../app/providers/store';
import { toggleLike } from '../entities/user/model/userSlice';

import { selectIsAuthenticated, selectCurrentUserId } from '../features/auth/index';
import { normalizeGender } from '../shared/helpers/normalizeGender';
import type { User } from '../api/types';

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

const MainPage = () => {
  const dispatch = useAppDispatch();

  // UI state
  const [searchValue, setSearchValue] = useState('');
  const [filters, setFilters] = useState<FiltersValue>(defaultFilters);
  const [recommendedIds, setRecommendedIds] = useState<number[]>([]);
  const [popularIds, setPopularIds] = useState<number[]>([]);
  const didInitRecommended = useRef(false);
  const didInitPopular = useRef(false);

  // State для модалки регистрации
  const [isRegistrationModalOpen, setIsRegistrationModalOpen] = useState(false);

  // redux state
  const allUsers = useAppSelector((state) => state.users.users);
  const isLoading = useAppSelector((state) => state.users.isLoading);
  const error = useAppSelector((state) => state.users.error);

  const isAuth = useAppSelector(selectIsAuthenticated);
  const currentUserId = useAppSelector(selectCurrentUserId);

  const navigate = useNavigate();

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

  // Сброс флага при смене пользователя/режима/первичной загрузке
  useEffect(() => {
    if (isMatchMode) return;
    if (!allUsers.length) return;

    didInitRecommended.current = false;
    didInitPopular.current = false;
  }, [isMatchMode, allUsers.length, currentUserId]);

  //Инициализация “снимка” popularIds один раз
  useEffect(() => {
    if (isMatchMode) return;
    if (!allUsers.length) return;
    if (didInitPopular.current) return;

    // сортируем по liked и фиксируем порядок
    const ids = [...allUsers]
      .sort((a, b) => (b.liked ?? 0) - (a.liked ?? 0))
      .slice(0, 10) // сколько нужно карточек в "Популярное"
      .map((u) => u.id);

    setPopularIds(ids);
    didInitPopular.current = true;
  }, [isMatchMode, allUsers, currentUserId]);

  // Инициализация “снимка” recommendedIds один раз
  useEffect(() => {
    if (isMatchMode) return;
    if (!allUsers.length) return;
    if (didInitRecommended.current) return;

    const likedSet = new Set(currentUser?.likedUserIds ?? []);
    const base = currentUser
      ? allUsers.filter((u) => !likedSet.has(u.id) && u.id !== currentUserId)
      : allUsers;

    setRecommendedIds(base.map((u) => u.id));
    didInitRecommended.current = true;
  }, [isMatchMode, allUsers, currentUserId]);

  // основной фильтр: поиск ТОЛЬКО по навыку + фильтры слева
  // основной фильтр: поиск ТОЛЬКО по навыку + фильтры слева
  const matchedUsers = useMemo(() => {
    const q = searchValue.trim().toLowerCase();

    // выбранные подкатегории (из FilterTree навыков)
    const selectedSubcategoryIds = filters.selectedSkills.map((s) => Number(s.id));
    const selectedCityIds = filters.selectedCities.map((c) => Number(c.id));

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
        const cityId = typeof u.location === 'number' ? u.location : u.location?.id;

        // если cityId undefined или не в выбранных городах — фильтруем
        if (!cityId || !selectedCityIds.includes(cityId)) {
          return false;
        }
      }

      // 3) Поиск по навыку (только skillCanTeach.name)
      if (q) {
        const teachSkillName = u.skillCanTeach?.name?.toLowerCase() ?? '';
        if (!teachSkillName.includes(q)) return false;
      }

      // 4) Фильтр по выбранным подкатегориям + режим (learn/teach/all)
      if (selectedSubcategoryIds.length > 0) {
        const canTeach = u.skillCanTeach
          ? selectedSubcategoryIds.includes(Number(u.skillCanTeach.subcategoryId))
          : false;

        const wantsLearnSelected = (u.subcategoriesWantToLearn ?? []).some((sc) =>
          selectedSubcategoryIds.includes(Number(sc.id))
        );

        switch (filters.skillType) {
          case 'teach':
            if (!canTeach) return false;
            break;
          case 'learn':
            if (!wantsLearnSelected) return false;
            break;
          case 'all':
            if (!canTeach && !wantsLearnSelected) return false;
            break;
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

    const byId = new Map(allUsers.map((u) => [u.id, u]));
    const snapshot = popularIds
      .map((id) => byId.get(id))
      .filter((u): u is User => Boolean(u));

    return toCardUsers(snapshot);
  }, [isMatchMode, allUsers, popularIds, toCardUsers]);

  const newUsers = useMemo(() => {
    if (isMatchMode) return [];

    return toCardUsers(
      [...allUsers]
        .sort((a, b) => {
          const dateA = a.createdAt ? Date.parse(a.createdAt) : 0;
          const dateB = b.createdAt ? Date.parse(b.createdAt) : 0;

          return dateB - dateA;
        })
        .slice(0, 3)
    );
  }, [isMatchMode, allUsers, toCardUsers]);

  const recommendedUsers = useMemo(() => {
    if (isMatchMode) return [];

    const byId = new Map(allUsers.map(u => [u.id, u]));
    const snapshot = recommendedIds
      .map(id => byId.get(id))
      .filter((u): u is User => Boolean(u));

    return toCardUsers(snapshot);
  }, [isMatchMode, allUsers, recommendedIds, toCardUsers]);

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
    if (!isAuth || !currentUserId) {
      navigate('/login');
      return;
    }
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