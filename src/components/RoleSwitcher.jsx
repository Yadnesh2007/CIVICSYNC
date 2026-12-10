import React from 'react';
import { useIssues } from '../context/IssueContext';
import { User, ShieldCheck, Building2 } from 'lucide-react';

export default function RoleSwitcher() {
  const { activeRole, setActiveRole } = useIssues();

  return (
    <div className="inline-flex items-center p-1 bg-slate-900/80 rounded-xl border border-slate-800 backdrop-blur-md">
      <button
        onClick={() => setActiveRole('citizen')}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          activeRole === 'citizen'
            ? 'bg-sky-500 text-white shadow-lg shadow-sky-500/25'
            : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
        }`}
      >
        <User className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Citizen</span>
      </button>

      <button
        onClick={() => setActiveRole('admin')}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          activeRole === 'admin'
            ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
            : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
        }`}
      >
        <ShieldCheck className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Municipal Admin</span>
      </button>

      <button
        onClick={() => setActiveRole('contractor')}
        className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
          activeRole === 'contractor'
            ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/25'
            : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
        }`}
      >
        <Building2 className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Private Sector</span>
      </button>
    </div>
  );
}
