import { useCallback, useState } from 'react';

// Простіший спосіб перемикати булеві стани (для модалки, тултіпів тощо)
export const useToggle = (initial = false) => {
  const [value, setValue] = useState<boolean>(initial);
  const on = useCallback(() => setValue(true), []);
  const off = useCallback(() => setValue(false), []);
  const toggle = useCallback(() => setValue(v => !v), []);
  return { value, on, off, toggle };
};