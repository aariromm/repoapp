import { useState } from 'react';
import { FileText, Download, Save } from 'lucide-react';
import { supabase, type Acta } from '../lib/supabase';
import { generateActaPDF } from '../utils/pdfGenerator';

export default function ActaForm() {
  const [formData, setFormData] = useState<Acta>({
    acta_numero: '',
    provincia: 'Formosa',
    dia_mes: '',
    mes: '',
    anio: new Date().getFullYear().toString(),
    inspector_nombre: '',
    inspector_dni: '',
    inspector_cargo: '',
    dni_supervision: '',
    firma_comercial: '',
    razon_social: '',
    actividad: '',
    cuit: '',
    ubicacion: '',
    localidad: '',
    atencion_nombre: '',
    atencion_dni: '',
    atencion_cargo: '',
    observaciones: ''
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase
        .from('actas')
        .insert([formData]);

      if (error) throw error;

      setMessage({ type: 'success', text: 'Acta guardada exitosamente' });

      setTimeout(() => {
        setFormData({
          acta_numero: '',
          provincia: 'Formosa',
          dia_mes: '',
          mes: '',
          anio: new Date().getFullYear().toString(),
          inspector_nombre: '',
          inspector_dni: '',
          inspector_cargo: '',
          dni_supervision: '',
          firma_comercial: '',
          razon_social: '',
          actividad: '',
          cuit: '',
          ubicacion: '',
          localidad: '',
          atencion_nombre: '',
          atencion_dni: '',
          atencion_cargo: '',
          observaciones: ''
        });
        setMessage(null);
      }, 2000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al guardar el acta' });
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveAndDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const { error } = await supabase
        .from('actas')
        .insert([formData]);

      if (error) throw error;

      generateActaPDF(formData);

      setMessage({ type: 'success', text: 'Acta guardada y PDF descargado' });

      setTimeout(() => {
        setFormData({
          acta_numero: '',
          provincia: 'Formosa',
          dia_mes: '',
          mes: '',
          anio: new Date().getFullYear().toString(),
          inspector_nombre: '',
          inspector_dni: '',
          inspector_cargo: '',
          dni_supervision: '',
          firma_comercial: '',
          razon_social: '',
          actividad: '',
          cuit: '',
          ubicacion: '',
          localidad: '',
          atencion_nombre: '',
          atencion_dni: '',
          atencion_cargo: '',
          observaciones: ''
        });
        setMessage(null);
      }, 2000);
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al procesar el acta' });
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-8 py-6">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-white" />
              <h1 className="text-3xl font-bold text-white">Subir Acta de Inspección</h1>
            </div>
            <p className="text-slate-200 mt-2">Subsecretaría de Defensa al Consumidor y Usuario - Gobierno de Formosa</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            {message && (
              <div className={`mb-6 p-4 rounded-lg ${
                message.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'
              }`}>
                {message.text}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Acta N°</label>
                <input
                  type="text"
                  name="acta_numero"
                  value={formData.acta_numero}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  placeholder="Número de acta"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Provincia</label>
                <input
                  type="text"
                  name="provincia"
                  value={formData.provincia}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Día del Mes</label>
                <input
                  type="text"
                  name="dia_mes"
                  value={formData.dia_mes}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  placeholder="Ej: 15"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Mes</label>
                <input
                  type="text"
                  name="mes"
                  value={formData.mes}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  placeholder="Ej: Septiembre"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Año</label>
                <input
                  type="text"
                  name="anio"
                  value={formData.anio}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 mb-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Datos del Inspector</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre Completo</label>
                  <input
                    type="text"
                    name="inspector_nombre"
                    value={formData.inspector_nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">DNI</label>
                  <input
                    type="text"
                    name="inspector_dni"
                    value={formData.inspector_dni}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Cargo</label>
                  <input
                    type="text"
                    name="inspector_cargo"
                    value={formData.inspector_cargo}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                    placeholder="Ej: Inspector"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-semibold text-slate-700 mb-2">DNI Departamento de Supervisión</label>
                <input
                  type="text"
                  name="dni_supervision"
                  value={formData.dni_supervision}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 mb-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Datos del Comercio</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Firma Comercial</label>
                  <input
                    type="text"
                    name="firma_comercial"
                    value={formData.firma_comercial}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Razón Social</label>
                  <input
                    type="text"
                    name="razon_social"
                    value={formData.razon_social}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Actividad</label>
                  <input
                    type="text"
                    name="actividad"
                    value={formData.actividad}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">CUIT</label>
                  <input
                    type="text"
                    name="cuit"
                    value={formData.cuit}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Ubicación</label>
                  <input
                    type="text"
                    name="ubicacion"
                    value={formData.ubicacion}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Localidad</label>
                  <input
                    type="text"
                    name="localidad"
                    value={formData.localidad}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 mb-6">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Persona que Atendió</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Nombre Completo</label>
                  <input
                    type="text"
                    name="atencion_nombre"
                    value={formData.atencion_nombre}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">DNI</label>
                  <input
                    type="text"
                    name="atencion_dni"
                    value={formData.atencion_dni}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Cargo</label>
                  <input
                    type="text"
                    name="atencion_cargo"
                    value={formData.atencion_cargo}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition"
                  />
                </div>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6 mb-8">
              <h3 className="text-lg font-bold text-slate-800 mb-4">Observaciones</h3>
              <textarea
                name="observaciones"
                value={formData.observaciones}
                onChange={handleChange}
                rows={8}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-500 focus:border-transparent transition resize-none"
                placeholder="Detalle las observaciones de la inspección..."
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center space-x-2 bg-slate-700 hover:bg-slate-800 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-5 h-5" />
                <span>{loading ? 'Guardando...' : 'Guardar Acta'}</span>
              </button>

              <button
                type="button"
                onClick={handleSaveAndDownload}
                disabled={loading}
                className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="w-5 h-5" />
                <span>{loading ? 'Procesando...' : 'Guardar y Descargar PDF'}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
