import React, { useState, useEffect, useRef } from 'react';
import { Icon, type IconName } from '../icons';
import styles from './NavMenu.module.scss';

interface Category {
  id: number;
  name: string;
  color: string; // business, creation, ...
  icon: IconName;
}

interface Skill {
  subcategoryId: number;
  subcategory: string;
  categoryId: number;
}

export interface NavMenuProps {
  categoriesUrl?: string; // '/db/category.json'
  skillsUrl?: string; // '/db/skills.json'
  className?: string;
}

const NavMenu: React.FC<NavMenuProps> = ({
  categoriesUrl = '/db/category.json',
  skillsUrl = '/db/skills.json',
  className = '',
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isSkillsOpen, setIsSkillsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    Promise.all([
      fetch(categoriesUrl).then((r) => r.json()),
      fetch(skillsUrl).then((r) => r.json()),
    ])
      .then(([catRes, skillRes]) => {
        setCategories(catRes.categories || []);
        setSkills(skillRes.skills || []);
      })
      .catch((err) => console.error('Failed to load nav data:', err));
  }, [categoriesUrl, skillsUrl]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsSkillsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleSkills = () => {
    setIsSkillsOpen((prev) => !prev);
  };

  const grouped = categories.map((cat) => ({
    ...cat,
    skills: skills.filter((s) => s.categoryId === cat.id),
  }));

  return (
    <nav className={`${styles.navMenu} ${className}`} ref={menuRef}>
      <ul className={styles.list}>
        {/* Простая ссылка */}
        <li className={styles.item}>
          <a href='/about' className={styles.link}>
            О проекте
          </a>
        </li>

        {/* Выпадающий пункт */}
        <li className={styles.item}>
          <button
            type='button'
            className={styles.dropdownTrigger}
            onClick={toggleSkills}
            aria-expanded={isSkillsOpen}
          >
            Все навыки
            <Icon name={isSkillsOpen ? 'chevronUp' : 'chevronDown'} className={styles.chevron} />
          </button>

          {isSkillsOpen && (
            <div className={styles.dropdownPanel}>
              {grouped.map((group) => {
                if (group.skills.length === 0) return null;

                const bgColorVar = `var(--color-tag-${group.color})`;

                return (
                  <div key={group.id} className={styles.categoryGroup}>
                    <div className={styles.categoryHeader}>
                      <div
                        className={styles.categoryIconConatiner}
                        style={{ backgroundColor: bgColorVar }}
                      >
                        <Icon name={group.icon} className={styles.categoryIcon} />
                      </div>
                      <span className={styles.categoryTitle}>{group.name}</span>
                    </div>
                    <div className={styles.skillsGrid}>
                      {group.skills.map((skill) => (
                        <div
                          key={`${skill.categoryId}-${skill.subcategoryId}`}
                          className={styles.skillItem}
                        >
                          {skill.subcategory}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </li>
      </ul>
    </nav>
  );
};

export default NavMenu;
