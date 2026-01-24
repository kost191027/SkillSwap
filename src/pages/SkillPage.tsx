import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { SkillPageUI } from './SkillPage/SkillPageUI';
import type { User, Skill } from '../api/types';
// Импортируем API-функции, когда они будут готовы
// import { getSkillById, getSkillOwner, getSimilarUsers } from '../../api/skills';

const SkillPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [skill, setSkill] = useState<Skill | null>(null);
  const [skillOwner, setSkillOwner] = useState<User | null>(null);
  const [similarUsers, setSimilarUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    const fetchSkillData = async () => {
      try {
        setIsLoading(true);
        setError(false);

        // TODO: Заменить на реальные API-запросы
        // const skillData = await getSkillById(Number(id));
        // const ownerData = await getSkillOwner(skillData.userId);
        // const similarData = await getSimilarUsers(skillData.id, skillData.subcategoryId);

        // setSkill(skillData);
        // setSkillOwner(ownerData);
        // setSimilarUsers(similarData);

        // Временная заглушка
        setTimeout(() => {
          setSkill(null);
          setSkillOwner(null);
          setSimilarUsers([]);
          setIsLoading(false);
        }, 300);
      } catch (error) {
        console.error('Error fetching skill data:', error);
        setError(true);
        setIsLoading(false);
      }
    };

    fetchSkillData();
  }, [id]);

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
    // TODO: Реализовать навигацию на страницу пользователя
    // navigate(`/profile/${userId}`);
  };

  return (
    <SkillPageUI
      skill={skill}
      skillOwner={skillOwner}
      similarUsers={similarUsers}
      isLoading={isLoading}
      error={error}
      onLikeClick={handleLikeClick}
      onShareClick={handleShareClick}
      onMoreDetailsClick={handleMoreDetailsClick}
      onMoreOptionsClick={handleMoreOptionsClick}
      onUserClick={handleUserClick}
    />
  );
};

export default SkillPage;
