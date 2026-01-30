import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';
import { Button } from '../../shared/ui/button';
import { Icon } from '../../shared/ui/icons';
import styles from './ExchangeProposedModal.module.scss';

type Variant = 'success' | 'self';

interface ExchangeProposedModalProps {
  isOpen: boolean;
  onClose: () => void;
  variant?: Variant;
}

const contentByVariant: Record<Variant, { title: string; subtitle: string }> = {
  success: {
    title: 'Вы предложили обмен',
    subtitle: 'Теперь дождитесь подтверждения. Вам придёт уведомление',
  },
  self: {
    title: 'Нельзя предложить обмен самому себе',
    subtitle: 'Выберите навык другого пользователя, чтобы предложить обмен',
  },
};

function lockBodyScroll() {
  const body = document.body;

  const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
  const prevOverflow = body.style.overflow;
  const prevPaddingRight = body.style.paddingRight;

  body.style.overflow = 'hidden';
  if (scrollBarWidth > 0) {
    body.style.paddingRight = `${scrollBarWidth}px`;
  }

  return () => {
    body.style.overflow = prevOverflow;
    body.style.paddingRight = prevPaddingRight;
  };
}

function ExchangeProposedModal({
  isOpen,
  onClose,
  variant = 'success',
}: ExchangeProposedModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const unlock = lockBodyScroll();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      unlock();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const modalRoot = document.getElementById('modal-root');
  if (!modalRoot) return null;

  const { title, subtitle } = contentByVariant[variant];

  return ReactDOM.createPortal(
    <div className={styles.overlay} onClick={onClose} role='presentation'>
      <div
        className={styles.container}
        onClick={(e) => e.stopPropagation()}
        role='dialog'
        aria-modal='true'
      >
        <div className={styles.iconWrap}>
          <Icon name='notification' className={styles.icon} />
        </div>

        <h3 className={styles.title}>{title}</h3>
        <p className={styles.subtitle}>{subtitle}</p>

        <div className={styles.actions}>
          <Button variant='primary' size='full' onClick={onClose}>
            Готово
          </Button>
        </div>
      </div>
    </div>,
    modalRoot
  );
}

export default ExchangeProposedModal;
