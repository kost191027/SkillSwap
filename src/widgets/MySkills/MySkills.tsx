import React, { useState } from 'react';
import { Button } from '../../shared/ui/button';
import styles from './MySkills.module.scss';

interface Skill {
  id: number;
  title: string;
  description: string;
  type: 'teaching' | 'learning';
  category: string;
  imageUrl?: string;
  tags: string[];
  createdAt: string;
  updatedAt?: string;
}

export const MySkills = () => {
  const [skills, setSkills] = useState<Skill[]>([
    {
      id: 1,
      title: 'Интенсив по игре на гитаре',
      description: 'Научу играть ваши любимые песни на гитаре за 10 уроков. Подход для начинающих и продолжающих.',
      type: 'teaching',
      category: 'Музыка',
      imageUrl: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      tags: ['гитара', 'музыка', 'уроки', 'онлайн'],
      createdAt: '2024-03-01',
    },
    {
      id: 2,
      title: 'UX/UI дизайн для начинающих',
      description: 'Хочу научиться создавать интерфейсы для мобильных приложений. Ищу ментора или курс для старта.',
      type: 'learning',
      category: 'Дизайн',
      tags: ['дизайн', 'ux/ui', 'figma', 'обучение'],
      createdAt: '2024-03-10',
    },
    {
      id: 3,
      title: 'Разговорный английский',
      description: 'Помогу преодолеть языковой барьер и улучшить разговорные навыки. Индивидуальный подход к каждому ученику.',
      type: 'teaching',
      category: 'Языки',
      imageUrl: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
      tags: ['английский', 'языки', 'разговорный', 'практика'],
      createdAt: '2024-02-15',
      updatedAt: '2024-03-05',
    },
  ]);

  const handleAddNewSkill = () => {
    // Навигация на страницу создания навыка
    window.location.href = '/skills/create';
  };

  const handleEditSkill = (id: number) => {
    // Навигация на страницу редактирования навыка
    window.location.href = `/skills/edit/${id}`;
  };

  const handleDeleteSkill = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить этот навык?')) {
      setSkills(prev => prev.filter(skill => skill.id !== id));
    }
  };

  const getTypeText = (type: Skill['type']): string => {
    return type === 'teaching' ? 'Я обучаю' : 'Я хочу научиться';
  };

  const getTypeColor = (type: Skill['type']): string => {
    return type === 'teaching' ? 'var(--color-success)' : 'var(--color-warning)';
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h2 className={styles.title}>Мои навыки</h2>
        <Button
          variant="primary"
          onClick={handleAddNewSkill}
        >
          Добавить новый навык
        </Button>
      </header>

      <div className={styles.addButtonContainer}>
        <Button
          variant="secondary"
          size="full"
          onClick={handleAddNewSkill}
        >
          Добавить новый навык
        </Button>
      </div>

      {skills.length === 0 ? (
        <div className={styles.emptyState}>
          <div className={styles.emptyIcon}></div>
          <h3>Пока нет навыков</h3>
          <p>Добавьте свои навыки, чтобы начать делиться знаниями или найти учителя</p>
          <Button variant="primary" onClick={handleAddNewSkill}>
            Добавить первый навык
          </Button>
        </div>
      ) : (
        <div className={styles.skillsGrid}>
          {skills.map((skill) => (
            <div key={skill.id} className={styles.skillCard}>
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

              {skill.tags.length > 0 && (
                <div className={styles.tagsContainer}>
                  {skill.tags.map((tag, index) => (
                    <span key={index} className={styles.tag}>
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              <div className={styles.actions}>
                <Button
                  variant="primary"
                  onClick={() => handleEditSkill(skill.id)}
                >
                  Редактировать
                </Button>
                <Button
                  variant="tertiary"
                  onClick={() => handleDeleteSkill(skill.id)}
                >
                  Удалить
                </Button>
              </div>

              <div className={styles.dates}>
                <small>
                  Добавлен: {new Date(skill.createdAt).toLocaleDateString('ru-RU')}
                  {skill.updatedAt && ` • Обновлен: ${new Date(skill.updatedAt).toLocaleDateString('ru-RU')}`}
                </small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MySkills;