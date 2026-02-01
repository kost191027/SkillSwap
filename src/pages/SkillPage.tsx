import React, { useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SkillPageUI } from './SkillPage/SkillPageUI';
import type { User, Skill, Subcategory } from '../api/types';
import { useAppDispatch, useAppSelector } from '../app/providers/store';

import { selectSkillById, selectSkillsLoading } from '../entities/skills/model';
import { selectAllUsers, toggleLike } from '../entities/user/model';
import { selectCurrentUser } from '../entities/user/model/selectors';

import {
  selectSubcategoryById,
  selectSubcategories,
} from '../entities/subcategory/model/selectors';

import { createRequest, selectHasPendingRequest } from '../features/requests';

export interface UserWithSkill extends Omit<User, 'skillCanTeach' | 'subcategoriesWantToLearn'> {
  skillCanTeach: Skill;
  location: { id: number; name: string };
  subcategoriesWantToLearn?: Subcategory[];
}

const SkillPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const authUser = useAppSelector(selectCurrentUser);

  const skillData = useAppSelector(selectSkillById(Number(id)));
  const skillsLoading = useAppSelector(selectSkillsLoading);

  const subcategoryInfo = useAppSelector(selectSubcategoryById(skillData?.subcategoryId ?? -1));

  const subcategories = useAppSelector(selectSubcategories);
  const categoryInfo = useMemo(() => {
    if (!subcategoryInfo?.categoryId) return [];
    return subcategories
      .filter((item) => item.categoryId === subcategoryInfo.categoryId)
      .map((item) => item.id);
  }, [subcategories, subcategoryInfo]);

  const allUsers = useAppSelector(selectAllUsers) as unknown as UserWithSkill[];
  const usersLoading = useAppSelector((state) => state.users.isLoading);

  const similarUsersData = useMemo(() => {
    if (!categoryInfo?.length || !skillData?.id) return [];

    return allUsers.filter((user) => {
      const skillId = user.skillCanTeach?.id;
      return skillId !== undefined && categoryInfo.includes(skillId) && skillId !== skillData.id;
    });
  }, [allUsers, categoryInfo, skillData]);

  const ownerData = useMemo<UserWithSkill | undefined>(() => {
    if (!skillData || !allUsers) return undefined;

    return allUsers.find((user) => {
      return user.skillCanTeach?.id === skillData.id;
    });
  }, [allUsers, skillData]);

  const isLiked = authUser?.likedUserIds?.includes(ownerData?.id ?? -1) ?? false;

  const [liked, setLiked] = React.useState(isLiked);

  const pendingSkillId = ownerData?.skillCanTeach?.id ?? -1;
  const pendingFromUserId = authUser?.id ?? -1;
  const pendingToUserId = ownerData?.id ?? -1;

  const pendingRequestArgs = useMemo(
    () => ({
      skillId: pendingSkillId,
      fromUserId: pendingFromUserId,
      toUserId: pendingToUserId,
    }),
    [pendingSkillId, pendingFromUserId, pendingToUserId]
  );
  const pendingRequestSelector = useMemo(
    () => selectHasPendingRequest(pendingRequestArgs),
    [pendingRequestArgs]
  );
  const requestSent = useAppSelector(pendingRequestSelector);

  const isOwner = (authUser?.id ?? -1) === (ownerData?.id ?? -2);

  const handleLikeClick = (skillId: number) => {
    if (!authUser || !ownerData) return;
    setLiked((prev) => !prev);
    dispatch(
      toggleLike({
        currentUserId: authUser.id,
        targetUserId: ownerData.id,
      })
    );
    console.log('Лайк для навыка:', skillId);
  };

  const handleShareClick = (skillId: number) => {
    console.log('Поделиться навыком:', skillId);
  };

  const handleMoreDetailsClick = (skillId: number) => {
    if (!authUser || !ownerData) return;
    if (authUser.id === ownerData.id) return;

    dispatch(
      createRequest({
        skillId,
        fromUserId: authUser.id,
        toUserId: ownerData.id,
      })
    );
  };

  const handleMoreOptionsClick = (skillId: number) => {
    console.log('Доп опции:', skillId);
  };

  const handleUserClick = (userId: number) => {
    navigate(`/skill/${userId}`);
  };

  const isDataLoading = usersLoading || skillsLoading;
  const hasData = !isDataLoading && Boolean(skillData);
  const hasOwner = Boolean(ownerData);
  const showError = !isDataLoading && (!hasData || !hasOwner);

  return (
    <SkillPageUI
      skill={ownerData?.skillCanTeach ?? null}
      skillOwner={ownerData ?? null}
      similarUsers={similarUsersData}
      isLoading={isDataLoading}
      isLiked={liked}
      requestSent={requestSent}
      isOwner={isOwner}
      error={showError}
      onLikeClick={handleLikeClick}
      onShareClick={handleShareClick}
      onMoreDetailsClick={handleMoreDetailsClick}
      onMoreOptionsClick={handleMoreOptionsClick}
      onUserClick={handleUserClick}
    />
  );
};

export default SkillPage;
