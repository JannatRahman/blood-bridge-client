'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { ShieldExclamation } from '@gravity-ui/icons';
import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function UnauthorizedPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 antialiased selection:bg-red-200 dark:selection:bg-rose-900 relative">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle variant="surface" />
      </div>
      <div className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 text-center shadow-sm transition-all duration-300 hover:shadow-md animate-fade-in">

        {/* Gravity UI Icon Container */}
        <div className="w-20 h-20 bg-red-50 dark:bg-rose-950/50 text-red-600 dark:text-rose-400 rounded-full flex items-center justify-center mx-auto mb-6 border border-red-100 dark:border-rose-900/50">
          <ShieldExclamation width={40} height={40} strokeWidth={1.5} />
        </div>

        {/* Header Badging */}
        <span className="inline-block text-xs font-semibold text-red-600 dark:text-rose-400 bg-red-50 dark:bg-rose-950/50 px-3 py-1 rounded-full uppercase tracking-wider mb-4 border border-red-100/50 dark:border-rose-900/50">
          Error 403 • Restricted
        </span>

        {/* Typography */}
        <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 tracking-tight mb-2">
          Access Denied
        </h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-8">
          You do not have the required permissions to view this resource. Please log in with an authorized account or contact support if you believe this is an error.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <Link href='/login'>
            <button
              onClick={() => router.push('/login')}
              className="w-full bg-red-600 hover:bg-red-700 text-white 
              cursor-pointer
              font-medium text-sm py-3 px-4 rounded-xl shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              Log In
            </button>
          </Link>

          <Link href='/'>
            <button
              onClick={() => router.back()}
              className="w-full bg-white dark:bg-slate-800
              cursor-pointer
              hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 font-medium text-sm py-3 px-4 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-slate-500 focus:ring-offset-2 dark:focus:ring-offset-slate-900"
            >
              Go Back
            </button>
          </Link>
        </div>

      </div>
    </div>
  );
}