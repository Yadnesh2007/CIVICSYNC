import React from 'react';
import { Camera, Cpu, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Report an Issue",
      desc: "Citizen snaps a photo or video. GPS location and category are detected instantly by AI.",
      icon: Camera,
      color: "text-sky-400 border-sky-500/30 bg-sky-500/10"
    },
    {
      num: "02",
      title: "AI Spatial & Vision Analysis",
      desc: "Multi-signal engine calculates duplicate match probability across 5 weighted parameters.",
      icon: Cpu,
      color: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10"
    },
    {
      num: "03",
      title: "Consolidate & Confirm",
      desc: "Matches >= 75% show nearby master issues. Citizen confirms to link photo as supporting witness evidence.",
      icon: Users,
      color: "text-amber-400 border-amber-500/30 bg-amber-500/10"
    },
    {
      num: "04",
      title: "Resolve & Verify",
      desc: "Municipal department fixes physical problem. Citizens audit repair before closing ticket.",
      icon: CheckCircle2,
      color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
    }
  ];

  return (
    <section className="py-20 bg-[#0B0F19] relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-bold text-sky-400 tracking-widest uppercase bg-sky-500/10 border border-sky-500/30 px-3 py-1 rounded-full">
            End-to-End Workflow
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-outfit font-extrabold text-white tracking-tight">
            How CivicSync AI Works
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400">
            Four streamlined steps connecting citizen observations directly to municipal action.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="glass-card glass-card-hover p-6 rounded-3xl relative flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center ${step.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-outfit font-black text-2xl text-slate-700">{step.num}</span>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
                </div>

                {idx < 3 && (
                  <div className="hidden lg:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                    <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-400">
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
