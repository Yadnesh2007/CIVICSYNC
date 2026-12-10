import React, { useState } from 'react';
import { useIssues } from '../../context/IssueContext';
import { CONTRACTOR_TIERS, PRIVATE_CONTRACTORS_LEADERBOARD } from '../../services/mockData';
import SmartPriorityBadge from './SmartPriorityBadge';
import { Building2, Award, TrendingUp, IndianRupee, CheckCircle2, ShieldCheck, Zap, ArrowUpRight, PlusCircle, Wrench, Users } from 'lucide-react';

export default function PrivateContractorDashboard() {
  const { issues, adoptIssueByContractor, setSelectedIssue, contractors } = useIssues();

  const [contractorName, setContractorName] = useState("L&T Infrastructure & Civic Works");
  const activeContractor = contractors.find(c => c.name === contractorName) || contractors[0];

  // Open issues available for adoption
  const openForAdoption = issues.filter(i => i.status === 'Reported' || i.status === 'Verified' || i.status === 'Assigned');

  return (
    <div className="space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 flex items-center space-x-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>Private Sector Municipal Partnership Program</span>
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-outfit font-extrabold text-white mt-2">
            Contractor Incentive & Preferred Bidding Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
            <strong>Core Rule:</strong> The more civic issues resolved by a private sector contractor, the higher their <strong className="text-emerald-400">Municipal Tender Priority Multiplier (Up to 3.5x)</strong>, CSR Tax Rebates, and direct contract allocation perks.
          </p>
        </div>

        {/* Company Selector */}
        <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shrink-0">
          <label className="text-[10px] text-slate-400 font-semibold block mb-1">Active Contractor Account:</label>
          <select
            value={contractorName}
            onChange={(e) => setContractorName(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-xs text-emerald-400 font-bold focus:outline-none"
          >
            {contractors.map(c => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Contractor Performance & Bidding Telemetry */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        <div className="p-6 rounded-3xl bg-slate-900/80 border border-emerald-500/40 bg-emerald-950/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Tender Bidding Bonus</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-emerald-400 font-outfit">{activeContractor.tenderPriorityMultiplier}</p>
          <p className="text-[11px] text-slate-300">250% higher weightage on major municipal smart city tenders!</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Contractor Level</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Award className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-white font-outfit">{activeContractor.tier}</p>
          <p className="text-[11px] text-amber-300 font-semibold">Level {activeContractor.level} Preferred Vendor</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">Master Issues Solved</span>
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-white font-outfit">{activeContractor.issuesSolvedCount}</p>
          <p className="text-[11px] text-slate-400">Citizen verified repairs</p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-semibold">CSR Tax Rebate Earned</span>
            <div className="w-8 h-8 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-extrabold text-white font-outfit">₹{activeContractor.csrTaxRebateEarnedINR.toLocaleString('en-IN')}</p>
          <p className="text-[11px] text-slate-400">Municipal tax credit certificate</p>
        </div>

      </div>

      {/* Tier Multiplier Matrix & Benefits System */}
      <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center">
          <Zap className="w-5 h-5 text-emerald-400 mr-2" />
          Municipal Contractor Bidding Incentive Tiers
        </h3>
        <p className="text-xs text-slate-400">
          The table below illustrates how resolving more public civic problems directly increases private contractor bidding priority on municipal tenders:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 pt-2">
          {CONTRACTOR_TIERS.map((t) => (
            <div
              key={t.tier}
              className={`p-4 rounded-2xl border space-y-3 relative ${
                activeContractor.tier === t.tier
                  ? 'bg-emerald-950/30 border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              {activeContractor.tier === t.tier && (
                <span className="absolute -top-2.5 right-4 px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-extrabold text-[10px]">
                  YOUR CURRENT TIER
                </span>
              )}

              <div className="flex items-center justify-between">
                <h4 className="font-bold text-white text-sm">{t.tier}</h4>
                <span className="text-xs font-extrabold text-emerald-400 font-mono">{t.tenderMultiplier}</span>
              </div>

              <div className="text-xs space-y-1 text-slate-300">
                <p>Issues Required: <strong className="text-white">{t.issuesRequired}+ Fixed</strong></p>
                <p>Tax Credit: <strong className="text-emerald-400">₹{(t.csrTaxRebateINR / 100000).toFixed(1)} Lakhs</strong></p>
              </div>

              <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-800/80 leading-snug">
                {t.perks}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Available Issues for Adoption */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center">
              <Wrench className="w-5 h-5 text-sky-400 mr-2" />
              Open Civic Issues Available for Private Adoption
            </h3>
            <p className="text-xs text-slate-400">Adopt and repair an open master issue to earn tender bidding points & tax credits.</p>
          </div>
          <span className="text-xs text-sky-400 font-semibold bg-sky-500/10 px-3 py-1 rounded-full border border-sky-500/30">
            {openForAdoption.length} Open Opportunities
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {openForAdoption.map((issue) => (
            <div key={issue.id} className="glass-card glass-card-hover p-5 rounded-3xl space-y-4 flex flex-col justify-between">
              
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-sky-400 text-xs">#{issue.id}</span>
                  <SmartPriorityBadge issue={issue} />
                </div>

                <h4 className="text-sm font-bold text-white leading-snug">{issue.title}</h4>

                <img src={issue.primaryImage} alt="" className="w-full h-32 object-cover rounded-2xl border border-slate-700" />

                <p className="text-xs text-slate-300 line-clamp-2">{issue.description}</p>
                
                <div className="text-[11px] text-slate-400 space-y-1">
                  <p>📍 {issue.address}</p>
                  <p>👥 {issue.confirmationsCount} Citizens Confirmed</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={() => setSelectedIssue(issue)}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  Inspect
                </button>

                <button
                  onClick={() => adoptIssueByContractor(issue.id, activeContractor.name)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-500/20 hover:scale-105 transition flex items-center space-x-1"
                >
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Adopt & Fix Issue (+50 Pts)</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Contractor Leaderboard */}
      <div className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h3 className="text-lg font-bold text-white flex items-center">
          <Award className="w-5 h-5 text-amber-400 mr-2" />
          Top Private Sector Civic Maintenance Leaderboard
        </h3>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-3">Contractor Name</th>
                <th className="p-3">Specialty</th>
                <th className="p-3">Current Tier</th>
                <th className="p-3">Issues Solved</th>
                <th className="p-3">Tender Bidding Multiplier</th>
                <th className="p-3">CSR Tax Rebate Earned</th>
                <th className="p-3 text-right">Approval</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {contractors.map((c, idx) => (
                <tr key={c.id} className="hover:bg-slate-800/40">
                  <td className="p-3 font-bold text-white flex items-center space-x-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-sky-400 flex items-center justify-center text-[10px] font-mono">{idx + 1}</span>
                    <span>{c.name}</span>
                  </td>
                  <td className="p-3 text-slate-400">{c.specialty}</td>
                  <td className="p-3"><span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold text-[11px]">{c.tier}</span></td>
                  <td className="p-3 font-bold text-white">{c.issuesSolvedCount} Issues</td>
                  <td className="p-3 font-bold text-emerald-400">{c.tenderPriorityMultiplier}</td>
                  <td className="p-3 text-slate-200 font-mono">₹{c.csrTaxRebateEarnedINR.toLocaleString('en-IN')}</td>
                  <td className="p-3 text-right font-bold text-amber-400">{c.citizenApprovalRating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
