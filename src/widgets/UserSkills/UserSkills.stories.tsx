import type { Meta, StoryObj } from '@storybook/react';
import UserSkills from './UserSkills';
import React from 'react';

const meta: Meta<typeof UserSkills> = {
  title: 'Widgets/UserSkills',
  component: UserSkills,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof UserSkills>;

export const Default: Story = {
  name: 'С навыками',
  render: () => (
    <div
      style={{ padding: '2rem', backgroundColor: 'var(--color-background)', minHeight: '100vh' }}
    >
      <UserSkills />
    </div>
  ),
};

export const EmptyState: Story = {
  name: 'Пустое состояние',
  render: () => {
    const EmptyUserSkills = () => {
      const [skills] = React.useState<any[]>([]);

      return (
        <div
          style={{
            padding: '2rem',
            backgroundColor: 'var(--color-background)',
            minHeight: '100vh',
            maxWidth: '800px',
            margin: '0 auto',
          }}
        >
          <div
            style={{
              width: '100%',
              padding: '2rem',
              background: 'var(--color-card)',
              borderRadius: '1.5rem',
            }}
          >
            <header
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
              }}
            >
              <h2
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 600,
                  color: 'var(--color-text)',
                  margin: 0,
                }}
              >
                Мои навыки
              </h2>

              <button
                style={{
                  padding: '0.75rem 1.5rem',
                  background: 'var(--color-accent)',
                  color: 'var(--color-text)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                }}
              >
                Добавить новый навык
              </button>
            </header>

            <div
              style={{
                width: '100%',
                marginBottom: '2rem',
              }}
            >
              <button
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'var(--color-disabled)',
                  color: 'var(--color-text)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                }}
              >
                Добавить новый навык
              </button>
            </div>

            <div
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                color: 'var(--color-caption)',
              }}
            >
              <div
                style={{
                  fontSize: '48px',
                  marginBottom: '1rem',
                  color: 'var(--color-caption)',
                }}
              ></div>
              <h3
                style={{
                  margin: '1rem 0 0.5rem',
                  color: 'var(--color-text)',
                  fontSize: '1.5rem',
                }}
              >
                Пока нет навыков
              </h3>
              <p
                style={{
                  margin: '0 auto 1.5rem',
                  maxWidth: '400px',
                  lineHeight: 1.5,
                }}
              >
                Добавьте свои навыки, чтобы начать делиться знаниями или найти учителя
              </p>
              <button
                style={{
                  padding: '0.75rem 1.5rem',
                  background: 'var(--color-accent)',
                  color: 'var(--color-text)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                }}
              >
                Добавить первый навык
              </button>
            </div>
          </div>
        </div>
      );
    };

    return <EmptyUserSkills />;
  },
};

