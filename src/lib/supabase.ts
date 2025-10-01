import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Acta {
  id?: string;
  acta_numero: string;
  provincia: string;
  dia_mes: string;
  mes: string;
  anio: string;
  inspector_nombre: string;
  inspector_dni: string;
  inspector_cargo: string;
  dni_supervision: string;
  firma_comercial: string;
  razon_social: string;
  actividad: string;
  cuit: string;
  ubicacion: string;
  localidad: string;
  atencion_nombre: string;
  atencion_dni: string;
  atencion_cargo: string;
  observaciones: string;
  created_at?: string;
  updated_at?: string;
}
