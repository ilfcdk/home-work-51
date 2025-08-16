import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';

const TooltipDemo = () => (
  <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
    <a data-tooltip-id="tt" data-tooltip-content="Докладніше про посилання">Наведи на мене</a>
    <span data-tooltip-id="tt" data-tooltip-content="Підказка на іконці">ℹ️</span>

    <Tooltip id="tt" place="bottom" />
  </div>
);

export default TooltipDemo;
