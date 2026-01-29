import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Button } from '../../shared/ui/button';
import { Text } from '../../shared/ui/text';
import styles from './RegistrationStep3Modal.module.css';

interface RegistrationStep3ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onEdit: () => void;
  skillTitle: string;
  skillCategory: string;
  skillDescription: string;
}

export const RegistrationStep3Modal: React.FC<RegistrationStep3ModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  onEdit,
  skillTitle,
  skillCategory,
  skillDescription,
}) => {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.container} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <Text variant='h2' className={styles.title}>
            SkillSwap
          </Text>
          <Text variant='body' className={styles.subtitle}>
            Шаг 3 из 3
          </Text>
        </div>

        {/* Прогресс */}
        <div className={styles.progress}>
          <div className={styles.progressStep}>
            <div className={`${styles.stepCircle} ${styles.active}`}>1</div>
            <Text variant='caption' className={styles.stepText}>
              Профиль
            </Text>
          </div>
          <div className={styles.progressLine}></div>
          <div className={styles.progressStep}>
            <div className={`${styles.stepCircle} ${styles.active}`}>2</div>
            <Text variant='caption' className={styles.stepText}>
              Навыки
            </Text>
          </div>
          <div className={styles.progressLine}></div>
          <div className={styles.progressStep}>
            <div className={`${styles.stepCircle} ${styles.active}`}>3</div>
            <Text variant='caption' className={styles.stepText}>
              Предложение
            </Text>
          </div>
        </div>

        {/* Контент */}
        <div className={styles.content}>
          <div className={styles.section}>
            <Text variant='h3' className={styles.sectionTitle}>
              Ваше предложение
            </Text>
            <Text variant='body' className={styles.sectionDescription}>
              Пожалуйста, проверьте и подтвердите правильность данных
            </Text>
          </div>

          <div className={styles.divider}></div>

          {/* Карточка предложения */}
          <div className={styles.offerCard}>
            <Text variant='h4' className={styles.skillTitle}>
              {skillTitle}
            </Text>
            <Text variant='body' className={styles.skillCategory}>
              {skillCategory}
            </Text>
            <Text variant='body' className={styles.skillDescription}>
              {skillDescription}
            </Text>

            <div className={styles.buttons}>
              <Button
                variant='secondary'
                size='content'
                onClick={onEdit}
                className={styles.editButton}
              >
                Редактировать
              </Button>
              <Button
                variant='primary'
                size='content'
                onClick={onConfirm}
                className={styles.confirmButton}
              >
                Готово
              </Button>
            </div>
          </div>

          {/* Картинки */}
          <div className={styles.imagesSection}>
            <Text variant='h3' className={styles.imagesTitle}>
              Картинки:
            </Text>
            <div className={styles.imagesContainer}>
              {[1, 2, 3].map((num) => (
                <div key={num} className={styles.imagePlaceholder}>
                  {num}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>,
    modalRoot
  );
};
