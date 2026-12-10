import React from 'react';
import { IssueProvider, useIssues } from './context/IssueContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/Landing/HeroSection';
import ProblemSolution from './components/Landing/ProblemSolution';
import HowItWorks from './components/Landing/HowItWorks';
import ImpactMetrics from './components/Landing/ImpactMetrics';
import PrivateSectorSection from './components/Landing/PrivateSectorSection';
import CivicMap from './components/Map/CivicMap';
import CitizenDashboard from './components/Dashboard/CitizenDashboard';
import AdminDashboard from './components/Dashboard/AdminDashboard';
import PrivateContractorDashboard from './components/Dashboard/PrivateContractorDashboard';
import ReportWizard from './components/Reporting/ReportWizard';
import DuplicateMatchModal from './components/Reporting/DuplicateMatchModal';
import IssueDetailModal from './components/IssueDetail/IssueDetailModal';
import { Sparkles, MapPin, ArrowRight } from 'lucide-react';

function MainContent() {
  const { activeTab, setActiveTab, activeRole, setIsReportWizardOpen } = useIssues();

  return (
    <main className="min-h-screen">
      {activeTab === 'landing' && (
        <>
          <HeroSection />
          <ProblemSolution />
          <HowItWorks />
          <ImpactMetrics />
          <PrivateSectorSection />

          {/* Interactive Live Map Section */}
          <section className="py-20 bg-[#0B0F19] border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col md:flex-row md:items-end justify-between">
                <div>
                  <span className="text-xs font-bold text-sky-400 tracking-widest uppercase bg-sky-500/10 border border-sky-500/30 px-3 py-1 rounded-full">
                    Live Spatial Telemetry
                  </span>
                  <h2 className="mt-4 text-3xl sm:text-4xl font-outfit font-extrabold text-white">
                    Explore Active Master Civic Issues
                  </h2>
                </div>
                <button
                  onClick={() => setActiveTab('map')}
                  className="mt-4 md:mt-0 text-xs font-bold text-sky-400 hover:text-sky-300 flex items-center space-x-1"
                >
                  <span>Open Full Interactive Map</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <CivicMap />
            </div>
          </section>

          {/* Final CTA Banner */}
          <section className="py-20 bg-gradient-to-r from-sky-950/40 via-indigo-950/40 to-slate-900 border-t border-slate-800 text-center relative overflow-hidden">
            <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-6">
              <h2 className="text-3xl sm:text-5xl font-outfit font-black text-white tracking-tight">
                Help Your City Fix Problems Faster.
              </h2>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
                Join thousands of citizens & private partners converting duplicate complaints into unified, high-priority municipal solutions.
              </p>
              <button
                onClick={() => setIsReportWizardOpen(true)}
                className="px-8 py-4 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-500 text-white font-bold text-sm shadow-xl shadow-sky-500/30 hover:scale-105 transition"
              >
                Report a Civic Issue Now
              </button>
            </div>
          </section>
        </>
      )}

      {activeTab === 'map' && (
        <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div>
            <h1 className="text-3xl font-outfit font-extrabold text-white">Interactive Live Civic Map</h1>
            <p className="text-xs sm:text-sm text-slate-400">View master civic issues, status halos, and high-density hotspot clusters.</p>
          </div>
          <CivicMap />
        </section>
      )}

      {activeTab === 'dashboard' && (
        <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {activeRole === 'citizen' && <CitizenDashboard />}
          {activeRole === 'admin' && <AdminDashboard />}
          {activeRole === 'contractor' && <PrivateContractorDashboard />}
        </section>
      )}

      {/* Global Modals */}
      <ReportWizard />
      <DuplicateMatchModal />
      <IssueDetailModal />
    </main>
  );
}

export default function App() {
  return (
    <IssueProvider>
      <div className="min-h-screen bg-[#0B0F19] text-slate-100 flex flex-col justify-between">
        <Navbar />
        <MainContent />
        <Footer />
      </div>
    </IssueProvider>
  );
}
