'use client';

import React, { useState } from 'react';
import { TaskExecutionCard } from '@/components/modules/checklists/execution-card';
import { CheckCircle, Clock, Sparkles } from 'lucide-react';

export default function ExecuteChecklistPage() {
  const [tasks, setTasks] = useState([
    { id: 'resp-1', title: 'Verificar temperatura de cámaras frigoríficas (2-4°C)', priority: 'high' as const, requiresPhoto: true, isCompleted: false },
    { id: 'resp-2', title: 'Purga y calibración de molinos espresso', priority: 'critical' as const, requiresPhoto: false, isCompleted: true },
    { id: 'resp-3', title: 'Revisión de stock de leche vegetal y de vaca', priority: 'medium' as const, requiresPhoto: false, isCompleted: false },
    { id: 'resp-4', title: 'Sanitizar superficies de trabajo y prensa', priority: 'high' as const, requiresPhoto: false, isCompleted: false },
  ]);

  const completedCount = tasks.filter(t => t.isCompleted).length;
  const progressPercent = Math.round((completedCount / tasks.length) * 100);

  return (
    <div className="max-w-3xl mx-auto px-4 space-y-6">
      {/* HEADER DE EJECUCIÓN */}
      <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
              En Progreso
            </span>
            <h1 className="text-2xl font-bold tracking-tight mt-1">Checklist Apertura de Barra y Café</h1>
            <p className="text-xs text-zinc-500">Sucursal Central • Turno Apertura</p>
          </div>
          <div className="text-right">
            <span className="text-2xl font-bold">{progressPercent}%</span>
            <p className="text-xs text-zinc-400">{completedCount} de {tasks.length} completadas</p>
          </div>
        </div>

        {/* BARRA DE PROGRESO */}
        <div className="w-full bg-zinc-100 dark:bg-zinc-800 h-2.5 rounded-full overflow-hidden">
          <div 
            className="bg-emerald-500 h-full transition-all duration-300" 
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* LISTA DE TAREAS */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskExecutionCard
            key={task.id}
            responseId={task.id}
            title={task.title}
            priority={task.priority}
            requiresPhoto={task.requiresPhoto}
            initialCompleted={task.isCompleted}
            onUpdate={() => {
              setTasks(prev => prev.map(t => t.id === task.id ? { ...t, isCompleted: !t.isCompleted } : t));
            }}
          />
        ))}
      </div>
    </div>
  );
}
