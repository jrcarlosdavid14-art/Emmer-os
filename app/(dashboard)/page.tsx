import React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckSquare, AlertTriangle, RefreshCw, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function ExecutiveDashboard() {
  return (
    <div className="max-w-7xl mx-auto px-4 space-y-8">
      {/* HEADER DE BIENVENIDA */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Panel Ejecutivo Operativo</h1>
          <p className="text-sm text-zinc-500">Métricas en tiempo real de sucursales, checklists y cumplimiento.</p>
        </div>
        <div className="flex gap-3">
          <Link href="/checklists/builder">
            <Button className="bg-black text-white dark:bg-white dark:text-black">
              + Crear Nuevo Checklist
            </Button>
          </Link>
        </div>
      </div>

      {/* TARJETAS KPI */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase">Cumplimiento Diario</CardTitle>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">94.8%</div>
            <p className="text-xs text-emerald-600 mt-1">+2.4% comparado con la semana anterior</p>
          </CardContent>
        </Card>

        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase">Checklists Ejecutados</CardTitle>
            <CheckSquare className="w-4 h-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42 / 45</div>
            <p className="text-xs text-zinc-500 mt-1">3 checklists pendientes en turno noche</p>
          </CardContent>
        </Card>

        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase">Faltantes Reportados</CardTitle>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-rose-600">2 URGENTES</div>
            <p className="text-xs text-zinc-500 mt-1">Lácteos y Grano de Café Especial</p>
          </CardContent>
        </Card>

        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-semibold text-zinc-500 uppercase">Entregas de Turno</CardTitle>
            <RefreshCw className="w-4 h-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">100% Firmados</div>
            <p className="text-xs text-zinc-500 mt-1">Sin incidencias graves reportadas</p>
          </CardContent>
        </Card>
      </div>

      {/* ACCESOS DIRECTOS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link href="/checklists" className="group">
          <Card className="p-6 hover:border-zinc-400 transition-all cursor-pointer h-full">
            <div className="flex items-center justify-between">
              <CheckSquare className="w-8 h-8 text-black dark:text-white" />
              <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-black dark:group-hover:text-white" />
            </div>
            <h3 className="text-lg font-bold mt-4">Ejecutar Checklists</h3>
            <p className="text-sm text-zinc-500 mt-1">Entra directamente a las tareas del turno activo.</p>
          </Card>
        </Link>

        <Link href="/shift-handover" className="group">
          <Card className="p-6 hover:border-zinc-400 transition-all cursor-pointer h-full">
            <div className="flex items-center justify-between">
              <RefreshCw className="w-8 h-8 text-amber-500" />
              <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-amber-500" />
            </div>
            <h3 className="text-lg font-bold mt-4">Cambio de Turno</h3>
            <p className="text-sm text-zinc-500 mt-1">Registra y revisa pendientes antes de iniciar guardia.</p>
          </Card>
        </Link>

        <Link href="/shortages" className="group">
          <Card className="p-6 hover:border-zinc-400 transition-all cursor-pointer h-full">
            <div className="flex items-center justify-between">
              <AlertTriangle className="w-8 h-8 text-rose-500" />
              <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-rose-500" />
            </div>
            <h3 className="text-lg font-bold mt-4">Reportar Faltante</h3>
            <p className="text-sm text-zinc-500 mt-1">Notifica insumos críticos faltantes en 10 segundos.</p>
          </Card>
        </Link>
      </div>
    </div>
  );
}
