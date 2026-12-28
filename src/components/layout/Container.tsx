import type { ReactNode } from 'react';

type ContainerElement = 'div' | 'section' | 'main' | 'header' | 'footer';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ContainerElement;
}

export function Container({ children, className = '', as: Component = 'div' }: ContainerProps) {
  return (
    <Component className={`mx-auto w-full max-w-5xl px-6 sm:px-8 ${className}`.trim()}>
      {children}
    </Component>
  );
}
