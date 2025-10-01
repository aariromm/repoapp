/*
  # Update RLS policies for actas table

  1. Changes
    - Drop existing restrictive policies
    - Add new policies that allow public access
    - This enables unauthenticated users to manage actas
  
  2. Security Note
    - Policies now allow public access for demo purposes
    - In production, these should be restricted to authenticated users
*/

DROP POLICY IF EXISTS "Users can view all actas" ON actas;
DROP POLICY IF EXISTS "Users can insert actas" ON actas;
DROP POLICY IF EXISTS "Users can update actas" ON actas;
DROP POLICY IF EXISTS "Users can delete actas" ON actas;

CREATE POLICY "Anyone can view actas"
  ON actas FOR SELECT
  USING (true);

CREATE POLICY "Anyone can insert actas"
  ON actas FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Anyone can update actas"
  ON actas FOR UPDATE
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Anyone can delete actas"
  ON actas FOR DELETE
  USING (true);
