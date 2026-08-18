import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CheckSquare, Clock, ArrowRight, Plus } from 'lucide-react';

export default function ChecklistsPage() {
  const sampleChecklists = [
    { id: '1', title: 'Checklist Apertura de Barra y Café', area: 'Barra', shift: 'Apertura', itemsCount: 12, estMinutes: 15 },
    { id: '2', title: 'Checklist Limpieza de Hornos y Producción', area: 'Producción', shift: 'Servicio', itemsCount: 8, estMinutes: 20 },
    { id: '3', title: 'Checklist Cierre de Caja y Seguridad', area: 'Caja', shift: 'Cierre', itemsCount: 15, estMinutes: 10 },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 space-y-6">
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-4">
        <div>
          <h1 className="text-2xl font-bold">Checklists Operativos</h1>
          <p className="text-sm text-zinc-500">Selecciona o administra los checklists de tu sucursal.</p>
        </div>
        <Link href="/checklists/builder">
          <Button className="bg-black text-white dark:bg-white dark:text-black">
            <Plus className="w-4 h-4 mr-1" /> Nuevo Checklist
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {sampleChecklists.map((item) => (
          <Card key={item.id} className="hover:border-zinc-400 transition-all">
            <CardHeader className="pb-2">
              <div className="flex justify-between items-start">
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800">{item.area}</span>
                <span className="text-xs text-zinc-400 flex items-center gap-1"><Clock className="w-3 h-3" /> {item.estMinutes} min</span>
              </div>
              <CardTitle className="text-base mt-2">{item.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-zinc-500">{item.itemsCount} tareas configuradas • Turno {item.shift}</p>
              <Link href={`/checklists/execute/${item.id}`}>
                <Button className="w-full text-xs" variant="outline">
                  Iniciar Ejecución <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
