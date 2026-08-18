export type Role = 'admin' | 'manager' | 'supervisor' | 'employee';

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
}

export interface Branch {
  id: string;
  tenant_id: string;
  name: string;
  code: string;
  address?: string;
  is_active: boolean;
}

export interface Area {
  id: string;
  tenant_id: string;
  name: string;
  description?: string;
}

export interface Shift {
  id: string;
  tenant_id: string;
  name: string;
  start_time: string;
  end_time: string;
}

export interface Profile {
  id: string;
  tenant_id: string;
  branch_id?: string;
  full_name: string;
  role: Role;
  pin_code?: string;
  is_active: boolean;
}

export interface ChecklistItem {
  id: string;
  template_id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  position: number;
  requires_photo: boolean;
  requires_signature: boolean;
}

export interface ChecklistTemplate {
  id: string;
  tenant_id: string;
  title: string;
  description?: string;
  area_id?: string;
  shift_id?: string;
  frequency: string;
  estimated_minutes: number;
  is_active: boolean;
  items?: ChecklistItem[];
}
