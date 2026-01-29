import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SkillPageUI } from './SkillPage/SkillPageUI';
import type { User, Skill } from '../api/types';
// Импортируем API-функции, когда они будут готовы
// import { getSkillById, getSkillOwner, getSimilarUsers } from '../../api/skills';
import { useAppSelector } from '../app/providers/store';
import { selectSkillById } from '../entities/skills/model';
import { selectAllUsers } from '../entities/user/model';
import { selectCurrentUser } from '../entities/user/model/selectors';
import {
  selectSubcategoryById,
  selectSubcategoryIdsByCategoryId,
} from '../entities/subcategory/model/selectors';

export interface UserWithSkill extends Omit<User, 'skillCanTeach' | 'subcategoriesWantToLearn'> {
  skillCanTeach: Skill;
  location: { id: number; name: string };
  subcategoriesWantToLearn?: {
    [x: string]: any;
    id: number;
    name: string;
  }[];
}

const SkillPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const authUser = useAppSelector(selectCurrentUser);
  //console.log('authUser:', authUser);

  const skillData = useAppSelector(selectSkillById(Number(id)));
  //console.log('Skill data:', skillData);

  const subcategoryInfo = useAppSelector(selectSubcategoryById(skillData?.subcategoryId ?? -1));
  //console.log('Subcategory data:', subcategoryInfo);

  const categoryInfo = useAppSelector(
    selectSubcategoryIdsByCategoryId(subcategoryInfo?.categoryId ?? -1)
  );
  //console.log('Category data:', categoryInfo);

  const allUsers = useAppSelector(selectAllUsers) as unknown as UserWithSkill[];
  //console.log('All users from store:', allUsers);

  //в первом вариант в походие мог попасть и текущий пользователь
  // const similarUsersData = useMemo(() => {
  //   if (!categoryInfo?.length) return [];
  //   return allUsers.filter((user) => categoryInfo.includes(user.skillCanTeach?.id ?? -1));
  // }, [allUsers, categoryInfo]);
  //во втором варианте исключаем текущего пользователя из похожих
  const similarUsersData = useMemo(() => {
    if (!categoryInfo?.length || !skillData?.id) return [];

    return allUsers.filter((user) => {
      const skillId = user.skillCanTeach?.id;

      return skillId !== undefined && categoryInfo.includes(skillId) && skillId !== skillData.id;
    });
  }, [allUsers, categoryInfo, skillData]);
  //console.log('Similar users data:', similarUsersData);

  const ownerData = useMemo<UserWithSkill | undefined>(() => {
    if (!skillData || !allUsers) return undefined;

    return allUsers.find((user) => {
      const skill = user.skillCanTeach as unknown as Skill | number;

      return typeof skill === 'object' && skill !== null && skill.id === skillData.id;
    }) as UserWithSkill | undefined;
  }, [allUsers, skillData]);
  //console.log('Derived owner data:', ownerData);

  const isLiked = authUser?.likedUserIds?.includes(ownerData?.id ?? -1) ?? false;
  //console.log('isLiked?:', isLiked);

  const handleLikeClick = (skillId: number) => {
    console.log('Лайк для навыка:', skillId);
    // TODO: Реализовать API-запрос для лайка
    // await likeSkill(skillId);
  };

  const handleShareClick = (skillId: number) => {
    console.log('Поделиться навыком:', skillId);
    // TODO: Реализовать логику шаринга
  };

  const handleMoreDetailsClick = (skillId: number) => {
    console.log('Подробнее о навыке:', skillId);
    // TODO: Реализовать навигацию или модальное окно
  };

  const handleMoreOptionsClick = (skillId: number) => {
    console.log('Дополнительные опции для:', skillId);
    // TODO: Реализовать меню дополнительных опций
  };

  const handleUserClick = (userId: number) => {
    console.log('Переход к пользователю:', userId);

    navigate(`/skill/${userId}`);
  };

  return (
    <SkillPageUI
      skill={ownerData?.skillCanTeach ?? null}
      skillOwner={ownerData ?? null}
      similarUsers={similarUsersData}
      isLoading={!ownerData}
      isLiked={isLiked}
      error={!ownerData}
      onLikeClick={handleLikeClick}
      onShareClick={handleShareClick}
      onMoreDetailsClick={handleMoreDetailsClick}
      onMoreOptionsClick={handleMoreOptionsClick}
      onUserClick={handleUserClick}
    />
  );
};

export default SkillPage;
