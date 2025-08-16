import { useState, useEffect } from 'react';
import { ClipLoader } from 'react-spinners';

const SpinnerDemo = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{ minHeight: 80, display: 'grid', placeItems: 'center' }}>
      {loading ? <ClipLoader size={42} /> : <span>Дані завантажено ✔</span>}
    </div>
  );
};

export default SpinnerDemo;