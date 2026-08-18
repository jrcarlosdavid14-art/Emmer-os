'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { AlertCircle, CheckCircle, FileText } from 'lucide-react';

export default function ShiftHandoverPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto mt-12 p-6 text-center space-y-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-xl border border-emerald-200">
        <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
        <h2 className="text-xl font-semibold text-emerald-900 dark:text-emerald-200">
          Entrega de Turno Registrada
        </h2>
        <p className="text-sm text-emerald-700 dark:text-emerald-400">
          El reporte ha sido congelado y firmado. El siguiente turno debe revisar estas notas antes de iniciar operaciones.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Cambio de Turno Obligatorio</h1>
          <p className="text-sm text-zinc-500">Registra las novedades e incidencias para la entrega de guardia.</p>
        </div>
        <FileText className="w-8 h-8 text-zinc-400" />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-6">
        <Card className="border-zinc-200 dark:border-zinc-800">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-500" />
              Pendientes e Incidencias del Turno Saliente
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-zinc-500 uppercase">Pendientes por concluir</label>
              <Textarea placeholder="Ej: Faltó limpiar el molino secundario por falta de insumo..." required />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-500 uppercase">Incidencias u Objetos Olvidados</label>
              <Textarea placeholder="Ej: Fuga menor en empaque de jarra de leche. Mantenimiento notificado." />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-500 uppercase">Observaciones de Venta / Clientes Especiales</label>
              <Textarea placeholder="Ej: Reserva de panadería especial para cliente VIP a las 5 PM." />
            </div>

            <div>
              <label className="text-xs font-semibold text-zinc-500 uppercase">Firma Digital del Responsable (Nombre completo)</label>
              <Input placeholder="Escribe tu nombre completo como conformidad" required />
            </div>

            <Button type="submit" className="w-full bg-black text-white dark:bg-white dark:text-black font-semibold">
              Firmar y Transferir Turno
            </Button>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
