import { useState } from 'react';
import { SketchPicker } from 'react-color';
import { HexColorPicker } from 'react-colorful';

const ColorPickers = () => {
  const [colorA, setColorA] = useState('#0ea5e9');
  const [colorB, setColorB] = useState('#22c55e');

  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <div>
        <h4>react-color (SketchPicker)</h4>
        <SketchPicker color={colorA} onChangeComplete={c => setColorA(c.hex)} />
        <p>Обраний: <b>{colorA}</b></p>
      </div>
      <div>
        <h4>react-colorful (HexColorPicker)</h4>
        <HexColorPicker color={colorB} onChange={setColorB} />
        <p>Обраний: <b>{colorB}</b></p>
      </div>
    </div>
  );
};

export default ColorPickers;
