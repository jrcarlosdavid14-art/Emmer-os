'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Plus, Trash2, Copy, GripVertical, Camera, FileSignature, Sparkles, Save } from 'lucide-react';
import { createChecklistTemplateSchema, CreateChecklistTemplateInput } from '@/lib/validations/checklist';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

interface VisualBuilderProps {
  areas: { id: string; name: string }[];
  shifts: { id: string; name: string }[];
  onSave: (data: CreateChecklistTemplateInput) => Promise<void>;
}

export function VisualChecklistBuilder({ areas, shifts, onSave }: VisualBuilderProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CreateChecklistTemplateInput>({
    resolver: zodResolver(createChecklistTemplateSchema),
    defaultValues: {
      title: '',
      description: '',
      frequency: 'daily',
      estimated_minutes: 15,
      items: [
        {
          title: 'Verificar temperatura de cámaras y refrigeradores',
          description: 'Asegurar lectura entre 2°C y 4°C.',
          priority: 'high',
          position: 0,
          requires_photo: true,
          requires_signature: false,
        },
      ],
    },
  });

  const { fields, append, remove, move, insert } = useFieldArray({
    control: form.control,
    name: 'items',
  });

  const handleDuplicate = (index: number) => {
    const itemToDuplicate = form.getValues(`items.${index}`);
    insert(index + 1, {
      ...itemToDuplicate,
      id: undefined,
      title: `${itemToDuplicate.title} (Copia)`,
      position: index + 1,
    });
  };

  const onSubmit = async (data: CreateChecklistTemplateInput) => {
    setIsSubmitting(true);
    try {
      const formattedItems = data.items.map((item, idx) => ({
        ...item,
        position: idx,
      }));
      await onSave({ ...data, items: formattedItems });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-5xl mx-auto p-4">
      <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm rounded-xl">
        <CardHeader className="border-b border-zinc-100 dark:border-zinc-800/80 pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <CardTitle className="text-xl font-semibold tracking-tight">
                Constructor de Checklist No-Code
              </CardTitle>
            </div>
            <Button type="submit" disabled={isSubmitting} className="bg-black hover:bg-zinc-800 text-white dark:bg-white dark:text-black font-medium">
              <Save className="w-4 h-4 mr-2" />
              {isSubmitting ? 'Guardando...' : 'Guardar Checklist'}
            </Button>
          </div>
        </CardHeader>

        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-6">
          <div className="md:col-span-2 space-y-3">
            <label className="text-xs font-semibold text-zinc-500 uppercase">Nombre del Checklist</label>
            <Input 
              {...form.register('title')}
              placeholder="Ej: Checklist Apertura de Barra y Café" 
              className="text-lg font-medium"
            />
          </div>

          <div className="space-y-3">
            <label className="text-xs font-semibold text-zinc-500 uppercase">Frecuencia</label>
            <select 
              {...form.register('frequency')}
              className="w-full h-10 px-3 border border-zinc-200 dark:border-zinc-800 rounded-md bg-white dark:bg-zinc-950 text-sm"
            >
              <option value="daily">Diaria</option>
              <option value="weekly">Semanal</option>
              <option value="monthly">Mensual</option>
              <option value="custom">Personalizada</option>
            </select>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold uppercase text-zinc-500 tracking-wider">
            Tareas Requeridas ({fields.length})
          </h3>
          <Button 
            type="button" 
            variant="outline" 
            size="sm"
            onClick={() => append({
              title: '',
              description: '',
              priority: 'medium',
              position: fields.length,
              requires_photo: false,
              requires_signature: false,
            })}
          >
            <Plus className="w-4 h-4 mr-1" /> Añadir Tarea
          </Button>
        </div>

        {fields.map((field, index) => (
          <Card key={field.id} className="border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 transition-all">
            <CardContent className="p-4 flex gap-4 items-start">
              <div className="flex flex-col gap-1 items-center justify-center pt-2 text-zinc-400">
                <GripVertical className="w-5 h-5 cursor-grab" />
              </div>

              <div className="flex-1 space-y-3">
                <Input 
                  {...form.register(`items.${index}.title` as const)}
                  placeholder="Título de la tarea operativa..."
                  className="font-medium"
                />
                <Textarea 
                  {...form.register(`items.${index}.description` as const)}
                  placeholder="Detalles u observaciones para el operador..."
                  className="text-xs h-16 resize-none"
                />
              </div>

              <div className="flex flex-col gap-1">
                <Button type="button" variant="ghost" size="icon" onClick={() => handleDuplicate(index)}>
                  <Copy className="w-4 h-4 text-zinc-500" />
                </Button>
                <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)}>
                  <Trash2 className="w-4 h-4 text-rose-500" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </form>
  );
}
