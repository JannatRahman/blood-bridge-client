import React from 'react';

export default function SectionHeader({ badge, title, description, className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center text-center mb-12 max-w-2xl mx-auto ${className}`}>
      {badge && (
        <span className="badge-tag mb-3">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed mt-3">
          {description}
        </p>
      )}
    </div>
  );
}
