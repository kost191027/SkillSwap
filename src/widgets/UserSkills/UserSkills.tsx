import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../../shared/ui/button';
import styles from './UserSkills.module.scss';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../../app/providers/store';
import { updateUser } from '../../entities/user/model';

interface UserSkill {
  id: number;
  title: string;
  description: string;
  type: 'teaching' | 'learning';
  category: string;
  imageUrl?: string;
  tags: string[];
  createdAt: string;
}

const UserSkills = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  // Берём текущего пользователя через authSlice + usersSlice
  const currentUserId = useSelector((state: RootState) => state.auth.currentUserId);
  const currentUser = useSelector((state: RootState) =>
    state.users.users.find((u) => u.id === currentUserId)
  );

  if (!currentUser) return <div className={styles.container}>Не авторизован</div>;

  // Берём навык пользователя
  const skill: UserSkill | undefined = currentUser.skillCanTeach
    ? {
        id: currentUser.skillCanTeach.id,
        title: currentUser.skillCanTeach.name,
        description: currentUser.skillCanTeach.description || '',
        type: 'teaching',
        category: 'Общее',
        imageUrl: currentUser.images?.[0], // только загруженная фотка, аватарка не используется
        tags: [],
        createdAt: new Date().toISOString(),
      }
    : undefined;

  // Навигация
  const handleAddNewSkill = () => navigate('/skills/create');
  const handleEditSkill = () => skill && navigate(`/skills/edit/${skill.id}`);
  const handleDeleteSkill = () => {
    if (!skill || !currentUser) return;
    if (window.confirm('Удалить навык?')) {
      dispatch(updateUser({ id: currentUser.id, changes: { skillCanTeach: undefined } }));
    }
  };

  const getTypeText = (type: UserSkill['type']) =>
    type === 'teaching' ? 'Я обучаю' : 'Я хочу научиться';

  const getTypeColor = (type: UserSkill['type']) =>
    type === 'teaching' ? 'var(--color-success)' : 'var(--color-warning)';

  // Если навыка нет
  if (!skill) {
    return (
      <div className={styles.container}>
        <header className={styles.header}>
          <h2 className={styles.title}>Мои навыки</h2>
          <Button variant='primary' onClick={handleAddNewSkill}>
            Добавить навык
          </Button>
        </header>

        <div className={styles.addButtonContainer}>
          <Button variant='secondary' size='full' onClick={handleAddNewSkill}>
            Добавить навык
          </Button>
        </div>

        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}></div>
          <h3>Нет навыков</h3>
          <p>Добавьте навык, чтобы делиться знаниями</p>
          <Button variant='primary' onClick={handleAddNewSkill}>
            Добавить первый навык
          </Button>
        </div>
      </div>
    );
  }

  // Показываем реальный навык пользователя
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 className={styles.title}>Мои навыки</h2>
        <Button variant='primary' onClick={handleAddNewSkill}>
          Добавить навык
        </Button>
      </header>

      <div className={styles.addButtonContainer}>
        <Button variant='secondary' size='full' onClick={handleAddNewSkill}>
          Добавить навык
        </Button>
      </div>

      <div className={styles.skillsGrid}>
        <div className={styles.skillCard}>
          <div className={styles.skillHeader}>
            <div>
              <h3 className={styles.skillTitle}>{skill.title}</h3>
              <p className={styles.skillType} style={{ color: getTypeColor(skill.type) }}>
                {getTypeText(skill.type)}
              </p>
            </div>
            <span className={styles.category}>{skill.category}</span>
          </div>

          {skill.imageUrl && (
            <div className={styles.imageContainer}>
              <img src={skill.imageUrl} alt={skill.title} />
            </div>
          )}

          <p className={styles.skillDescription}>{skill.description}</p>

          <div className={styles.actions}>
            <Button variant='primary' onClick={handleEditSkill}>
              Редактировать
            </Button>
            <Button variant='tertiary' onClick={handleDeleteSkill}>
              Удалить
            </Button>
          </div>

          <div className={styles.dates}>
            <small>Добавлен: {new Date(skill.createdAt).toLocaleDateString('ru-RU')}</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserSkills;
