import React, { useState } from 'react';
import { useIssues } from '../../context/IssueContext';
import SmartPriorityBadge from './SmartPriorityBadge';
import { calculateSmartPriority } from '../../services/aiEngine';
import { DEPARTMENTS } from '../../services/mockData';
import { ShieldCheck, Clock, Users, ArrowUpRight, CheckCircle2, AlertTriangle, Layers, Edit, Upload, RefreshCw } from 'lucide-react';

export default function AdminDashboard() {
  const { issues, stats, updateIssueStatus, reassignDepartment, setSelectedIssue } = useIssues();

  const [selectedDeptFilter, setSelectedDeptFilter] = useState('All');
  const [statusQueueFilter, setStatusQueueFilter] = useState('active'); // 'active' | 'all' | 'resolved'
  const [editingIssue, setEditingIssue] = useState(null);
  const [newStatus, setNewStatus] = useState('');
  const [adminNote, setAdminNote] = useState('');
  const [proofImage, setProofImage] = useState('');

  const RESOLVED_STATUSES = ['Resolved', 'Citizen Verified', 'Closed'];

  // Sort issues by Smart Priority score descending
  const sortedIssues = [...issues].sort((a, b) => {
    return calculateSmartPriority(b).score - calculateSmartPriority(a).score;
  });

  const filteredIssues = sortedIssues.filter(issue => {
    if (selectedDeptFilter !== 'All' && issue.department !== selectedDeptFilter) return false;
    if (statusQueueFilter === 'active' && RESOLVED_STATUSES.includes(issue.status)) return false;
    if (statusQueueFilter === 'resolved' && !RESOLVED_STATUSES.includes(issue.status)) return false;
    return true;
  });

  const handleOpenEdit = (issue) => {
    setEditingIssue(issue);
    setNewStatus(issue.status);
    setAdminNote('');
    setProofImage('');
  };

  const handleSaveStatus = (e) => {
    e.preventDefault();
    if (!editingIssue) return;

    updateIssueStatus(editingIssue.id, newStatus, adminNote, proofImage);
    setEditingIssue(null);
  };

  return (
    <div className="space-y-8">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-400 text-xs font-bold border border-amber-500/30">
              Municipal Officer Control Portal
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-outfit font-extrabold text-white mt-1">
            Executive Civic Intelligence Dashboard
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time duplicate prevention telemetry, smart priority routing, and department dispatching.
          </p>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        
        <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-2">
          <span className="text-xs text-slate-400 font-semibold block">Total Master Issues</span>
          <p className="text-3xl font-extrabold text-white font-outfit">{issues.length}</p>
          <span className="text-[11px] text-sky-400 font-medium">Unique physical problems</span>
        </div>

        <div className="p-5 rounded-3xl bg-sky-950/20 border border-sky-500/30 space-y-2">
          <span className="text-xs text-sky-300 font-semibold block">Duplicates Prevented</span>
          <p className="text-3xl font-extrabold text-sky-400 font-outfit">{stats.duplicateTicketsPrevented}</p>
          <span className="text-[11px] text-emerald-400 font-semibold">74.2% Workload Reduction</span>
        </div>

        <div className="p-5 rounded-3xl bg-amber-950/20 border border-amber-500/30 space-y-2">
          <span className="text-xs text-amber-300 font-semibold block">High Priority Queue</span>
          <p className="text-3xl font-extrabold text-amber-400 font-outfit">
            {issues.filter(i => calculateSmartPriority(i).score >= 70).length}
          </p>
          <span className="text-[11px] text-amber-200">Needs immediate dispatch</span>
        </div>

        <div className="p-5 rounded-3xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
          <span className="text-xs text-emerald-300 font-semibold block">Citizen Confirmations</span>
          <p className="text-3xl font-extrabold text-emerald-400 font-outfit">{stats.citizenConfirmationsCount}</p>
          <span className="text-[11px] text-emerald-300">Supporting evidence pieces</span>
        </div>

      </div>

      {/* Priority Queue & Department Filter */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-sky-400" />
            <h3 className="text-sm font-bold text-white">Smart Priority Action Queue</h3>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center space-x-1.5">
              <span className="text-slate-400">Queue Status:</span>
              <select
                value={statusQueueFilter}
                onChange={(e) => setStatusQueueFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-sky-400 font-bold focus:outline-none focus:border-sky-500"
              >
                <option value="active">Active Issues Only</option>
                <option value="all">All Issues (Active + Resolved)</option>
                <option value="resolved">Resolved / Fixed Only</option>
              </select>
            </div>

            <div className="flex items-center space-x-1.5">
              <span className="text-slate-400">Department:</span>
              <select
                value={selectedDeptFilter}
                onChange={(e) => setSelectedDeptFilter(e.target.value)}
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-white font-semibold focus:outline-none focus:border-sky-500"
              >
                <option value="All">All Departments</option>
                {Array.from(new Set(Object.values(DEPARTMENTS))).map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Priority Table */}
        <div className="overflow-x-auto rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-md">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/90 text-slate-400 uppercase font-semibold text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="p-4">Issue ID & Category</th>
                <th className="p-4">Location & Address</th>
                <th className="p-4">Smart Priority Score</th>
                <th className="p-4">Confirmations</th>
                <th className="p-4">Routed Department</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredIssues.map((issue) => {
                const priority = calculateSmartPriority(issue);
                return (
                  <tr key={issue.id} className="hover:bg-slate-800/40 transition">
                    <td className="p-4">
                      <div className="flex items-center space-x-3">
                        <img src={issue.primaryImage} alt="" className="w-10 h-10 rounded-lg object-cover border border-slate-700 shrink-0" />
                        <div>
                          <span className="font-mono font-bold text-sky-400 text-xs">#{issue.id}</span>
                          <p className="text-white font-semibold line-clamp-1">{issue.title}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      <p className="text-slate-200 line-clamp-1">{issue.address}</p>
                      <span className="text-[10px] text-slate-500">{issue.latitude.toFixed(4)}, {issue.longitude.toFixed(4)}</span>
                    </td>

                    <td className="p-4">
                      <SmartPriorityBadge issue={issue} />
                    </td>

                    <td className="p-4 font-bold text-slate-200">
                      <div className="flex items-center space-x-1">
                        <Users className="w-3.5 h-3.5 text-amber-400" />
                        <span>{issue.confirmationsCount} Citizens</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <select
                        value={issue.department}
                        onChange={(e) => reassignDepartment(issue.id, e.target.value)}
                        className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-[11px] text-sky-300 font-medium focus:outline-none focus:border-sky-500"
                      >
                        {Array.from(new Set(Object.values(DEPARTMENTS))).map(dept => (
                          <option key={dept} value={dept}>{dept}</option>
                        ))}
                      </select>
                    </td>

                    <td className="p-4">
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-200 font-semibold text-[11px]">
                        {issue.status}
                      </span>
                    </td>

                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => setSelectedIssue(issue)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold"
                      >
                        Details
                      </button>
                      <button
                        onClick={() => handleOpenEdit(issue)}
                        className="px-2.5 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-semibold"
                      >
                        Update
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit / Status Update Modal */}
      {editingIssue && (
        <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="bg-[#131B2E] border border-slate-800 rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white">Update Status for #{editingIssue.id}</h3>
              <button onClick={() => setEditingIssue(null)} className="text-slate-400 hover:text-white">✕</button>
            </div>

            <form onSubmit={handleSaveStatus} className="space-y-4 text-xs">
              
              <div>
                <label className="text-slate-300 font-semibold block mb-1">Select New Status:</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-sky-500"
                >
                  {["Reported", "Verified", "Assigned", "In Progress", "Repair Completed", "Quality Testing", "Resolved", "Citizen Verified", "Closed"].map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Official Municipal Dispatch Note:</label>
                <textarea
                  rows={3}
                  value={adminNote}
                  onChange={(e) => setAdminNote(e.target.value)}
                  placeholder="e.g., Road repair crew #4 dispatched with asphalt machinery..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold block mb-1">Upload Repair Proof Photo (For Resolution):</label>
                <input
                  type="text"
                  value={proofImage}
                  onChange={(e) => setProofImage(e.target.value)}
                  placeholder="Paste URL or click simulate repair photo"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white focus:outline-none focus:border-sky-500 mb-2"
                />
                <button
                  type="button"
                  onClick={() => setProofImage("https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=800&q=80")}
                  className="px-3 py-1 rounded-lg bg-slate-800 text-sky-400 font-semibold"
                >
                  Simulate Repair Photo Upload
                </button>
              </div>

              <div className="pt-4 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEditingIssue(null)}
                  className="px-4 py-2 rounded-xl border border-slate-700 text-slate-300 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-sky-500 text-white font-bold hover:bg-sky-400 shadow-md"
                >
                  Save Updates
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
