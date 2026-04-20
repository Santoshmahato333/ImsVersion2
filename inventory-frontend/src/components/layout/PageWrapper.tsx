'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface PageWrapperProps {
  children: ReactNode;
}

export function PageWrapper({ children }: PageWrapperProps) {
  return (
    <div className="min-h-screen bg-secondary-50">
      <Sidebar />
      <Header />
      <main className="md:ml-64 mt-16 p-6 transition-all duration-300">
        {children}
      </main>
    </div>
  );
}
