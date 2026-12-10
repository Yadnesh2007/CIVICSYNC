import React from 'react';
import { Sparkles, ShieldCheck, Heart, MapPin, Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-slate-800 bg-[#080C15] py-12 mt-20 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Col 1: Brand */}
        <div className="space-y-4 md:col-span-2">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-outfit font-bold text-lg text-white">CivicSync AI</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed max-w-md">
            Transforming fragmented citizen complaint tickets into unified Master Civic Issues using spatial AI, computer vision embeddings, and multi-signal duplicate prevention.
          </p>
          <div className="text-[11px] text-slate-500 flex items-center space-x-2">
            <span>“A city does not need 100 complaints for one pothole. It needs one accurate issue record, enriched by 100 citizens.”</span>
          </div>
        </div>

        {/* Col 2: Core Philosophy */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">AI Engines</h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center space-x-2"><MapPin className="w-3.5 h-3.5 text-sky-400" /><span>Spatial Radius Match (35%)</span></li>
            <li className="flex items-center space-x-2"><Cpu className="w-3.5 h-3.5 text-indigo-400" /><span>Deep Vision Similarity (30%)</span></li>
            <li className="flex items-center space-x-2"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /><span>Semantic NLP Text Match (15%)</span></li>
          </ul>
        </div>

        {/* Col 3: Demo Info */}
        <div className="space-y-3">
          <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Platform Status</h4>
          <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">System Mode</span>
              <span className="text-emerald-400 font-semibold flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span>Active Prototype</span>
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Demo preloaded with 6 active master issues, 324 duplicate tickets prevented, & 1248 citizen confirmations.
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500">
        <p>© 2026 CivicSync AI Platform. Built for Smart Municipalities.</p>
        <div className="flex items-center space-x-1 mt-2 sm:mt-0">
          <span>Powered by</span>
          <span className="text-sky-400 font-semibold">Civic Intelligence Protocol</span>
        </div>
      </div>
    </footer>
  );
}
