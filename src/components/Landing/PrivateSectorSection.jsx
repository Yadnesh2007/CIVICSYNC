import React from 'react';
import { useIssues } from '../../context/IssueContext';
import { Building2, TrendingUp, Award, IndianRupee, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function PrivateSectorSection() {
  const { setActiveRole, setActiveTab } = useIssues();

  return (
    <section className="py-20 bg-gradient-to-b from-[#0B0F19] via-slate-950 to-[#0B0F19] relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-bold text-emerald-400 tracking-widest uppercase bg-emerald-500/10 border border-emerald-500/30 px-3.5 py-1 rounded-full">
            Public-Private Partnership Framework
          </span>
          <h2 className="text-3xl sm:text-4xl font-outfit font-extrabold text-white tracking-tight">
            Solve More Civic Issues → Win More Municipal Tenders
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            CivicSync AI connects private infrastructure contractors directly to municipal maintenance queues. The more master issues solved by a contractor, the higher their <strong className="text-emerald-400">Municipal Bidding Weightage (Up to 3.5x Multiplier)</strong>, CSR Tax Rebates, and first-right-of-refusal perks.
          </p>
        </div>

        {/* 3 Step Public-Private Incentive Cycle */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 relative">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
              <Building2 className="w-6 h-6" />
            </div>
            <span className="font-mono text-emerald-400 text-xs font-bold block">STEP 01</span>
            <h3 className="text-lg font-bold text-white">Direct Issue Adoption</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Private infrastructure contractors browse open master issues (potholes, streetlights, drainage) and adopt tickets for direct resolution under municipal guidelines.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 relative">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <span className="font-mono text-sky-400 text-xs font-bold block">STEP 02</span>
            <h3 className="text-lg font-bold text-white">Citizen Audit & Verification</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Upon repair completion, nearby citizens verify the physical fix on-site. High approval ratings boost contractor quality scores.
            </p>
          </div>

          <div className="p-6 rounded-3xl bg-slate-900/80 border border-emerald-500/40 bg-emerald-950/10 space-y-4 relative">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <TrendingUp className="w-6 h-6" />
            </div>
            <span className="font-mono text-amber-400 text-xs font-bold block">STEP 03</span>
            <h3 className="text-lg font-bold text-white">Unlock 3.5x Tender Boost</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Earn Platinum Tier status: +250% higher winning chance on major smart city tenders & up to ₹25 Lakhs municipal CSR tax rebates.
            </p>
          </div>

        </div>

        {/* CTA Banner for Private Contractors */}
        <div className="p-8 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/40 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-xl font-extrabold text-white font-outfit">Are you a Private Infrastructure Contractor?</h3>
            <p className="text-xs text-slate-300">
              Join the Municipal Preferred Partner Hub and start solving local issues today to gain tender priority bonuses.
            </p>
          </div>

          <button
            onClick={() => {
              setActiveRole('contractor');
              setActiveTab('dashboard');
            }}
            className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xs shadow-xl shadow-emerald-500/20 hover:scale-105 transition flex items-center space-x-2 shrink-0"
          >
            <span>Open Private Sector Hub</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
