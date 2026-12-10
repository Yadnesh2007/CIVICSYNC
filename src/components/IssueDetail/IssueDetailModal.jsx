import React, { useState } from 'react';
import { useIssues } from '../../context/IssueContext';
import SmartPriorityBadge from '../Dashboard/SmartPriorityBadge';
import AiScoreBreakdown from './AiScoreBreakdown';
import { X, MapPin, Calendar, Building, AlertTriangle, ShieldCheck, CheckCircle2, Clock, Users, ThumbsUp, Sparkles, Copy, FlaskConical, Wrench, CheckCheck } from 'lucide-react';

export default function IssueDetailModal() {
  const { selectedIssue, setSelectedIssue, activeRole, verifyCitizenResolution } = useIssues();
  const [activeTab, setActiveTab] = useState('evidence'); // 'evidence' | 'duplicates' | 'testing' | 'timeline' | 'ai'

  if (!selectedIssue) return null;

  const STATUS_STEPS = [
    { key: 'Reported', label: 'Reported' },
    { key: 'Verified', label: 'AI Verified' },
    { key: 'Assigned', label: 'Assigned' },
    { key: 'In Progress', label: 'In Progress' },
    { key: 'Repair Completed', label: 'Repair Completed' },
    { key: 'Quality Testing', label: 'Quality Testing' },
    { key: 'Citizen Verified', label: 'Citizen Verified' },
    { key: 'Closed', label: 'Closed' }
  ];

  const getStepIndex = (status) => {
    switch (status) {
      case 'Reported': return 0;
      case 'Verified': return 1;
      case 'Assigned': return 2;
      case 'In Progress': return 3;
      case 'Repair Completed': return 4;
      case 'Quality Testing': return 5;
      case 'Resolved': return 5;
      case 'Citizen Verified': return 6;
      case 'Closed': return 7;
      default: return 0;
    }
  };

  const currentStepIdx = getStepIndex(selectedIssue.status);

  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-slate-800 flex items-start justify-between bg-slate-900/90 shrink-0">
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-bold text-sky-400">#{selectedIssue.id}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-xs font-medium">
                {selectedIssue.category}
              </span>
              <SmartPriorityBadge issue={selectedIssue} />
            </div>
            <h2 className="text-xl font-bold text-white">{selectedIssue.title}</h2>
            <p className="text-xs text-slate-400 flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-1 text-sky-400 shrink-0" />
              <span>{selectedIssue.address}</span>
            </p>
          </div>

          <button
            onClick={() => setSelectedIssue(null)}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Progress Timeline Stepper */}
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
              <span className="flex items-center">
                <Clock className="w-4 h-4 text-sky-400 mr-1.5" />
                Issue Resolution & Quality Inspection Lifecycle
              </span>
              <span className="text-sky-400 font-mono">{selectedIssue.status}</span>
            </div>

            <div className="grid grid-cols-4 sm:grid-cols-8 gap-1 pt-2">
              {STATUS_STEPS.map((step, idx) => {
                const isPassed = idx <= currentStepIdx;
                const isCurrent = idx === currentStepIdx;

                return (
                  <div key={step.key} className="flex flex-col items-center text-center space-y-1">
                    <div className={`w-full h-1.5 rounded-full transition-all ${
                      isPassed ? (step.key === 'Quality Testing' ? 'bg-amber-400 shadow-sm shadow-amber-400/50' : 'bg-sky-400') : 'bg-slate-800'
                    }`} />
                    <span className={`text-[10px] font-semibold leading-tight ${
                      isCurrent ? 'text-sky-400 font-bold' : isPassed ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {step.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Issue Primary Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Media & Description */}
            <div className="space-y-4">
              <div className="relative group rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
                <img
                  src={selectedIssue.primaryImage}
                  alt={selectedIssue.title}
                  className="w-full h-52 object-cover"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-[10px] text-slate-300 font-semibold border border-slate-700">
                  Primary Evidence Photo
                </div>
              </div>

              {/* Resolution / Testing Proof Image if available */}
              {selectedIssue.resolutionProofImage && (
                <div className="relative rounded-2xl overflow-hidden border border-emerald-500/40 bg-emerald-950/20">
                  <img
                    src={selectedIssue.resolutionProofImage}
                    alt="Repair Proof"
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-950/90 text-emerald-300 font-bold text-[10px] border border-emerald-500/40 flex items-center space-x-1">
                    <CheckCheck className="w-3.5 h-3.5" />
                    <span>Official Repair & Patchwork Verification Photo</span>
                  </div>
                </div>
              )}

              <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2 text-xs">
                <span className="text-slate-400 font-semibold block">Issue Description:</span>
                <p className="text-slate-200 leading-relaxed">{selectedIssue.description}</p>
              </div>
            </div>

            {/* Right Column: Key Details & Tabs */}
            <div className="space-y-4">
              
              {/* Quick Info Cards */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 text-[10px] font-semibold block">Department</span>
                  <span className="text-white font-bold">{selectedIssue.department}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 text-[10px] font-semibold block">Reported By</span>
                  <span className="text-white font-bold">{selectedIssue.reportedBy}</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <span className="text-slate-400 text-[10px] font-semibold block">Citizen Confirmations</span>
                  <span className="text-sky-400 font-bold">{selectedIssue.confirmationsCount} Citizens</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-rose-500/30 bg-rose-950/10">
                  <span className="text-rose-400 text-[10px] font-semibold flex items-center">
                    <Copy className="w-3 h-3 mr-1 text-rose-500" />
                    Duplicates Prevented
                  </span>
                  <span className="text-rose-400 font-bold">{selectedIssue.duplicatesAvoidedCount || selectedIssue.duplicateReports?.length || 0} Merged Tickets</span>
                </div>
              </div>

              {/* Private Sector Contractor Badge */}
              {selectedIssue.adoptedByContractor && (
                <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/40 flex items-center justify-between text-xs">
                  <div>
                    <span className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider block">Adopted Private Sector Partner</span>
                    <span className="text-white font-extrabold">{selectedIssue.adoptedByContractor}</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold border border-emerald-500/30">
                    Municipal Incentive Scheme
                  </span>
                </div>
              )}

              {/* Road Quality & Load Testing Status Box */}
              {(selectedIssue.status === 'Quality Testing' || selectedIssue.qualityTesting) && (
                <div className="p-4 rounded-2xl bg-amber-950/20 border border-amber-500/40 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-amber-300 flex items-center">
                      <FlaskConical className="w-4 h-4 text-amber-400 mr-1.5" />
                      Post-Repair Quality & Road Endurance Testing
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-400 font-extrabold text-[10px] border border-amber-500/30">
                      {selectedIssue.qualityTesting?.status || 'Testing In Progress'}
                    </span>
                  </div>

                  <div className="space-y-1 text-slate-300">
                    <p><strong>Test Type:</strong> {selectedIssue.qualityTesting?.testType || 'Asphalt Compaction & Load Endurance Test (IS 2720)'}</p>
                    <p><strong>Quality Inspector:</strong> {selectedIssue.qualityTesting?.inspector || 'Er. V. K. Deshmukh (Municipal Auditor)'}</p>
                    <p><strong>Compaction Score:</strong> <span className="text-emerald-400 font-bold">{selectedIssue.qualityTesting?.compactionScore || '98.2% Passed'}</span></p>
                  </div>

                  <p className="text-[11px] text-slate-400 italic bg-slate-900/60 p-2.5 rounded-xl border border-slate-800">
                    "{selectedIssue.qualityTesting?.notes || 'Physical repair completed. Road surface is currently undergoing curing and load endurance testing prior to final citizen signoff.'}"
                  </p>
                </div>
              )}

              {/* Citizen Resolution Audit Widget */}
              {(selectedIssue.status === 'Resolved' || selectedIssue.status === 'Quality Testing' || selectedIssue.status === 'Citizen Verified') && (
                <div className="p-4 rounded-2xl bg-sky-950/20 border border-sky-500/40 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white flex items-center">
                      <ShieldCheck className="w-4 h-4 text-sky-400 mr-1.5" />
                      Citizen Resolution Quality Audit
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 font-extrabold text-[10px]">
                      {selectedIssue.resolutionVerification?.yesFixed || 0} Citizens Confirmed Fixed
                    </span>
                  </div>

                  <p className="text-slate-300">
                    Municipal authorities marked this repair complete & tested. Has the physical issue been fixed to your satisfaction?
                  </p>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => verifyCitizenResolution(selectedIssue.id, 'Yes, fixed', 'Verified post-repair condition.')}
                      className="flex-1 py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-xs flex items-center justify-center space-x-1.5 transition"
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>Yes, Fixed</span>
                    </button>

                    <button
                      onClick={() => verifyCitizenResolution(selectedIssue.id, 'Not fixed', 'Issue still needs attention.')}
                      className="flex-1 py-2 px-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 text-rose-400 font-bold text-xs flex items-center justify-center space-x-1.5 transition"
                    >
                      <span>Not Fixed (Re-open)</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Tabs Container */}
              <div className="flex items-center space-x-1 p-1 bg-slate-900/80 rounded-2xl border border-slate-800 overflow-x-auto">
                <button
                  onClick={() => setActiveTab('evidence')}
                  className={`px-3 py-2 rounded-xl text-[11px] font-semibold transition whitespace-nowrap ${
                    activeTab === 'evidence' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Witness Evidence ({selectedIssue.confirmationsCount})
                </button>

                {/* Red Color Icon Badge for Merged Duplicates */}
                <button
                  onClick={() => setActiveTab('duplicates')}
                  className={`px-3 py-2 rounded-xl text-[11px] font-semibold transition whitespace-nowrap flex items-center space-x-1 ${
                    activeTab === 'duplicates'
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                      : 'text-rose-400 hover:text-rose-300 hover:bg-rose-950/30'
                  }`}
                >
                  <Copy className="w-3.5 h-3.5 text-rose-400" />
                  <span>Merged Duplicates ({selectedIssue.duplicateReports?.length || 0})</span>
                </button>

                <button
                  onClick={() => setActiveTab('timeline')}
                  className={`px-3 py-2 rounded-xl text-[11px] font-semibold transition whitespace-nowrap ${
                    activeTab === 'timeline' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Timeline
                </button>

                <button
                  onClick={() => setActiveTab('ai')}
                  className={`px-3 py-2 rounded-xl text-[11px] font-semibold transition whitespace-nowrap ${
                    activeTab === 'ai' ? 'bg-sky-500 text-white shadow-md' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  AI Signals
                </button>
              </div>

              {/* Tab 1: Witness Evidence */}
              {activeTab === 'evidence' && (
                <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                  {selectedIssue.confirmations.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800">
                      No secondary witness evidence linked yet. Primary report registered by {selectedIssue.reportedBy}.
                    </div>
                  ) : (
                    selectedIssue.confirmations.map((conf) => (
                      <div key={conf.id} className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white flex items-center">
                            <Users className="w-3.5 h-3.5 text-sky-400 mr-1.5" />
                            {conf.userName}
                          </span>
                          <span className="text-[10px] text-slate-500">{new Date(conf.timestamp).toLocaleString()}</span>
                        </div>

                        <p className="text-slate-300 italic">"{conf.comment}"</p>

                        {conf.evidenceImage && (
                          <img src={conf.evidenceImage} alt="Witness Evidence" className="w-full h-28 object-cover rounded-xl border border-slate-700 mt-2" />
                        )}
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Tab 2: Merged Duplicates with Red Color Badges & Icons */}
              {activeTab === 'duplicates' && (
                <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                  {(!selectedIssue.duplicateReports || selectedIssue.duplicateReports.length === 0) ? (
                    <div className="p-6 text-center text-xs text-slate-400 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-1">
                      <p className="font-semibold text-slate-300">No duplicate reports merged yet.</p>
                      <p className="text-[11px] text-slate-500">AI automatically intercepts and merges duplicate complaints here.</p>
                    </div>
                  ) : (
                    selectedIssue.duplicateReports.map((dup) => (
                      <div key={dup.id} className="p-4 rounded-2xl bg-slate-900/90 border border-rose-500/40 bg-rose-950/10 space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Copy className="w-3.5 h-3.5 text-rose-500" />
                            <span className="font-mono font-bold text-rose-400">#{dup.id}</span>
                            <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 font-bold text-[10px] border border-rose-500/40">
                              {dup.status}
                            </span>
                          </div>
                          <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-400 font-extrabold text-[10px] border border-rose-500/30">
                            {dup.matchScore}% AI Match
                          </span>
                        </div>

                        <p className="text-slate-200">"{dup.description}"</p>

                        {dup.image && (
                          <img src={dup.image} alt="Duplicate Complaint Media" className="w-full h-28 object-cover rounded-xl border border-slate-700 mt-2" />
                        )}

                        <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                          <span>Submitted by: <strong>{dup.submittedBy}</strong></span>
                          <span>Distance: <strong>{dup.distanceMeters || 15}m away</strong></span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Tab 3: Full Timeline History including Repair & Testing */}
              {activeTab === 'timeline' && (
                <div className="space-y-3 max-h-[320px] overflow-y-auto pr-1">
                  {selectedIssue.timeline.map((item, idx) => (
                    <div key={idx} className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-1 text-xs relative">
                      <div className="flex items-center justify-between">
                        <span className={`font-bold ${
                          item.status === 'Quality Testing' ? 'text-amber-400' :
                          item.status === 'Repair Completed' ? 'text-emerald-400' :
                          item.status === 'Citizen Verified' ? 'text-sky-400' : 'text-slate-200'
                        }`}>
                          {item.status}
                        </span>
                        <span className="text-[10px] text-slate-500">{new Date(item.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-slate-200">{item.note}</p>
                      <span className="text-[10px] text-slate-400 block">Actor: {item.actor}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Tab 4: AI Signals */}
              {activeTab === 'ai' && (
                <AiScoreBreakdown breakdown={selectedIssue.aiScoreBreakdown} />
              )}

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
