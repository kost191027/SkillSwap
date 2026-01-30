import { useEffect, useRef, useState } from 'react';

type Id = number;

type BuildIds<T> = (items: T[]) => Id[];

type UseFrozenIdsOptions = {
  /** Если false — заморозка не инициализируется (например, в matchMode) */
  enabled?: boolean;
  /** Сбросить снапшот при смене значения (например currentUserId / isMatchMode) */
  resetKey?: string | number | boolean | null;
  /** Если true — очищаем ids при reset (обычно да) */
  clearOnReset?: boolean;
};

/**
 * Замораживает массив id, построенный из items, ровно один раз (пока не сменится resetKey)
 * и не пересчитывает на последующих изменениях items (например при лайках).
 */
export function useFrozenIds<T>(
  items: T[],
  buildIds: BuildIds<T>,
  options: UseFrozenIdsOptions = {}
) {
  const { enabled = true, resetKey = null, clearOnReset = true } = options;

  const [ids, setIds] = useState<Id[]>([]);
  const didInitRef = useRef(false);
  const prevResetKeyRef = useRef<typeof resetKey>(resetKey);

  // Сброс при смене resetKey
  useEffect(() => {
    if (prevResetKeyRef.current === resetKey) return;

    prevResetKeyRef.current = resetKey;
    didInitRef.current = false;

    if (clearOnReset) setIds([]);
  }, [resetKey, clearOnReset]);

  // Инициализация один раз
  useEffect(() => {
    if (!enabled) return;
    if (!items.length) return;
    if (didInitRef.current) return;

    setIds(buildIds(items));
    didInitRef.current = true;
  }, [enabled, items.length, buildIds]);

  return ids;
}
