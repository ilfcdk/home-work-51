import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const data = [
  { name: 'Січ', uv: 400 },
  { name: 'Лют', uv: 300 },
  { name: 'Бер', uv: 200 },
  { name: 'Кві', uv: 278 },
  { name: 'Тра', uv: 189 },
  { name: 'Чер', uv: 239 },
  { name: 'Лип', uv: 349 },
];

const ChartDemo = () => (
  <div style={{ width: '100%', height: 300 }}>
    <ResponsiveContainer>
      <LineChart data={data} margin={{ top: 10, right: 20, bottom: 0, left: 0 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="uv" stroke="#0ea5e9" strokeWidth={2} dot={false} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default ChartDemo;