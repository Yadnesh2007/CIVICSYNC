import React, { useState } from 'react';
import { useIssues } from '../context/IssueContext';
import { Bell, CheckCircle2, AlertTriangle, Info, X } from 'lucide-react';

export default function NotificationToast() {
  const { notifications, markNotificationRead, setSelectedIssue, issues } = useIssues();
  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleNotificationClick = (notif) => {
    markNotificationRead(notif.id);
    if (notif.issueId) {
      const issue = issues.find(i => i.id === notif.issueId);
      if (issue) setSelectedIssue(issue);
    }
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-xl bg-slate-900/80 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition"
        title="Notifications"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-sky-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#131B2E] border border-slate-800 rounded-2xl shadow-2xl z-[99999] overflow-hidden backdrop-blur-xl animate-in fade-in slide-in-from-top-2">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900/60">
            <div className="flex items-center space-x-2">
              <Bell className="w-4 h-4 text-sky-400" />
              <span className="text-sm font-semibold text-white">Notifications</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
            {notifications.length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-400">
                No notifications right now.
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`p-4 hover:bg-slate-800/40 cursor-pointer transition flex items-start space-x-3 ${
                    !notif.read ? 'bg-sky-950/20' : ''
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {notif.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                    {notif.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                    {notif.type === 'info' && <Info className="w-5 h-5 text-sky-400" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-slate-200 truncate">{notif.title}</p>
                      <span className="text-[10px] text-slate-500">{notif.time}</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{notif.message}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
