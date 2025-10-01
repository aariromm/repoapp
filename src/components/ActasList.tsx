import { useState, useEffect } from 'react';
import { FileText, Download, Eye, Calendar, Building2, User } from 'lucide-react';
import { supabase, type Acta } from '../lib/supabase';
import { generateActaPDF } from '../utils/pdfGenerator';

export default function ActasList() {
  const [actas, setActas] = useState<Acta[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedActa, setSelectedActa] = useState<Acta | null>(null);

  useEffect(() => {
    fetchActas();
  }, []);

  const fetchActas = async () => {
    try {
      const { data, error } = await supabase
        .from('actas')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setActas(data || []);
    } catch (error) {
      console.error('Error fetching actas:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = (acta: Acta) => {
    generateActaPDF(acta);
  };

  const handleViewActa = (acta: Acta) => {
    setSelectedActa(acta);
  };

  const closeModal = () => {
    setSelectedActa(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-slate-700 mx-auto"></div>
          <p className="mt-4 text-slate-600 font-medium">Cargando actas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-slate-700 to-slate-900 px-8 py-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="w-8 h-8 text-white" />
                <div>
                  <h1 className="text-3xl font-bold text-white">Actas Guardadas</h1>
                  <p className="text-slate-200 mt-1">Total de actas: {actas.length}</p>
                </div>
              </div>
            </div>
          </div>

          {actas.length === 0 ? (
            <div className="p-12 text-center">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <p className="text-slate-500 text-lg">No hay actas guardadas</p>
            </div>
          ) : (
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {actas.map((acta) => (
                  <div
                    key={acta.id}
                    className="bg-white border-2 border-slate-200 rounded-lg p-6 hover:shadow-xl hover:border-slate-300 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="bg-slate-100 rounded-lg p-3">
                        <FileText className="w-6 h-6 text-slate-700" />
                      </div>
                      <span className="text-xs font-semibold bg-slate-700 text-white px-3 py-1 rounded-full">
                        Acta Nº {acta.acta_numero}
                      </span>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div className="flex items-start space-x-2">
                        <Building2 className="w-4 h-4 text-slate-400 mt-1 flex-shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-slate-700">{acta.firma_comercial}</p>
                          <p className="text-xs text-slate-500">{acta.razon_social}</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <User className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <p className="text-sm text-slate-600">{acta.inspector_nombre}</p>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-slate-400 flex-shrink-0" />
                        <p className="text-sm text-slate-600">
                          {acta.dia_mes} de {acta.mes}, {acta.anio}
                        </p>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewActa(acta)}
                        className="flex-1 flex items-center justify-center space-x-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg transition duration-200"
                      >
                        <Eye className="w-4 h-4" />
                        <span>Ver</span>
                      </button>
                      <button
                        onClick={() => handleDownloadPDF(acta)}
                        className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200"
                      >
                        <Download className="w-4 h-4" />
                        <span>PDF</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {selectedActa && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={closeModal}>
          <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-gradient-to-r from-slate-700 to-slate-900 px-8 py-6 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <FileText className="w-6 h-6 text-white" />
                <h2 className="text-2xl font-bold text-white">Acta Nº {selectedActa.acta_numero}</h2>
              </div>
              <button
                onClick={closeModal}
                className="text-white hover:text-slate-200 transition"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-8">
              <div className="bg-white border-2 border-slate-300 rounded-lg p-8 mb-6" style={{ fontFamily: 'Arial, sans-serif' }}>
                <div className="grid grid-cols-4 gap-4 mb-6 text-xs text-center">
                  <div>
                    <p className="font-bold">SUBSECRETARÍA DE</p>
                    <p className="font-bold">DEFENSA AL CONSUMIDOR</p>
                    <p className="font-bold">Y USUARIO</p>
                  </div>
                  <div>
                    <p className="font-bold">MINISTERIO</p>
                    <p className="font-bold">DE ECONOMÍA,</p>
                    <p className="font-bold">HACIENDA Y FINANZAS</p>
                  </div>
                  <div>
                    <p className="font-bold">TODOS</p>
                    <p className="font-bold">UNIDOS</p>
                  </div>
                  <div>
                    <p className="font-bold">GOBIERNO</p>
                    <p className="font-bold">DE FORMOSA</p>
                  </div>
                </div>

                <h3 className="text-center text-lg font-bold mb-8">ACTA Nº {selectedActa.acta_numero}</h3>

                <div className="text-justify text-sm leading-relaxed mb-6">
                  <p>
                    En la Provincia de Formosa, a los {selectedActa.dia_mes} días del mes de {selectedActa.mes} del año {selectedActa.anio}, siendo las ......... hs., los inspectores abajo firmantes, quienes se identifican como {selectedActa.inspector_nombre}, DNI Nº {selectedActa.inspector_dni}, y {selectedActa.inspector_cargo}, DNI Nº {selectedActa.dni_supervision}, del Dpto. de Supervisión y Verificación de la Subsecretaría de Defensa al Consumidor y Usuario, en uso de las facultades y atribuciones conferidas por el artículo 41° de la Ley 24.240 de Defensa del Consumidor y Ley Provincial Nº 1480 de Procedimiento Administrativo para la Defensa de los Derechos del Consumidor y usuario; se constituyen en la Firma Comercial – Razón Social {selectedActa.firma_comercial} dedicada al rubro {selectedActa.razon_social}, CUIT Nº {selectedActa.cuit}, ubicada en {selectedActa.ubicacion} de {selectedActa.localidad}, siendo atendidos por {selectedActa.atencion_nombre}, quien acredita su identidad con DNI Nº {selectedActa.atencion_dni}, y manifiesta desempeñarse como {selectedActa.atencion_cargo} de la firma comercial inspeccionada. Seguidamente, se procede a practicar una inspección en presencia y conformidad del inspeccionado.
                  </p>
                </div>

                <div className="mb-8">
                  <p className="font-bold mb-2">CONSTATÁNDOSE:</p>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{selectedActa.observaciones || 'Sin observaciones'}</p>
                </div>

                <div className="grid grid-cols-3 gap-8 mt-12 items-end">
                  <div className="text-center">
                    <div className="border-t-2 border-slate-400 pt-2">
                      <p className="text-xs">Sello y firma del Inspeccionado</p>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="flex flex-col items-center">
                      <svg width="60" height="60" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="mb-2">
                        <circle cx="50" cy="50" r="32" fill="none" stroke="black" strokeWidth="1.5"/>
                        <circle cx="50" cy="50" r="28" fill="none" stroke="black" strokeWidth="1"/>
                        <text x="50" y="20" fontSize="5" fontWeight="bold" textAnchor="middle" fill="black">PROVINCIA DE</text>
                        <text x="50" y="26" fontSize="5" fontWeight="bold" textAnchor="middle" fill="black">FORMOSA</text>
                        <rect x="42" y="40" width="16" height="12" fill="black"/>
                        <rect x="44" y="44" width="4" height="6" fill="white"/>
                        <rect x="52" y="44" width="4" height="6" fill="white"/>
                        <ellipse cx="50" cy="38" rx="8" ry="3" fill="black"/>
                        <text x="50" y="72" fontSize="4" fontWeight="bold" textAnchor="middle" fill="black">MIN. DE COORD.</text>
                        <text x="50" y="77" fontSize="4" fontWeight="bold" textAnchor="middle" fill="black">Y PLANIF.</text>
                      </svg>
                      <div className="border-t-2 border-slate-400 pt-2 w-full">
                        <p className="text-xs">Firma del Inspector</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="border-t-2 border-slate-400 pt-2">
                      <p className="text-xs">Firma del Inspector</p>
                    </div>
                  </div>
                </div>

                <div className="text-center text-xs mt-12 pt-6 border-t">
                  <p>Subsecretaría de Defensa al Consumidor - José María Uriburu 820 - 2do Piso - Teléfono 3704-434378</p>
                </div>
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={() => handleDownloadPDF(selectedActa)}
                  className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200"
                >
                  <Download className="w-5 h-5" />
                  <span>Descargar PDF</span>
                </button>
                <button
                  onClick={closeModal}
                  className="flex-1 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold py-3 px-6 rounded-lg transition duration-200"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
