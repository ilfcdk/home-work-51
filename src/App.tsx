// src/App.tsx
import { Suspense, lazy } from 'react';
import IconComponent from './components/IconComponent';
import ToastNotification from './components/ToastNotification';
import IdleTimerComponent from './components/IdleTimerComponent';
import ModalDemo from './components/ModalDemo';
import TooltipDemo from './components/TooltipDemo';
import CountUpDemo from './components/CountUpDemo';
import ColorPickers from './components/ColorPickers';
import DatePickerDemo from './components/DatePickerDemo';

// Ліниве завантаження "важчих" компонентів
const SpinnerDemo = lazy(() => import('./components/SpinnerDemo'));
const ChartDemo = lazy(() => import('./components/ChartDemo'));

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section
    style={{
      padding: '1rem',
      border: '1px solid #e2e8f0',
      borderRadius: 16,
      display: 'grid',
      gap: 12,
    }}
  >
    <h3 style={{ margin: 0 }}>{title}</h3>
    {children}
  </section>
);

export default function App() {
  return (
    <main
      style={{
        padding: 24,
        display: 'grid',
        gap: 16,
        gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
        alignItems: 'start',
      }}
    >
      <Section title="React Icons">
        <IconComponent />
      </Section>

      <Section title="React Toastify">
        <ToastNotification />
      </Section>

      <Section title="React Idle Timer">
        <IdleTimerComponent />
      </Section>

      <Section title="React Modal">
        <ModalDemo />
      </Section>

      <Section title="React Tooltip">
        <TooltipDemo />
      </Section>

      <Section title="React CountUp">
        <CountUpDemo />
      </Section>

      <Section title="Color Pickers (react-color & react-colorful)">
        <ColorPickers />
      </Section>

      <Section title="React Date Picker">
        <DatePickerDemo />
      </Section>

      <Suspense fallback={<div>Завантаження SpinnerDemo…</div>}>
        <Section title="React Spinners (lazy)">
          <SpinnerDemo />
        </Section>
      </Suspense>

      <Suspense fallback={<div>Завантаження ChartDemo…</div>}>
        <Section title="Recharts (lazy)">
          <ChartDemo />
        </Section>
      </Suspense>
    </main>
  );
}
