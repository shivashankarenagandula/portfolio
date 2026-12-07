'use client';

import { ReactNode } from 'react';

export function Section({ id, className, children, ...props }: { id?: string; className?: string } & { children?: ReactNode }) {
  return (
    <section
      id={id}
      className={className ? `${className} py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-8` : `py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-8`}
      {...props}
    >
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  );
}

export function SectionHeader({ title, description, className, align = 'center' }: {
  title: string;
  description?: string;
  className?: string;
  align?: 'left' | 'center' | 'right';
}) {
  return (
    <div className={className ? `${className} text-${align} mb-12 lg:mb-16` : `text-${align} mb-12 lg:mb-16`}>
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-dark-900 dark:text-white tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg md:text-xl text-dark-500 dark:text-dark-400 max-w-3xl mx-auto">
          {description}
        </p>
      )}
    </div>
  );
}