import React, { useState } from 'react';
import { useIssues } from '../../context/IssueContext';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';
import SmartPriorityBadge from '../Dashboard/SmartPriorityBadge';
import { Layers, MapPin, Users, Filter, Flame, ChevronRight, ShieldCheck, Copy } from 'lucide-react';

// Custom Marker Generator with Red Duplicate Count Icon Badge
const createCustomMarkerIcon = (category, severity, confirmationsCount, duplicateCount = 0) => {
  let color = '#38BDF8';
  if (severity === 'Critical') color = '#F43F5E';
  if (severity === 'High') color = '#F59E0B';
  if (severity === 'Medium') color = '#38BDF8';
  if (severity === 'Low') color = '#10B981';

  const countDisplay = duplicateCount || confirmationsCount || 0;

  const html = `
    <div style="
      position: relative;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: #0F172A;
      border: 3px solid ${color};
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 12px ${color}80;
    ">
      <div style="width: 12px; height: 12px; border-radius: 50%; background: ${color};"></div>
      
      <!-- Red Color Icon Badge for Intercepted Duplicates -->
      <span style="
        position: absolute;
        top: -8px;
        right: -8px;
        background: #F43F5E;
        color: #FFFFFF;
        font-size: 10px;
        font-weight: 900;
        border-radius: 9999px;
        padding: 2px 6px;
        border: 2px solid #0F172A;
        box-shadow: 0 2px 6px rgba(244,63,94,0.6);
        display: flex;
        align-items: center;
        gap: 2px;
      ">
        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
        ${countDisplay}
      </span>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-leaflet-marker',
    iconSize: [36, 36],
    iconAnchor: [18, 18],
    popupAnchor: [0, -20]
  });
};

export default function CivicMap() {
  const { issues, setSelectedIssue, hotspotView, setHotspotView } = useIssues();

  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [highSeverityOnly, setHighSeverityOnly] = useState(false);

  const RESOLVED_STATUSES = ['Resolved', 'Citizen Verified', 'Closed'];

  const filteredIssues = issues.filter(issue => {
    if (categoryFilter !== 'All' && issue.category !== categoryFilter) return false;
    
    if (statusFilter === 'Open') {
      if (RESOLVED_STATUSES.includes(issue.status)) return false;
    } else if (statusFilter === 'Resolved') {
      if (!RESOLVED_STATUSES.includes(issue.status)) return false;
    } else if (statusFilter !== 'All') {
      if (issue.status !== statusFilter) return false;
    }

    if (highSeverityOnly && (issue.severity !== 'Critical' && issue.severity !== 'High')) return false;
    return true;
  });

  return (
    <div className="space-y-4">
      
      {/* Map Control Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-md">
        
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-400">
            <Filter className="w-4 h-4 text-sky-400" />
            <span>Category:</span>
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-500"
          >
            <option value="All">All Categories</option>
            {Array.from(new Set(issues.map(i => i.category))).map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-sky-500"
          >
            <option value="Open">Active Issues Only</option>
            <option value="All">All Issues (Including Resolved)</option>
            <option value="Resolved">Resolved Issues Only</option>
            <option value="In Progress">In Progress</option>
            <option value="Quality Testing">Quality Testing</option>
          </select>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setHighSeverityOnly(!highSeverityOnly)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              highSeverityOnly
                ? 'bg-rose-500/20 text-rose-400 border-rose-500/40'
                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
            }`}
          >
            🔥 High Severity Only
          </button>

          <button
            onClick={() => setHotspotView(!hotspotView)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition ${
              hotspotView
                ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
                : 'bg-slate-950 text-amber-400 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Flame className="w-4 h-4" />
            <span>Hotspot View</span>
          </button>
        </div>

      </div>

      {/* Map Container */}
      <div className="w-full h-[600px] rounded-3xl overflow-hidden border border-slate-800 relative shadow-2xl">
        <MapContainer
          center={[18.5204, 73.8567]}
          zoom={13}
          scrollWheelZoom={true}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Render Markers */}
          {filteredIssues.map((issue) => (
            <React.Fragment key={issue.id}>
              
              {/* Optional Hotspot density circle halo */}
              {hotspotView && (
                <Circle
                  center={[issue.latitude, issue.longitude]}
                  radius={400}
                  pathOptions={{
                    color: issue.severity === 'Critical' ? '#F43F5E' : '#F59E0B',
                    fillColor: issue.severity === 'Critical' ? '#F43F5E' : '#F59E0B',
                    fillOpacity: 0.25,
                    stroke: false
                  }}
                />
              )}

              <Marker
                position={[issue.latitude, issue.longitude]}
                icon={createCustomMarkerIcon(issue.category, issue.severity, issue.confirmationsCount, issue.duplicateReports?.length || issue.confirmationsCount)}
              >
                <Popup>
                  <div className="p-4 w-72 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono font-bold text-sky-400 text-xs">#{issue.id}</span>
                      <SmartPriorityBadge issue={issue} />
                    </div>

                    <h4 className="text-sm font-bold text-white leading-snug">{issue.title}</h4>
                    
                    <img src={issue.primaryImage} alt="" className="w-full h-28 object-cover rounded-xl border border-slate-700" />

                    <div className="text-xs text-slate-300 space-y-1">
                      <p className="flex items-center"><MapPin className="w-3.5 h-3.5 text-sky-400 mr-1" /> {issue.address}</p>
                      <p className="flex items-center text-rose-400 font-semibold"><Copy className="w-3.5 h-3.5 mr-1 text-rose-500" /> {issue.duplicateReports?.length || issue.confirmationsCount} Duplicates Prevented</p>
                    </div>

                    <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">Dept: {issue.department}</span>
                      <button
                        onClick={() => setSelectedIssue(issue)}
                        className="px-3 py-1 rounded-lg bg-sky-500 hover:bg-sky-400 text-white font-bold text-xs flex items-center space-x-1"
                      >
                        <span>Details</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          ))}
        </MapContainer>

        {/* Floating Legend Overlay */}
        <div className="absolute bottom-6 left-6 z-[1000] p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs space-y-2 backdrop-blur-md shadow-xl hidden sm:block">
          <span className="font-bold text-slate-300 block border-b border-slate-800 pb-1">Marker Legend</span>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-rose-500"></span>
              <span className="text-slate-300">Critical Severity</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-amber-500"></span>
              <span className="text-slate-300">High Severity</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-sky-400"></span>
              <span className="text-slate-300">Medium/Low</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 flex items-center justify-center text-[8px] font-bold text-white">🔴</span>
              <span className="text-rose-400 font-semibold">Red Duplicate Badge</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
