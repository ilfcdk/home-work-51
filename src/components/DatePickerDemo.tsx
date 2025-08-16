import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const DatePickerDemo = () => {
  const [date, setDate] = useState<Date | null>(new Date());
  return (
    <div style={{ display: 'grid', gap: 8 }}>
      <DatePicker
        selected={date}
        onChange={(d) => setDate(d)}
        dateFormat="dd.MM.yyyy"
        placeholderText="Оберіть дату"
        isClearable
        showPopperArrow
      />
      <p>Обрана дата: {date ? date.toLocaleDateString() : '—'}</p>
    </div>
  );
};

export default DatePickerDemo;