export const ManySkills: Story = {
  name: 'Много навыков',
  render: () => {
    const ManySkillsComponent = () => {
      const [skills] = React.useState<any[]>([
        {
          id: 1,
          title: 'Интенсив по игре на гитаре',
          description:
            'Научу играть ваши любимые песни на гитаре за 10 уроков. Подход для начинающих и продолжающих.',
          type: 'teaching',
          category: 'Музыка',
          imageUrl:
            'https://images.unsplash.com/photo-1511379938547-c1f69419868d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          tags: ['гитара', 'музыка', 'уроки', 'онлайн'],
          createdAt: '2024-03-01',
        },
        {
          id: 2,
          title: 'UX/UI дизайн для начинающих',
          description:
            'Хочу научиться создавать интерфейсы для мобильных приложений. Ищу ментора или курс для старта.',
          type: 'learning',
          category: 'Дизайн',
          tags: ['дизайн', 'ux/ui', 'figma', 'обучение'],
          createdAt: '2024-03-10',
        },
        {
          id: 3,
          title: 'Разговорный английский',
          description:
            'Помогу преодолеть языковой барьер и улучшить разговорные навыки. Индивидуальный подход к каждому ученику.',
          type: 'teaching',
          category: 'Языки',
          imageUrl:
            'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          tags: ['английский', 'языки', 'разговорный', 'практика'],
          createdAt: '2024-02-15',
          updatedAt: '2024-03-05',
        },
        {
          id: 4,
          title: 'Кулинария: Итальянская кухня',
          description:
            'Научу готовить настоящую итальянскую пасту, пиццу и тирамису. Все секреты от шеф-повара.',
          type: 'teaching',
          category: 'Кулинария',
          imageUrl:
            'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          tags: ['кулинария', 'италия', 'паста', 'пицца'],
          createdAt: '2024-03-12',
        },
        {
          id: 5,
          title: 'Йога для начинающих',
          description:
            'Ищу инструктора по йоге для занятий онлайн. Хочу улучшить гибкость и снять стресс.',
          type: 'learning',
          category: 'Спорт',
          tags: ['йога', 'здоровье', 'онлайн', 'медитация'],
          createdAt: '2024-03-18',
        },
        {
          id: 6,
          title: 'Веб-разработка на React',
          description:
            'Помогу освоить современную фронтенд-разработку. От основ JavaScript до продвинутых паттернов React.',
          type: 'teaching',
          category: 'Программирование',
          imageUrl:
            'https://images.unsplash.com/photo-1633356122544-f134324a6cee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
          tags: ['react', 'javascript', 'frontend', 'программирование'],
          createdAt: '2024-02-28',
          updatedAt: '2024-03-15',
        },
        {
          id: 7,
          title: 'Фотография для начинающих',
          description: 'Научу основам композиции, работы со светом и обработке фотографий.',
          type: 'teaching',
          category: 'Фотография',
          tags: ['фотография', 'композиция', 'свет', 'обработка'],
          createdAt: '2024-03-20',
        },
        {
          id: 8,
          title: 'Испанский язык',
          description: 'Хочу выучить испанский для путешествий по Латинской Америке.',
          type: 'learning',
          category: 'Языки',
          tags: ['испанский', 'языки', 'путешествия'],
          createdAt: '2024-03-22',
        },
      ]);

      return (
        <div
          style={{
            padding: '2rem',
            backgroundColor: 'var(--color-background)',
            minHeight: '100vh',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '1200px',
              margin: '0 auto',
              padding: '2rem',
              background: 'var(--color-card)',
              borderRadius: '1.5rem',
            }}
          >
            <header
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
              }}
            >
              <h2
                style={{
                  fontSize: '1.75rem',
                  fontWeight: 600,
                  color: 'var(--color-text)',
                  margin: 0,
                }}
              >
                Мои навыки
              </h2>

              <button
                style={{
                  padding: '0.75rem 1.5rem',
                  background: 'var(--color-accent)',
                  color: 'var(--color-text)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                }}
              >
                Добавить новый навык
              </button>
            </header>

            <div
              style={{
                width: '100%',
                marginBottom: '2rem',
              }}
            >
              <button
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'var(--color-disabled)',
                  color: 'var(--color-text)',
                  border: 'none',
                  borderRadius: '0.75rem',
                  cursor: 'pointer',
                }}
              >
                Добавить новый навык
              </button>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '1.5rem',
              }}
            >
              {skills.map((skill) => (
                <div
                  key={skill.id}
                  style={{
                    background: 'var(--color-background)',
                    borderRadius: '1rem',
                    padding: '1.5rem',
                    border: '1px solid var(--color-border)',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '1rem',
                    }}
                  >
                    <div>
                      <h3
                        style={{
                          fontSize: '1.25rem',
                          fontWeight: 600,
                          color: 'var(--color-text)',
                          margin: '0 0 0.5rem 0',
                        }}
                      >
                        {skill.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.875rem',
                          color: skill.type === 'teaching' ? '#10b981' : '#f59e0b',
                          margin: 0,
                        }}
                      >
                        {skill.type === 'teaching' ? 'Я обучаю' : 'Я хочу научиться'}
                      </p>
                    </div>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        background: 'var(--color-accent)',
                        color: 'var(--color-text)',
                        borderRadius: '0.5rem',
                        fontSize: '0.875rem',
                      }}
                    >
                      {skill.category}
                    </span>
                  </div>

                  {skill.imageUrl && (
                    <div
                      style={{
                        width: '100%',
                        height: '200px',
                        marginBottom: '1rem',
                        borderRadius: '0.75rem',
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={skill.imageUrl}
                        alt={skill.title}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </div>
                  )}

                  <p
                    style={{
                      color: 'var(--color-text)',
                      lineHeight: 1.5,
                      marginBottom: '1rem',
                      fontSize: '0.95rem',
                    }}
                  >
                    {skill.description}
                  </p>

                  {skill.tags.length > 0 && (
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.5rem',
                        marginBottom: '1rem',
                      }}
                    >
                      {skill.tags.map((tag: string, index: number) => (
                        <span
                          key={index}
                          style={{
                            padding: '0.25rem 0.75rem',
                            background: 'var(--color-disabled)',
                            borderRadius: '1rem',
                            fontSize: '0.75rem',
                            color: 'var(--color-caption)',
                          }}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div
                    style={{
                      display: 'flex',
                      gap: '0.5rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--color-border)',
                    }}
                  >
                    <button
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'var(--color-accent)',
                        color: 'var(--color-text)',
                        border: 'none',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        flex: 1,
                      }}
                    >
                      Редактировать
                    </button>
                    <button
                      style={{
                        padding: '0.5rem 1rem',
                        background: 'transparent',
                        color: 'var(--color-caption)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '0.5rem',
                        cursor: 'pointer',
                        flex: 1,
                      }}
                    >
                      Удалить
                    </button>
                  </div>

                  <div
                    style={{
                      marginTop: '1rem',
                      fontSize: '0.75rem',
                      color: 'var(--color-caption)',
                    }}
                  >
                    Добавлен: {new Date(skill.createdAt).toLocaleDateString('ru-RU')}
                    {skill.updatedAt &&
                      ` • Обновлен: ${new Date(skill.updatedAt).toLocaleDateString('ru-RU')}`}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    };

    return <ManySkillsComponent />;
  },
};
