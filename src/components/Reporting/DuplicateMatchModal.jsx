import React, { useState } from 'react';
import { useIssues } from '../../context/IssueContext';
import { AlertTriangle, CheckCircle2, X, MapPin, Users, Sparkles, Layers, ArrowRight } from 'lucide-react';

export default function DuplicateMatchModal() {
  const { duplicateModalData, setDuplicateModalData, confirmExistingIssue, createNewMasterIssue } = useIssues();
  const [userComment, setUserComment] = useState("");

  if (!duplicateModalData) return null;

  const { draft, topMatch } = duplicateModalData;
  const { issue, matchScore, breakdown, distanceMeters } = topMatch;

  const handleConfirm = () => {
    confirmExistingIssue(issue.id, draft, userComment);
  };

  const handleReportAsNew = () => {
    createNewMasterIssue(draft);
    setDuplicateModalData(null);
  };

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="bg-[#131B2E] border border-amber-500/40 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto">
        
        {/* Top Warning Banner */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start space-x-3 mb-6">
          <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-amber-300">
              A similar issue was reported {distanceMeters} meters away!
            </h3>
            <p className="text-xs text-amber-200/80 mt-1">
              CivicSync AI spatial matching detected an active Master Issue matching your report. Instead of creating a duplicate ticket, confirm this issue to add your photo as supporting evidence.
            </p>
          </div>
        </div>

        {/* Top Match Issue Preview Card */}
        <div className="p-5 rounded-2xl bg-slate-900/90 border border-slate-700 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-mono font-bold text-sky-400 text-sm">Issue #{issue.id}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-bold text-xs">
                {issue.category}
              </span>
            </div>
            <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-extrabold animate-pulse">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{matchScore}% Match Probability</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <img 
              src={issue.primaryImage} 
              alt={issue.title} 
              className="w-full sm:w-36 h-28 object-cover rounded-xl border border-slate-700 shrink-0" 
            />
            <div className="space-y-2 flex-1">
              <h4 className="text-sm font-bold text-white leading-snug">{issue.title}</h4>
              <p className="text-xs text-slate-300 line-clamp-2">{issue.description}</p>
              <div className="flex items-center space-x-4 text-[11px] text-slate-400 pt-1">
                <span className="flex items-center"><MapPin className="w-3.5 h-3.5 text-sky-400 mr-1" /> {issue.address}</span>
                <span className="flex items-center"><Users className="w-3.5 h-3.5 text-amber-400 mr-1" /> {issue.confirmationsCount} Citizens Confirmed</span>
              </div>
            </div>
          </div>

          {/* AI Signal Score Breakdown */}
          <div className="pt-3 border-t border-slate-800 grid grid-cols-5 gap-2 text-center text-[10px]">
            <div className="p-2 rounded-lg bg-slate-950/60">
              <span className="text-slate-400 block">GPS Dist</span>
              <span className="text-sky-400 font-bold">{breakdown.location}%</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60">
              <span className="text-slate-400 block">Vision</span>
              <span className="text-indigo-400 font-bold">{breakdown.image}%</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60">
              <span className="text-slate-400 block">Text NLP</span>
              <span className="text-cyan-400 font-bold">{breakdown.text}%</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60">
              <span className="text-slate-400 block">Category</span>
              <span className="text-amber-400 font-bold">{breakdown.category}%</span>
            </div>
            <div className="p-2 rounded-lg bg-slate-950/60">
              <span className="text-slate-400 block">Time</span>
              <span className="text-emerald-400 font-bold">{breakdown.time}%</span>
            </div>
          </div>
        </div>

        {/* Optional Witness Note input */}
        <div className="mt-5 space-y-2">
          <label className="text-xs font-semibold text-slate-300 block">
            Add Your Witness Observation / Note (Optional):
          </label>
          <input
            type="text"
            value={userComment}
            onChange={(e) => setUserComment(e.target.value)}
            placeholder="e.g., Confirmed! This pothole broke a car axle this morning."
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-end gap-3">
          <button
            onClick={handleReportAsNew}
            className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-700 text-slate-300 text-xs font-semibold hover:bg-slate-800 transition"
          >
            Report as Different Issue
          </button>

          <button
            onClick={handleConfirm}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-xs font-bold shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-[1.02] active:scale-[0.98] transition flex items-center justify-center space-x-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Confirm Existing Issue (Link Evidence)</span>
          </button>
        </div>

      </div>
    </div>
  );
}
