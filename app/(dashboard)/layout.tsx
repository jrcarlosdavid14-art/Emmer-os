import React from 'react';
import { TopNav } from '@/components/modules/layout/top-nav';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950">
      <TopNav />
      <main className="flex-1 py-6">
        {children}
      </main>
    </div>
  );
}
