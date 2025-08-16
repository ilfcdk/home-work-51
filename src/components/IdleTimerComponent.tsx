import { useIdleTimer } from 'react-idle-timer';
import { useRef, useState } from 'react';
import { toast } from 'react-toastify';

const IdleTimerComponent = () => {
  const [isIdle, setIsIdle] = useState(false);
  const lastActive = useRef<Date | null>(null);

  const onIdle = () => {
    setIsIdle(true);
    toast.warning('Ви неактивні. Сесія скоро завершиться.');
  };

  const onActive = () => {
    setIsIdle(false);
    toast.success('Ласкаво просимо назад!');
  };

  const onAction = () => {
    lastActive.current = new Date();
  };

  useIdleTimer({
    timeout: 1000 * 60 * 2, // 2 хвилини бездіяльності
    throttle: 500,          // обмеження частоти обробників
    onIdle,
    onActive,
    onAction,
    crossTab: true,         // синхронізація між вкладками
  });

  return (
    <div>
      <p>Статус: {isIdle ? 'Неактивний' : 'Активний'}</p>
      <p>Остання дія: {lastActive.current?.toLocaleTimeString() ?? '—'}</p>
    </div>
  );
};

export default IdleTimerComponent;