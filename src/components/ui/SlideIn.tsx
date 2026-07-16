'use client';

import { type ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface SlideInProps {
  direction?: 'up' | 'left' | 'right';
  delay?: number;
  className?: string;
  children: ReactNode;
}

const animationClassMap: Record<string, string> = {
  up: 'animate-slide-up',
  left: 'animate-slide-left',
  right: 'animate-slide-right',
};

export default function SlideIn({
  direction = 'up',
  delay = 0,
  className = '',
  children,
}: SlideInProps) {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1, triggerOnce: true });

  const animationClass = isInView ? animationClassMap[direction] : 'pre-animate';

  return (
    <div
      ref={ref}
      className={`${animationClass} ${className}`}
      style={delay > 0 ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
