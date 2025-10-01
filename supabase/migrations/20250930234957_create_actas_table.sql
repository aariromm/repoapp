/*
  # Create actas table for storing inspection records

  1. New Tables
    - `actas`
      - `id` (uuid, primary key) - Unique identifier for each acta
      - `acta_numero` (text) - Acta number
      - `provincia` (text) - Province name (Formosa)
      - `dia_mes` (text) - Day of the month
      - `mes` (text) - Month name
      - `anio` (text) - Year
      - `inspector_nombre` (text) - Inspector's name
      - `inspector_dni` (text) - Inspector's DNI number
      - `inspector_cargo` (text) - Inspector's position
      - `dni_supervision` (text) - Supervision DNI number
      - `firma_comercial` (text) - Commercial firm name
      - `razon_social` (text) - Social reason
      - `actividad` (text) - Business activity
      - `cuit` (text) - CUIT number
      - `ubicacion` (text) - Location address
      - `localidad` (text) - City/locality
      - `atencion_nombre` (text) - Person who attended
      - `atencion_dni` (text) - DNI of person who attended
      - `atencion_cargo` (text) - Position of person who attended
      - `observaciones` (text) - Observations from inspection
      - `created_at` (timestamptz) - Creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp
  
  2. Security
    - Enable RLS on `actas` table
    - Add policy for authenticated users to manage their actas
*/

CREATE TABLE IF NOT EXISTS actas (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  acta_numero text NOT NULL,
  provincia text DEFAULT 'Formosa',
  dia_mes text NOT NULL,
  mes text NOT NULL,
  anio text NOT NULL,
  inspector_nombre text NOT NULL,
  inspector_dni text NOT NULL,
  inspector_cargo text NOT NULL,
  dni_supervision text NOT NULL,
  firma_comercial text NOT NULL,
  razon_social text NOT NULL,
  actividad text NOT NULL,
  cuit text NOT NULL,
  ubicacion text NOT NULL,
  localidad text NOT NULL,
  atencion_nombre text NOT NULL,
  atencion_dni text NOT NULL,
  atencion_cargo text NOT NULL,
  observaciones text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE actas ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view all actas"
  ON actas FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can insert actas"
  ON actas FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Users can update actas"
  ON actas FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Users can delete actas"
  ON actas FOR DELETE
  TO authenticated
  USING (true);