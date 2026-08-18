'use client';

import React from 'react';
import Link from 'next/link';
import { Layers, CheckSquare, RefreshCw, AlertTriangle, LayoutDashboard } from 'lucide-react';

export function TopNav() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-wider text-lg">
            <span className="bg-black text-white px-2 py-0.5 rounded text-xs">EMMER</span>
            <span>OS</span>
          </Link>

          <nav className="hidden md:flex items-center gap-4 text-sm font-medium text-zinc-600 dark:text-zinc-400">
            <Link href="/" className="hover:text-black dark:hover:text-white flex items-center gap-1.5">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </Link>
            <Link href="/checklists" className="hover:text-black dark:hover:text-white flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4" /> Checklists
            </Link>
            <Link href="/shift-handover" className="hover:text-black dark:hover:text-white flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4" /> Cambio de Turno
            </Link>
            <Link href="/shortages" className="hover:text-black dark:hover:text-white flex items-center gap-1.5 text-rose-600 dark:text-rose-400">
              <AlertTriangle className="w-4 h-4" /> Faltantes
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
