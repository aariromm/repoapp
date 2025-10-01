import { useState } from 'react';
import { FileText, List, Plus } from 'lucide-react';
import ActaForm from './components/ActaForm';
import ActasList from './components/ActasList';

function App() {
  const [view, setView] = useState<'list' | 'form'>('list');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <FileText className="w-8 h-8 text-slate-700" />
              <h1 className="text-xl font-bold text-slate-800">Sistema de Actas</h1>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setView('list')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition duration-200 ${
                  view === 'list'
                    ? 'bg-slate-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <List className="w-5 h-5" />
                <span>Ver Actas</span>
              </button>
              <button
                onClick={() => setView('form')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-semibold transition duration-200 ${
                  view === 'form'
                    ? 'bg-slate-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Plus className="w-5 h-5" />
                <span>Nueva Acta</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {view === 'list' ? <ActasList /> : <ActaForm />}
    </div>
  );
}

export default App;
