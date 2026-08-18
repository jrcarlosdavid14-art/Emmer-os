'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { AlertTriangle, CheckCircle2, Camera } from 'lucide-react';

export default function ShortagesPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto mt-12 p-6 text-center space-y-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h2 className="text-xl font-semibold text-emerald-900 dark:text-emerald-200">
          Reporte de Faltante Enviado
        </h2>
        <p className="text-sm text-emerald-700 dark:text-emerald-400">
          Se ha notificado al Administrador y Supervisor de compras de inmediato.
        </p>
        <Button onClick={() => setSubmitted(false)} variant="outline">
          Reportar otro faltante
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 space-y-6">
      <div className="flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <AlertTriangle className="w-8 h-8 text-rose-500" />
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Reporte Urgente de Faltante</h1>
          <p className="text-sm text-zinc-500">Informa sobre materia prima o insumos agotados en sucursal.</p>
        </div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
        <Card className="border-rose-200 dark:border-rose-950">
          <CardContent className="p-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-zinc-500 uppercase">Nombre del Producto / Insumo *</label>
              <Input placeholder="Ej: Leche Entera Santa Clara 1L" required />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-500 uppercase">Categoría *</label>
                <select className="w-full h-10 px-3 border border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-950 text-sm">
                  <option value="lacteos">Lácteos</option>
                  <option value="cafe">Grano de Café</option>
                  <option value="harinas">Harinas e Insumos Pan</option>
                  <option value="empaques">Empaques y Vasos</option>
                  <option value="limpieza">Limpieza</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-500 uppercase">Urgencia *</label>
                <select className="w-full h-10 px-3 border border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-950 text-sm">
                  <option value="critical">CRÍTICA (Detiene Operación)</option>
                  <option value="high">Alta (Agotándose en el turno)</option>
                  <option value="medium">Media</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-zinc-500 uppercase">Cantidad Faltante / Requerida *</label>
                <Input type="number" placeholder="Ej: 12" required />
              </div>
              <div>
                <label className="text-xs font-semibold text-zinc-500 uppercase">Unidad *</label>
                <Input placeholder="Ej: Litros, Piezas, Cajas" required />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-500 uppercase">Comentarios Adicionales</label>
              <Textarea placeholder="Ej: Se agotó por demanda alta de cappuccinos en la mañana." />
            </div>

            <Button type="submit" className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold h-12 text-base">
              ENVIAR ALERTA URGENTE
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
