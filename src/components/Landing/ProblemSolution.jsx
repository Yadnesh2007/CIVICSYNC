import React from 'react';
import { XCircle, CheckCircle2, AlertTriangle, Layers, Users, Zap, ShieldAlert } from 'lucide-react';

export default function ProblemSolution() {
  return (
    <section className="py-20 bg-[#0B0F19] relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-outfit font-extrabold text-white tracking-tight">
            The Problem: <span className="text-rose-400">Fragmented Duplicate Tickets</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            When 10 citizens spot the same dangerous pothole on XYZ Road, standard portals generate 10 separate complaints. This creates administrative noise, inaccurate issue counts, and delayed repairs.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* Old Traditional System */}
          <div className="p-8 rounded-3xl bg-slate-900/50 border border-rose-500/20 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-rose-500/20 text-rose-400 font-bold text-xs rounded-bl-2xl border-l border-b border-rose-500/30 flex items-center space-x-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Traditional Municipal Systems</span>
            </div>

            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
                  <XCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">10 Complaints for 1 Pothole</h3>
                  <p className="text-xs text-rose-400 font-semibold">10 Isolated Tickets Generated</p>
                </div>
              </div>

              {/* Ticket Cards Grid Simulation */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 my-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="p-3 rounded-xl bg-slate-950/60 border border-rose-500/20 text-[11px] space-y-1 opacity-80">
                    <span className="font-mono text-rose-400">#TKT-890{i+1}</span>
                    <p className="text-slate-300 truncate">Pothole on XYZ Rd</p>
                    <span className="text-[10px] text-slate-500 block">Pending Inspection</span>
                  </div>
                ))}
              </div>

              <ul className="space-y-3 text-xs text-slate-300 mt-6">
                <li className="flex items-start space-x-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>Municipal workers waste hours reviewing duplicate photos of the exact same hole.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>No clear indicator of how many citizens are actually impacted.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span>Premature ticket closures cause citizens to re-file repeatedly.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 text-center text-xs text-rose-400 font-medium">
              Result: 100% Workload Waste & Confusing Records
            </div>
          </div>

          {/* The CivicSync AI Way */}
          <div className="p-8 rounded-3xl bg-gradient-to-b from-sky-950/30 to-slate-900/80 border border-sky-500/40 relative overflow-hidden flex flex-col justify-between shadow-2xl shadow-sky-500/10">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-sky-500/20 text-sky-400 font-bold text-xs rounded-bl-2xl border-l border-b border-sky-500/30 flex items-center space-x-1">
              <Zap className="w-3.5 h-3.5 text-sky-400" />
              <span>CivicSync AI Intelligence</span>
            </div>

            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">1 Master Issue + 10 Confirmations</h3>
                  <p className="text-xs text-sky-400 font-semibold">1 Physical Issue = 1 Master Record</p>
                </div>
              </div>

              {/* Master Issue Unified Card Simulation */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-sky-500/40 my-6 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-sky-400 text-sm">#PTH-1024</span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-[10px] font-bold">Critical Severity</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 text-xs font-bold flex items-center space-x-1">
                    <Users className="w-3 h-3 mr-1" />
                    <span>10 Citizen Confirmations</span>
                  </span>
                </div>
                <p className="text-xs text-slate-200">Hazardous Deep Pothole on XYZ College Road</p>
                <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                  <span>Preserved Media: 10 Photos</span>
                  <span className="text-emerald-400 font-semibold">9 Duplicates Prevented</span>
                </div>
              </div>

              <ul className="space-y-3 text-xs text-slate-300 mt-6">
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>AI spatial matching (35%) & computer vision (30%) group identical reports automatically.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>Every citizen's photo & location witness proof is attached as supporting evidence.</span>
                </li>
                <li className="flex items-start space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                  <span>High confirmation counts automatically raise issue severity for rapid municipal response.</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-4 border-t border-slate-800 text-center text-xs text-sky-300 font-semibold">
              Result: Unified Master Data, Faster Fixes & Empowered Citizens
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
