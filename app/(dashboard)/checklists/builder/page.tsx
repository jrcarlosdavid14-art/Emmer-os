'use client';

import React from 'react';
import { VisualChecklistBuilder } from '@/components/modules/checklists/visual-builder';
import { CreateChecklistTemplateInput } from '@/lib/validations/checklist';

export default function ChecklistBuilderPage() {
  const dummyAreas = [
    { id: '1', name: 'Barra / Café' },
    { id: '2', name: 'Producción / Panadería' },
    { id: '3', name: 'Caja / Atención' },
  ];

  const dummyShifts = [
    { id: '1', name: 'Apertura' },
    { id: '2', name: 'Servicio' },
    { id: '3', name: 'Cierre' },
  ];

  const handleSave = async (data: CreateChecklistTemplateInput) => {
    alert(`Checklist "${data.title}" guardado con éxito con ${data.items.length} tareas!`);
  };

  return (
    <div className="py-4">
      <VisualChecklistBuilder 
        areas={dummyAreas} 
        shifts={dummyShifts} 
        onSave={handleSave} 
      />
    </div>
  );
}
