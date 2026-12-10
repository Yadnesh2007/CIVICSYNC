import React from 'react';
import { Cpu, Sparkles, MapPin, Camera, FileText, Tag, Clock } from 'lucide-react';

export default function AiScoreBreakdown({ breakdown }) {
  if (!breakdown) return null;

  const signals = [
    { label: "Spatial Geolocation", val: breakdown.location, weight: "35%", icon: MapPin, color: "bg-sky-500 text-sky-400" },
    { label: "Deep Vision Embeddings", val: breakdown.image, weight: "30%", icon: Camera, color: "bg-indigo-500 text-indigo-400" },
    { label: "Semantic Text NLP", val: breakdown.text, weight: "15%", icon: FileText, color: "bg-cyan-400 text-cyan-400" },
    { label: "Category Match", val: breakdown.category, weight: "10%", icon: Tag, color: "bg-amber-400 text-amber-400" },
    { label: "Time Proximity", val: breakdown.time, weight: "10%", icon: Clock, color: "bg-emerald-400 text-emerald-400" }
  ];

  return (
    <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Cpu className="w-4 h-4 text-sky-400" />
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">AI Duplicate Match Intelligence</h4>
        </div>
        <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-extrabold text-xs">
          Overall Score: {breakdown.overall}%
        </span>
      </div>

      <div className="space-y-3">
        {signals.map((sig, idx) => {
          const Icon = sig.icon;
          return (
            <div key={idx} className="space-y-1 text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center">
                  <Icon className={`w-3.5 h-3.5 mr-1.5 ${sig.color.split(' ')[1]}`} />
                  {sig.label} ({sig.weight})
                </span>
                <span className="font-bold text-white">{sig.val}%</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-950 overflow-hidden">
                <div className={`h-full ${sig.color.split(' ')[0]} rounded-full transition-all`} style={{ width: `${sig.val}%` }}></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
