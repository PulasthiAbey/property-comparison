"use client";

import Link from "next/link";
import { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className='min-h-screen bg-slate-50 text-slate-900'>
      <header className='border-b bg-white'>
        <div className='mx-auto max-w-5xl px-4 py-3 flex justify-between items-center'>
          <Link href='/'>
            <span className='font-semibold'>Property Comparison</span>
          </Link>
          <Link
            href='/new'
            className='rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white'
          >
            New comparison
          </Link>
        </div>
      </header>
      <main className='mx-auto max-w-5xl px-4 py-6'>{children}</main>
    </div>
  );
}
