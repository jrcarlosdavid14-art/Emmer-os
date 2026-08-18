'use client';

import React, { useState } from 'react';
import { CheckCircle2, Circle, Camera, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface TaskExecutionProps {
  responseId: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  requiresPhoto: boolean;
  initialCompleted: boolean;
  initialPhotoUrl?: string;
  onUpdate: () => void;
}

export function TaskExecutionCard({
  responseId,
  title,
  description,
  priority,
  requiresPhoto,
  initialCompleted,
  initialPhotoUrl,
  onUpdate,
}: TaskExecutionProps) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [photoUrl, setPhotoUrl] = useState(initialPhotoUrl);
  const [uploading, setUploading] = useState(false);
  const supabase = createClient();

  const handleToggleTask = async () => {
    if (requiresPhoto && !photoUrl && !completed) {
      alert('Esta tarea requiere evidencia fotográfica obligatoria antes de completarse.');
      return;
    }

    const nextState = !completed;
    setCompleted(nextState);

    const { error } = await supabase
      .from('checklist_responses')
      .update({
        is_completed: nextState,
        completed_at: nextState ? new Date().toISOString() : null,
      })
      .eq('id', responseId);

    if (error) {
      setCompleted(!nextState);
    } else {
      onUpdate();
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);
      if (!event.target.files || event.target.files.length === 0) return;

      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const filePath = `evidence/${responseId}-${Math.random()}.${fileExt}`;

      const { error: uploadError } = await supabase.storage
        .from('checklist-evidence')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from('checklist-evidence').getPublicUrl(filePath);
      setPhotoUrl(data.publicUrl);

      await supabase
        .from('checklist_responses')
        .update({ photo_url: data.publicUrl })
        .eq('id', responseId);

    } catch (error) {
      alert('Error cargando evidencia fotográfica.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className={`transition-all border-l-4 ${completed ? 'bg-zinc-50/60 dark:bg-zinc-900/40 border-l-emerald-500' : 'border-l-amber-500'}`}>
      <CardContent className="p-4 flex items-center justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <button onClick={handleToggleTask} className="mt-1 focus:outline-none touch-manipulation">
            {completed ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-500 fill-emerald-50 dark:fill-emerald-950" />
            ) : (
              <Circle className="w-7 h-7 text-zinc-300 hover:text-zinc-500" />
            )}
          </button>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-base font-medium ${completed ? 'line-through text-zinc-400' : 'text-zinc-900 dark:text-zinc-100'}`}>
                {title}
              </span>
              <Badge variant="outline">{priority}</Badge>
            </div>
            {description && <p className="text-xs text-zinc-500">{description}</p>}

            <div className="pt-2 flex items-center gap-3">
              {requiresPhoto && (
                <label className="cursor-pointer inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-md bg-zinc-100 dark:bg-zinc-800">
                  {uploading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Camera className="w-3.5 h-3.5" />}
                  <span>{photoUrl ? 'Cambiar Foto' : 'Adjuntar Foto *'}</span>
                  <input type="file" accept="image/*" capture="environment" onChange={handleFileUpload} className="hidden" />
                </label>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
