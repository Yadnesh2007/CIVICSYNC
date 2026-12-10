import React, { createContext, useContext, useState } from 'react';
import { INITIAL_ISSUES, MUNICIPAL_STATS, DEPARTMENTS, PRIVATE_CONTRACTORS_LEADERBOARD } from '../services/mockData';
import { findDuplicateCandidate, autoDetectCategory, calculateSmartPriority } from '../services/aiEngine';
import confetti from 'canvas-confetti';

const IssueContext = createContext(null);

export function IssueProvider({ children }) {
  const [issues, setIssues] = useState(INITIAL_ISSUES);
  const [activeRole, setActiveRole] = useState('citizen'); // 'citizen' | 'admin' | 'contractor'
  const [activeTab, setActiveTab] = useState('landing'); // 'landing' | 'map' | 'dashboard' | 'report' | 'contractors'
  const [selectedIssue, setSelectedIssue] = useState(null);
  const [duplicateModalData, setDuplicateModalData] = useState(null);
  const [isReportWizardOpen, setIsReportWizardOpen] = useState(false);
  const [hotspotView, setHotspotView] = useState(false);
  const [stats, setStats] = useState(MUNICIPAL_STATS);
  const [contractors, setContractors] = useState(PRIVATE_CONTRACTORS_LEADERBOARD);

  // Toast Notifications
  const [notifications, setNotifications] = useState([
    {
      id: 'notif-1',
      title: 'Welcome to CivicSync AI',
      message: 'Explore active master issues, report issues, or adopt issues as a private contractor.',
      type: 'info',
      time: 'Just now',
      read: false
    }
  ]);

  const addNotification = (title, message, type = 'info', issueId = null) => {
    const newNotif = {
      id: `notif-${Date.now()}`,
      title,
      message,
      type,
      time: 'Just now',
      read: false,
      issueId
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotificationRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Submit Draft Report -> Runs AI Engine Check
  const submitDraftReport = (draftReport) => {
    const { category } = autoDetectCategory(draftReport.description, draftReport.image);
    const finalCategory = draftReport.category || category;

    const fullDraft = {
      ...draftReport,
      category: finalCategory,
      hasImage: Boolean(draftReport.image)
    };

    // Run AI Duplicate Detection Engine
    const { topMatch, allCandidates } = findDuplicateCandidate(fullDraft, issues);

    if (topMatch && topMatch.matchScore >= 75) {
      // Show Duplicate Match Modal!
      setDuplicateModalData({
        draft: fullDraft,
        topMatch,
        allCandidates
      });
      return { status: 'duplicate_detected', topMatch };
    } else {
      // Create New Master Issue directly
      const newIssue = createNewMasterIssue(fullDraft);
      return { status: 'created', newIssue };
    }
  };

  // Confirm Existing Issue (Citizen Confirmation Flow)
  const confirmExistingIssue = (masterIssueId, draftReport, userComment = "") => {
    setIssues(prevIssues => {
      return prevIssues.map(issue => {
        if (issue.id === masterIssueId) {
          const newConfirmation = {
            id: `conf-${Date.now()}`,
            userName: activeRole === 'admin' ? 'Municipal Inspector' : (activeRole === 'contractor' ? 'Contractor Surveyor' : 'Citizen Witness'),
            userRole: 'Verified Local Resident',
            timestamp: new Date().toISOString(),
            comment: userComment || draftReport?.description || 'Confirmed active civic issue at location.',
            evidenceImage: draftReport?.image || null,
            latitude: draftReport?.latitude || issue.latitude,
            longitude: draftReport?.longitude || issue.longitude
          };

          const newDuplicateReport = {
            id: `DUP-${Math.floor(1000 + Math.random() * 9000)}`,
            submittedBy: activeRole === 'admin' ? 'Municipal Inspector' : (activeRole === 'contractor' ? 'Contractor Surveyor' : 'Citizen Reporter'),
            dateSubmitted: new Date().toISOString(),
            description: draftReport?.description || 'Reported duplicate civic problem at location.',
            image: draftReport?.image || null,
            matchScore: draftReport?.matchScore || 91,
            distanceMeters: draftReport?.distanceMeters || 22,
            status: 'Merged & Verified'
          };

          const updatedConfirmations = [newConfirmation, ...issue.confirmations];
          const updatedDuplicateReports = [newDuplicateReport, ...(issue.duplicateReports || [])];
          const newConfirmCount = issue.confirmationsCount + 1;
          const newAvoidedCount = issue.duplicatesAvoidedCount + 1;

          return {
            ...issue,
            confirmationsCount: newConfirmCount,
            duplicatesAvoidedCount: newAvoidedCount,
            confirmations: updatedConfirmations,
            duplicateReports: updatedDuplicateReports,
            lastUpdated: new Date().toISOString(),
            severity: newConfirmCount >= 10 ? 'Critical' : newConfirmCount >= 5 ? 'High' : issue.severity,
            timeline: [
              ...issue.timeline,
              {
                status: issue.status,
                timestamp: new Date().toISOString(),
                actor: 'AI Duplicate Interceptor',
                note: `Duplicate complaint #${newDuplicateReport.id} verified & merged directly into Master Issue #${issue.id}`
              }
            ]
          };
        }
        return issue;
      });
    });

    setStats(prev => ({
      ...prev,
      duplicateTicketsPrevented: prev.duplicateTicketsPrevented + 1,
      citizenConfirmationsCount: prev.citizenConfirmationsCount + 1,
      workloadSavedHours: prev.workloadSavedHours + 5
    }));

    addNotification(
      'Duplicate Complaint Prevented! 🎉',
      `Your report was added as supporting evidence to Master Issue #${masterIssueId}. 5+ hours of municipal admin overhead saved!`,
      'success',
      masterIssueId
    );

    confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 } });

    setDuplicateModalData(null);
    setIsReportWizardOpen(false);
  };

  // Create New Master Issue
  const createNewMasterIssue = (draftReport) => {
    const detected = autoDetectCategory(draftReport.description);
    const category = draftReport.category || detected.category;
    const department = DEPARTMENTS[category] || 'General Public Works';
    const newId = `ISS-${Math.floor(1000 + Math.random() * 9000)}`;

    const newIssue = {
      id: newId,
      title: `${category} near ${draftReport.address || 'Reported Location'}`,
      category,
      description: draftReport.description || `Reported ${category} requiring municipal repair.`,
      latitude: parseFloat(draftReport.latitude) || 18.5204,
      longitude: parseFloat(draftReport.longitude) || 73.8567,
      address: draftReport.address || 'Captured GPS Coordinates',
      severity: draftReport.severity || 'Medium',
      status: 'Reported',
      department,
      dateReported: new Date().toISOString(),
      lastUpdated: new Date().toISOString(),
      confirmationsCount: 1,
      duplicatesAvoidedCount: 0,
      primaryImage: draftReport.image || 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=800&q=80',
      resolutionProofImage: null,
      reportedBy: activeRole === 'admin' ? 'Municipal Staff' : 'Active Citizen',
      adoptedByContractor: null,
      confirmations: [],
      timeline: [
        { status: 'Reported', timestamp: new Date().toISOString(), actor: 'Citizen Reporter', note: 'New Master Issue registered' },
        { status: 'AI Verified', timestamp: new Date().toISOString(), actor: 'CivicSync AI Engine', note: `Categorized as ${category}. Auto-routed to ${department}.` }
      ],
      aiScoreBreakdown: {
        location: 100,
        image: 95,
        text: 90,
        category: 100,
        time: 100,
        overall: 97.0
      },
      safetyRiskScore: 70,
      citizenImpactScore: 65
    };

    setIssues(prev => [newIssue, ...prev]);

    setStats(prev => ({
      ...prev,
      totalReportsSubmitted: prev.totalReportsSubmitted + 1,
      masterIssuesCreated: prev.masterIssuesCreated + 1,
      activeMasterIssues: prev.activeMasterIssues + 1
    }));

    addNotification(
      'Master Issue Created',
      `New Civic Issue #${newId} created and routed to ${department}.`,
      'info',
      newId
    );

    setIsReportWizardOpen(false);
    return newIssue;
  };

  // Adopt Issue by Private Sector Contractor
  const adoptIssueByContractor = (issueId, contractorName = "L&T Infrastructure & Civic Works") => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        return {
          ...issue,
          status: 'In Progress',
          adoptedByContractor: contractorName,
          lastUpdated: new Date().toISOString(),
          timeline: [
            ...issue.timeline,
            {
              status: 'In Progress',
              timestamp: new Date().toISOString(),
              actor: `${contractorName} (Private Contractor)`,
              note: `Adopted for repair under Municipal Tender Incentive Scheme (+50 Bidding Tier Pts)`
            }
          ]
        };
      }
      return issue;
    }));

    // Update contractor statistics
    setContractors(prev => prev.map(c => {
      if (c.name === contractorName || c.id === 'cont-1') {
        const newCount = c.issuesSolvedCount + 1;
        return {
          ...c,
          issuesSolvedCount: newCount,
          csrTaxRebateEarnedINR: c.csrTaxRebateEarnedINR + 50000
        };
      }
      return c;
    }));

    addNotification(
      'Issue Adopted by Private Contractor! 🏗️',
      `Issue #${issueId} adopted by ${contractorName}. Tender priority bonus & tax credits earned!`,
      'success',
      issueId
    );

    confetti({ particleCount: 60, spread: 60, origin: { y: 0.7 } });
  };

  // Submit Physical Repair & Transition to Quality Testing Stage
  const submitQualityTest = (issueId, testType, inspector, notes, proofImage) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const qualityTestingObj = {
          status: 'Testing In Progress',
          inspector: inspector || 'Er. V. K. Deshmukh (Municipal Quality Auditor)',
          testType: testType || 'Asphalt Compaction & Heavy Vehicle Load Test (IS 2720)',
          compactionScore: '98.4% Passed',
          curingPeriodDays: 2,
          testedAt: new Date().toISOString(),
          notes: notes || 'Physical repair completed. Road surface undergoing post-repair load endurance testing.'
        };

        return {
          ...issue,
          status: 'Quality Testing',
          resolutionProofImage: proofImage || issue.resolutionProofImage,
          qualityTesting: qualityTestingObj,
          lastUpdated: new Date().toISOString(),
          timeline: [
            ...issue.timeline,
            {
              status: 'Repair Completed',
              timestamp: new Date().toISOString(),
              actor: issue.adoptedByContractor || 'Municipal Maintenance Crew',
              note: 'Physical asphalt laydown & repair work completed on site.'
            },
            {
              status: 'Quality Testing',
              timestamp: new Date().toISOString(),
              actor: qualityTestingObj.inspector,
              note: `Quality & load testing initiated (${qualityTestingObj.testType}).`
            }
          ]
        };
      }
      return issue;
    }));

    addNotification(
      'Quality & Load Testing Initiated 🧪',
      `Issue #${issueId} physical repair finished. Road endurance testing in progress before final signoff.`,
      'info',
      issueId
    );
  };

  // Update Status & Attach Resolution Proof
  const updateIssueStatus = (issueId, newStatus, adminNote = "", proofImage = null) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        return {
          ...issue,
          status: newStatus,
          lastUpdated: new Date().toISOString(),
          resolutionProofImage: proofImage || issue.resolutionProofImage,
          timeline: [
            ...issue.timeline,
            {
              status: newStatus,
              timestamp: new Date().toISOString(),
              actor: activeRole === 'admin' ? 'Municipal Officer' : (activeRole === 'contractor' ? 'Private Contractor Crew' : 'System'),
              note: adminNote || `Status updated to ${newStatus}`
            }
          ]
        };
      }
      return issue;
    }));

    addNotification(
      `Issue #${issueId} Updated`,
      `Status changed to "${newStatus}".`,
      newStatus === 'Resolved' ? 'success' : 'info',
      issueId
    );
  };

  // Reassign Department
  const reassignDepartment = (issueId, newDept) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        return {
          ...issue,
          department: newDept,
          lastUpdated: new Date().toISOString(),
          timeline: [
            ...issue.timeline,
            {
              status: issue.status,
              timestamp: new Date().toISOString(),
              actor: 'Admin Reassignment',
              note: `Reassigned from ${issue.department} to ${newDept}`
            }
          ]
        };
      }
      return issue;
    }));
  };

  // Citizen Resolution Verification Feedback ("Yes, fixed", "Partially", "Not fixed")
  const verifyCitizenResolution = (issueId, verificationVote, citizenComment = "", postRepairPhoto = null) => {
    setIssues(prev => prev.map(issue => {
      if (issue.id === issueId) {
        const isNotFixed = verificationVote === 'Not fixed';

        const updatedVotes = issue.resolutionVerification || { totalVotes: 0, yesFixed: 0, notFixed: 0, citizenNotes: [] };
        const newYesCount = updatedVotes.yesFixed + (verificationVote === 'Yes, fixed' ? 1 : 0);
        const newNotFixedCount = updatedVotes.notFixed + (isNotFixed ? 1 : 0);

        const shouldReopen = isNotFixed || newNotFixedCount >= 2;
        const nextStatus = shouldReopen ? 'In Progress' : (newYesCount >= 2 ? 'Citizen Verified' : issue.status);

        return {
          ...issue,
          status: nextStatus,
          lastUpdated: new Date().toISOString(),
          resolutionVerification: {
            totalVotes: updatedVotes.totalVotes + 1,
            yesFixed: newYesCount,
            notFixed: newNotFixedCount,
            citizenNotes: [
              { user: 'Active Citizen', status: verificationVote, comment: citizenComment, timestamp: new Date().toISOString() },
              ...updatedVotes.citizenNotes
            ]
          },
          timeline: [
            ...issue.timeline,
            {
              status: nextStatus,
              timestamp: new Date().toISOString(),
              actor: 'Citizen Resolution Audit',
              note: shouldReopen 
                ? `⚠️ Issue RE-OPENED by citizen vote ("${verificationVote}"). Assigned back to repair crew.`
                : `Citizen confirmed resolution status as "${verificationVote}".`
            }
          ]
        };
      }
      return issue;
    }));

    addNotification(
      'Resolution Audit Recorded',
      verificationVote === 'Not fixed' ? `Issue #${issueId} re-opened based on citizen feedback!` : `Thank you for verifying Issue #${issueId}.`,
      verificationVote === 'Not fixed' ? 'warning' : 'success',
      issueId
    );
  };

  return (
    <IssueContext.Provider value={{
      issues,
      stats,
      contractors,
      activeRole,
      setActiveRole,
      activeTab,
      setActiveTab,
      selectedIssue,
      setSelectedIssue,
      duplicateModalData,
      setDuplicateModalData,
      isReportWizardOpen,
      setIsReportWizardOpen,
      hotspotView,
      setHotspotView,
      notifications,
      markNotificationRead,
      submitDraftReport,
      confirmExistingIssue,
      createNewMasterIssue,
      adoptIssueByContractor,
      submitQualityTest,
      updateIssueStatus,
      reassignDepartment,
      verifyCitizenResolution
    }}>
      {children}
    </IssueContext.Provider>
  );
}

export function useIssues() {
  const context = useContext(IssueContext);
  if (!context) {
    throw new Error('useIssues must be used within an IssueProvider');
  }
  return context;
}
