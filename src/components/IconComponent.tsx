import { FaReact } from 'react-icons/fa';
import { MdDarkMode } from 'react-icons/md';

const IconComponent = () => (
  <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
    <FaReact size={32} title="React Icon" />
    <MdDarkMode size={32} title="Dark Mode" />
    <span>React Icons демо</span>
  </div>
);

export default IconComponent;