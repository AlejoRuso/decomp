import type { FC, ReactNode } from 'react';

interface WidgetProps {
  title: string;
  children: ReactNode;
}

/** Базовый компонент для всех виджетов */
export const Widget: FC<WidgetProps> = ({ title, children }) => (
  <section>
    <h3>{title}</h3>
    {children}
  </section>
);