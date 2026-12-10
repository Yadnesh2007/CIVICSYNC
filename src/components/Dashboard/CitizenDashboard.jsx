import React, { useState } from 'react';
import { useIssues } from '../../context/IssueContext';
import SmartPriorityBadge from './SmartPriorityBadge';
import { MapPin, Users, CheckCircle2, Clock, Eye, AlertTriangle, ShieldCheck, ChevronRight, ThumbsUp, ThumbsDown } from 'lucide-react';

export default function CitizenDashboard() {
  const { issues, setSelectedIssue, verifyCitizenResolution, setIsReportWizardOpen } = useIssues();
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'resolved' | 'confirmed'
  const [search, setSearch] = useState('');
  const [verificationFeedback, setVerificationFeedback] = useState({});

  const RESOLVED_STATUSES = ['Resolved', 'Citizen Verified', 'Closed'];

  const filteredIssues = issues.filter(issue => {
    const matchesSearch = issue.title.toLowerCase().includes(search.toLowerCase()) || 
                          issue.id.toLowerCase().includes(search.toLowerCase()) ||
                          issue.category.toLowerCase().includes(search.toLowerCase());
    if (!matchesSearch) return false;

    if (filter === 'active') return !RESOLVED_STATUSES.includes(issue.status);
    if (filter === 'resolved') return RESOLVED_STATUSES.includes(issue.status);
    if (filter === 'confirmed') return issue.confirmationsCount > 1;
    if (filter === 'duplicates') return Boolean(issue.duplicateReports && issue.duplicateReports.length > 0);
    return true;
  });

  const timelineSteps = ["Reported", "Verified", "Assigned", "In Progress", "Resolved", "Citizen Verified", "Closed"];

  const handleVerifySubmit = (issueId, vote) => {
    const comment = verificationFeedback[issueId] || "";
    verifyCitizenResolution(issueId, vote, comment);
  };

  return (
    <div className="space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-outfit font-extrabold text-white">
            My Citizen Reports & Tracking Hub
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Monitor real-time progress, view linked confirmations, and audit resolved issues.
          </p>
        </div>

        <button
          onClick={() => setIsReportWizardOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs shadow-lg shadow-sky-500/25 transition shrink-0"
        >
          + Report New Issue
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
        <div className="flex items-center space-x-1 overflow-x-auto w-full sm:w-auto">
          {[
            { id: 'all', label: 'All Reports' },
            { id: 'active', label: 'Active Issues' },
            { id: 'confirmed', label: 'Confirmed Existing' },
            { id: 'duplicates', label: 'Merged Duplicates' },
            { id: 'resolved', label: 'Resolved & Audit' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                filter === t.id
                  ? 'bg-sky-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <input
          type="text"
          placeholder="Search by ID, Category, Road..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-64 px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
        />
      </div>

      {/* Issues Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredIssues.map((issue) => {
          const currentStepIdx = timelineSteps.indexOf(issue.status);

          return (
            <div key={issue.id} className="glass-card glass-card-hover p-6 rounded-3xl space-y-5 flex flex-col justify-between">
              
              <div className="space-y-4">
                
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-mono font-bold text-sky-400 text-sm">#{issue.id}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-bold text-xs">
                        {issue.category}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug">{issue.title}</h3>
                  </div>
                  <SmartPriorityBadge issue={issue} />
                </div>

                {/* Body Details */}
                <div className="flex gap-4">
                  <img
                    src={issue.primaryImage}
                    alt={issue.title}
                    className="w-24 h-24 rounded-2xl object-cover border border-slate-700 shrink-0"
                  />
                  <div className="space-y-2 text-xs text-slate-300 flex-1">
                    <p className="line-clamp-2">{issue.description}</p>
                    <div className="flex items-center space-x-3 text-slate-400 text-[11px]">
                      <span className="flex items-center"><MapPin className="w-3.5 h-3.5 text-sky-400 mr-1" /> {issue.address}</span>
                    </div>
                    <div className="flex items-center space-x-3 text-[11px]">
                      <span className="px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-400 font-semibold border border-sky-500/20 flex items-center">
                        <Users className="w-3 h-3 mr-1" /> {issue.confirmationsCount} Confirmations
                      </span>
                      {issue.duplicatesAvoidedCount > 0 && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20 flex items-center">
                          <ShieldCheck className="w-3 h-3 mr-1" /> {issue.duplicatesAvoidedCount} Duplicates Prevented
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Progress Timeline Stepper */}
                <div className="pt-3 border-t border-slate-800/80 space-y-2">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-400">
                    <span>Status Progress: <strong className="text-white">{issue.status}</strong></span>
                    <span>Dept: {issue.department}</span>
                  </div>

                  <div className="grid grid-cols-5 gap-1 pt-1">
                    {timelineSteps.slice(0, 5).map((step, idx) => {
                      const isDone = idx <= currentStepIdx;
                      return (
                        <div key={step} className="space-y-1">
                          <div className={`h-1.5 rounded-full transition-all ${
                            isDone ? 'bg-sky-400 shadow-sm shadow-sky-400/50' : 'bg-slate-800'
                          }`} />
                          <span className={`text-[9px] block truncate text-center font-medium ${
                            isDone ? 'text-sky-300' : 'text-slate-600'
                          }`}>{step}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Citizen Audit / Resolution Verification Box */}
                {issue.status === 'Resolved' && (
                  <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/30 space-y-3">
                    <div className="flex items-center justify-between text-xs font-bold text-emerald-400">
                      <span className="flex items-center"><CheckCircle2 className="w-4 h-4 mr-1.5" /> Municipal Repair Completed!</span>
                      <span className="text-[10px] text-slate-400 font-normal">Audit Required</span>
                    </div>

                    <p className="text-xs text-slate-300">
                      Municipal officers marked this issue as resolved. Has the physical problem actually been fixed?
                    </p>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleVerifySubmit(issue.id, 'Yes, fixed')}
                        className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>Yes, Fixed</span>
                      </button>

                      <button
                        onClick={() => handleVerifySubmit(issue.id, 'Not fixed')}
                        className="flex-1 py-2 px-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-400 font-bold text-xs flex items-center justify-center space-x-1.5 transition"
                      >
                        <ThumbsDown className="w-3.5 h-3.5" />
                        <span>Not Fixed (Reopen)</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* View Full Master Ticket CTA */}
              <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">Reported on {new Date(issue.dateReported).toLocaleDateString()}</span>
                <button
                  onClick={() => setSelectedIssue(issue)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300 flex items-center space-x-1"
                >
                  <span>View Master Evidence</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
