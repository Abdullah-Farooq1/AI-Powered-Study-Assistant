
import React, { useState } from 'react';
import { NoteScanner } from './components/NoteScanner';
import { Dashboard } from './components/Dashboard';
import { Planner } from './components/Planner';
import { Icon } from './components/Icon';

type View = 'scanner' | 'dashboard' | 'planner';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>('scanner');

  const renderView = () => {
    switch (currentView) {
      case 'scanner':
        return <NoteScanner />;
      case 'dashboard':
        return <Dashboard />;
      case 'planner':
        return <Planner />;
      default:
        return <NoteScanner />;
    }
  };

  const NavItem: React.FC<{
    view: View;
    icon: React.ReactNode;
    label: string;
  }> = ({ view, icon, label }) => (
    <button
      onClick={() => setCurrentView(view)}
      className={`flex items-center w-full px-4 py-3 text-sm font-medium rounded-lg transition-colors duration-200 ${
        currentView === view
          ? 'bg-indigo-600 text-white shadow-md'
          : 'text-slate-500 hover:bg-slate-200 hover:text-slate-800'
      }`}
    >
      {icon}
      <span className="ml-3">{label}</span>
    </button>
  );

  return (
    <div className="flex h-screen bg-slate-100 font-sans">
      <aside className="w-64 bg-white border-r border-slate-200 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center mb-8">
            <div className="p-2 bg-indigo-600 rounded-lg">
                <Icon name="brain" className="w-6 h-6 text-white" />
            </div>
            <h1 className="ml-3 text-xl font-bold text-slate-800">Study AI</h1>
          </div>
          <nav className="space-y-2">
            <NavItem view="scanner" icon={<Icon name="scanner" className="w-5 h-5" />} label="Scan & Study" />
            <NavItem view="dashboard" icon={<Icon name="dashboard" className="w-5 h-5" />} label="Dashboard" />
            <NavItem view="planner" icon={<Icon name="calendar" className="w-5 h-5" />} label="Study Planner" />
          </nav>
        </div>
        <div className="text-center text-xs text-slate-400">
          <p>&copy; 2024 Study AI</p>
          <p>Your smart study partner.</p>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto p-8">
        {renderView()}
      </main>
    </div>
  );
};

export default App;
