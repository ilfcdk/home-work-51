import Modal from 'react-modal';
import { useEffect } from 'react';
import { useToggle } from '../utils/hooks';
import Button from './Button';

Modal.setAppElement('#root');

const ModalDemo = () => {
  const { value, on, off } = useToggle(false);

  useEffect(() => {
    // При відкритій модалці блокуємо скролл body (опційно)
    document.body.style.overflow = value ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [value]);

  return (
    <div>
      <Button onClick={on}>Відкрити модалку</Button>
      <Modal
        isOpen={value}
        onRequestClose={off}
        style={{
          content: { inset: '10% 20%', borderRadius: 16 },
          overlay: { backgroundColor: 'rgba(0,0,0,0.5)' },
        }}
      >
        <h3>Привіт з модалки</h3>
        <p>Тут може бути будь-який контент.</p>
        <Button onClick={off}>Закрити</Button>
      </Modal>
    </div>
  );
};

export default ModalDemo;