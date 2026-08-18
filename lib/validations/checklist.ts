import { z } from 'zod';

export const priorityEnum = z.enum(['low', 'medium', 'high', 'critical']);

export const checklistItemSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().min(2, 'El título de la tarea es requerido'),
  description: z.string().optional(),
  priority: priorityEnum.default('medium'),
  position: z.number().int().min(0),
  requires_photo: z.boolean().default(false),
  requires_signature: z.boolean().default(false),
});

export const createChecklistTemplateSchema = z.object({
  title: z.string().min(3, 'El título del checklist debe tener al menos 3 caracteres'),
  description: z.string().optional(),
  area_id: z.string().uuid('Área no válida'),
  shift_id: z.string().uuid('Turno no válido'),
  frequency: z.enum(['daily', 'weekly', 'monthly', 'custom']).default('daily'),
  estimated_minutes: z.number().min(1).max(360).default(15),
  items: z.array(checklistItemSchema).min(1, 'Debe incluir al menos una tarea'),
});

export type ChecklistItemInput = z.infer<typeof checklistItemSchema>;
export type CreateChecklistTemplateInput = z.infer<typeof createChecklistTemplateSchema>;
