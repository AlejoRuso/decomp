import { ReactNode } from 'react';

interface WidgetsGridProps {
  children: ReactNode;
}

/** Адаптивная сетка для виджетов с переносом на новую строку */
export const WidgetsGrid = ({ children }: WidgetsGridProps) => (
  <div style={{
    display: 'flex',
    flexWrap: 'wrap',
    gap: '15px',
    marginTop: '20px'
  }}>
    {children}
  </div>
);