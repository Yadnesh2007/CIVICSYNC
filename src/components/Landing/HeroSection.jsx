import React from 'react';
import { useIssues } from '../../context/IssueContext';
import { Sparkles, Map, ArrowRight, ShieldCheck, CheckCircle, Users } from 'lucide-react';

export default function HeroSection() {
  const { setActiveTab, setIsReportWizardOpen, stats } = useIssues();

  return (
    <section className="relative pt-12 pb-20 overflow-hidden bg-hero-gradient">
      
      {/* Background Subtle Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-sky-500/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Top AI Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-400 text-xs font-semibold mb-8 animate-float">
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>Spatial AI & Computer Vision Duplicate Prevention Protocol</span>
        </div>

        {/* Hero Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-outfit font-black tracking-tight text-white max-w-4xl mx-auto leading-[1.1]">
          Report Once. <br />
          <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            Solve Together.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
          AI-powered civic reporting that turns duplicate complaints into <strong className="text-white">unified solutions</strong>. Eliminate redundant tickets while giving every citizen a voice.
        </p>

        {/* Core Axiom Banner */}
        <div className="mt-8 inline-flex items-center justify-center p-3 sm:p-4 rounded-2xl bg-slate-900/80 border border-sky-500/30 max-w-xl mx-auto text-xs sm:text-sm text-slate-200 shadow-xl backdrop-blur-md">
          <ShieldCheck className="w-5 h-5 text-sky-400 mr-3 shrink-0" />
          <span>
            <strong>Core Principle:</strong> “One Physical Problem = One Master Issue + Multiple Citizen Confirmations.”
          </span>
        </div>

        {/* CTA Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => setIsReportWizardOpen(true)}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-indigo-500 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-sky-500/30 hover:shadow-sky-500/50 hover:scale-105 active:scale-95 transition-all flex items-center justify-center space-x-3 group"
          >
            <Sparkles className="w-5 h-5" />
            <span>Report a Civic Issue</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={() => setActiveTab('map')}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900/80 border border-slate-700 text-slate-200 font-semibold text-sm hover:bg-slate-800 hover:border-slate-600 transition flex items-center justify-center space-x-3"
          >
            <Map className="w-5 h-5 text-sky-400" />
            <span>Explore Civic Map</span>
          </button>
        </div>

        {/* Live Hero Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
            <p className="text-2xl font-extrabold text-white font-outfit">{stats.totalReportsSubmitted}+</p>
            <p className="text-xs text-slate-400 mt-1 flex items-center"><Users className="w-3.5 h-3.5 text-sky-400 mr-1" /> Citizen Reports</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-sky-500/30 bg-sky-950/20 backdrop-blur-sm">
            <p className="text-2xl font-extrabold text-sky-400 font-outfit">{stats.duplicateTicketsPrevented}</p>
            <p className="text-xs text-sky-300 mt-1 flex items-center"><ShieldCheck className="w-3.5 h-3.5 text-sky-400 mr-1" /> Duplicates Prevented</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
            <p className="text-2xl font-extrabold text-emerald-400 font-outfit">{stats.resolvedMasterIssues}</p>
            <p className="text-xs text-slate-400 mt-1 flex items-center"><CheckCircle className="w-3.5 h-3.5 text-emerald-400 mr-1" /> Master Issues Fixed</p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
            <p className="text-2xl font-extrabold text-amber-400 font-outfit">{stats.duplicateReductionPercentage}%</p>
            <p className="text-xs text-slate-400 mt-1">Admin Overhead Cut</p>
          </div>
        </div>

      </div>
    </section>
  );
}
