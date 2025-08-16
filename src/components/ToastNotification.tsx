import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Button from './Button';

const ToastNotification = () => {
  const showSuccess = () => toast.success('Успішно збережено!');
  const showError = () => toast.error('Сталася помилка :(');
  const showWarning = () => toast.warning('Увага! Перевірте дані.');

  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <Button onClick={showSuccess}>Success</Button>
        <Button onClick={showError}>Error</Button>
        <Button onClick={showWarning}>Warning</Button>
      </div>
      {/* Контейнер можна розмістити один раз у корені додатка */}
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
    </div>
  );
};

export default ToastNotification;