import CountUp from 'react-countup';
import Button from './Button';
import { useToggle } from '../utils/hooks';

const CountUpDemo = () => {
  const { value, toggle } = useToggle(false);
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <div style={{ fontSize: 28, fontWeight: 700 }}>
        {value ? (
          <CountUp end={10000} duration={2.5} separator="," prefix=": " suffix=" грн" />
        ) : (
          '—'
        )}
      </div>
      <Button onClick={toggle}>{value ? 'Скинути' : 'Запустити'}</Button>
    </div>
  );
};

export default CountUpDemo;