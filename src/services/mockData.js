// Initial Realistic Demo Dataset for CivicSync AI

// Authentic Real Life Public Web Images
const IMG_POTHOLE = "/images/real_pothole_road.png";
const IMG_STREETLIGHT = "/images/real_broken_streetlight.png";
const IMG_DRAIN = "/images/real_overflowing_drain.png";
const IMG_WATER_LEAK = "/images/real_water_leakage.png";
const IMG_GARBAGE = "/images/real_garbage_dump.png";
const IMG_ROAD_REPAIR = "/images/real_road_repair_proof.png";

export const INITIAL_ISSUES = [
  {
    id: "PTH-1024",
    title: "Hazardous Deep Pothole on College Road",
    category: "Pothole",
    description: "Extremely deep pothole measuring approx 4ft across right near ABC College main gate. Causing serious traffic slowdowns and bike hazards.",
    latitude: 18.5204,
    longitude: 73.8567,
    address: "College Road, near ABC Engineering College, Sector 4",
    severity: "High", // Low, Medium, High, Critical
    status: "Quality Testing", // Reported, Verified, Assigned, In Progress, Repair Completed, Quality Testing, Citizen Verified, Closed
    department: "Roads & Infrastructure",
    dateReported: "2026-08-16T09:30:00Z",
    lastUpdated: "2026-08-20T10:15:00Z",
    confirmationsCount: 12,
    duplicatesAvoidedCount: 8,
    primaryImage: IMG_POTHOLE,
    resolutionProofImage: IMG_ROAD_REPAIR,
    reportedBy: "Siddharth Verma",
    adoptedByContractor: "L&T Infrastructure & Civic Works",
    qualityTesting: {
      status: "Testing In Progress",
      inspector: "Er. V. K. Deshmukh (Municipal Quality Auditor)",
      testType: "Asphalt Density & Heavy Vehicle Load Compaction Test (IS 2720)",
      compactionScore: "97.8% Compaction",
      curingPeriodDays: 2,
      testedAt: "2026-08-20T09:30:00Z",
      notes: "Physical bitumen laydown completed. Road surface undergoing 48-hr curing & roller compaction testing before final citizen signoff."
    },
    duplicateReports: [
      {
        id: "DUP-8841",
        submittedBy: "Aarav Sharma",
        dateSubmitted: "2026-08-16T11:45:00Z",
        description: "Huge deep pothole near college main gate, almost broke my car wheel.",
        image: IMG_POTHOLE,
        matchScore: 94,
        distanceMeters: 18,
        status: "Merged & Verified"
      },
      {
        id: "DUP-8842",
        submittedBy: "Priya Nair",
        dateSubmitted: "2026-08-17T08:20:00Z",
        description: "Deep pothole causing two scooters to skid right outside ABC College.",
        image: IMG_POTHOLE,
        matchScore: 91,
        distanceMeters: 28,
        status: "Merged & Verified"
      },
      {
        id: "DUP-8843",
        submittedBy: "Rohan Kulkarni",
        dateSubmitted: "2026-08-18T14:10:00Z",
        description: "Pothole depth expanding daily on College Road Sector 4.",
        image: null,
        matchScore: 87,
        distanceMeters: 12,
        status: "Merged & Verified"
      }
    ],
    confirmations: [
      {
        id: "conf-1",
        userName: "Aarav Sharma",
        userRole: "Resident & Commuter",
        timestamp: "2026-08-16T11:45:00Z",
        comment: "Almost damaged my car wheel this morning. Very dangerous during rain!",
        evidenceImage: IMG_POTHOLE,
        latitude: 18.5205,
        longitude: 73.8568
      },
      {
        id: "conf-2",
        userName: "Priya Nair",
        userRole: "College Student",
        timestamp: "2026-08-17T08:20:00Z",
        comment: "Confirmed! Saw two scooters skid here yesterday. Needs immediate patch work.",
        evidenceImage: IMG_POTHOLE,
        latitude: 18.5203,
        longitude: 73.8566
      }
    ],
    timeline: [
      { status: "Reported", timestamp: "2026-08-16T09:30:00Z", actor: "Citizen A (Siddharth V.)", note: "Original issue registered" },
      { status: "AI Verified", timestamp: "2026-08-16T09:31:00Z", actor: "CivicSync AI Engine", note: "Duplicate confidence checked. Categorized as Pothole with 96% accuracy." },
      { status: "Assigned", timestamp: "2026-08-17T10:00:00Z", actor: "Municipal System", note: "Routed to Roads & Infrastructure Dept" },
      { status: "In Progress", timestamp: "2026-08-19T11:00:00Z", actor: "L&T Infrastructure (Private Partner)", note: "Adopted by private contractor under Municipal Tender Incentive Scheme" },
      { status: "Repair Completed", timestamp: "2026-08-20T08:00:00Z", actor: "L&T Patchwork Crew #3", note: "Hot asphalt mix poured & compacted. Physical repair finished." },
      { status: "Quality Testing", timestamp: "2026-08-20T09:30:00Z", actor: "Municipal Quality Auditor", note: "Road Compaction & Load Endurance Testing in Progress (IS 2720 standard)" }
    ],
    aiScoreBreakdown: {
      location: 98,
      image: 92,
      text: 88,
      category: 100,
      time: 95,
      overall: 93.4
    },
    safetyRiskScore: 85,
    citizenImpactScore: 90
  },
  {
    id: "STL-2041",
    title: "Unlit Defective Streetlight Array at Bus Terminal",
    category: "Broken Streetlight",
    description: "Four consecutive streetlights are completely non-functional creating a pitch-black zone near the main bus stop.",
    latitude: 18.5280,
    longitude: 73.8630,
    address: "Central Bus Depot Terminal, Platform 3 Exit",
    severity: "Medium",
    status: "Verified",
    department: "Electrical & Lighting",
    dateReported: "2026-08-18T19:45:00Z",
    lastUpdated: "2026-08-19T08:00:00Z",
    confirmationsCount: 5,
    duplicatesAvoidedCount: 3,
    primaryImage: IMG_STREETLIGHT,
    resolutionProofImage: null,
    reportedBy: "Neha Gupta",
    adoptedByContractor: null,
    qualityTesting: null,
    duplicateReports: [
      {
        id: "DUP-7711",
        submittedBy: "Vikram Patil",
        dateSubmitted: "2026-08-18T22:15:00Z",
        description: "Dark street lights near bus stop platform 3 exit.",
        image: IMG_STREETLIGHT,
        matchScore: 92,
        distanceMeters: 14,
        status: "Merged & Verified"
      }
    ],
    confirmations: [],
    timeline: [
      { status: "Reported", timestamp: "2026-08-18T19:45:00Z", actor: "Neha Gupta", note: "Reported non-functional light fixture" },
      { status: "Verified", timestamp: "2026-08-19T08:00:00Z", actor: "AI Verification", note: "Consolidated with 5 citizen confirmations" }
    ],
    aiScoreBreakdown: {
      location: 95,
      image: 85,
      text: 82,
      category: 100,
      time: 90,
      overall: 90.4
    },
    safetyRiskScore: 70,
    citizenImpactScore: 65
  },
  {
    id: "GBG-3092",
    title: "Overflowing Unattended Garbage Dump at Metro Market",
    category: "Garbage Dump",
    description: "Massive pile of uncollected commercial garbage spilling onto the sidewalk and blocking pedestrian walk path.",
    latitude: 18.5140,
    longitude: 73.8470,
    address: "Metro Market Complex, Outer Ring Road",
    severity: "Critical",
    status: "Reported",
    department: "Solid Waste & Sanitation",
    dateReported: "2026-08-19T14:10:00Z",
    lastUpdated: "2026-08-20T09:00:00Z",
    confirmationsCount: 18,
    duplicatesAvoidedCount: 14,
    primaryImage: IMG_GARBAGE,
    resolutionProofImage: null,
    reportedBy: "Aniket Joshi",
    adoptedByContractor: null,
    qualityTesting: null,
    duplicateReports: [
      {
        id: "DUP-6621",
        submittedBy: "Meenal K.",
        dateSubmitted: "2026-08-19T15:30:00Z",
        description: "Unattended trash heap at Metro Market entrance.",
        image: IMG_GARBAGE,
        matchScore: 96,
        distanceMeters: 8,
        status: "Merged & Verified"
      }
    ],
    confirmations: [],
    timeline: [
      { status: "Reported", timestamp: "2026-08-19T14:10:00Z", actor: "Aniket Joshi", note: "High urgency sanitation ticket" }
    ],
    aiScoreBreakdown: {
      location: 99,
      image: 96,
      text: 90,
      category: 100,
      time: 98,
      overall: 96.8
    },
    safetyRiskScore: 92,
    citizenImpactScore: 98
  },
  {
    id: "DRN-4011",
    title: "Blocked Storm Water Drain causing Waterlogging",
    category: "Overflowing Drain",
    description: "Plastic debris and mud clogging main inlet drain outside City Hospital Emergency Entrance.",
    latitude: 18.5310,
    longitude: 73.8510,
    address: "Emergency Gate 2, City General Hospital",
    severity: "High",
    status: "Resolved",
    department: "Drainage & Sewerage",
    dateReported: "2026-08-15T08:00:00Z",
    lastUpdated: "2026-08-20T11:00:00Z",
    confirmationsCount: 8,
    duplicatesAvoidedCount: 6,
    primaryImage: IMG_DRAIN,
    resolutionProofImage: IMG_DRAIN,
    reportedBy: "Dr. Meera Sen",
    adoptedByContractor: "CleanCity Environmental Services",
    qualityTesting: {
      status: "Testing Passed",
      inspector: "Er. S. R. Patil (Drainage Inspector)",
      testType: "Water Drainage Flow Rate & Debris Pressure Test",
      compactionScore: "100% Flow Efficiency",
      curingPeriodDays: 0,
      testedAt: "2026-08-20T10:30:00Z",
      notes: "Drain desilting & suction pump flushing verified. Full water clearance achieved."
    },
    duplicateReports: [],
    confirmations: [],
    timeline: [
      { status: "Reported", timestamp: "2026-08-15T08:00:00Z", actor: "Dr. Meera Sen", note: "Drain overflow near ER" },
      { status: "Assigned", timestamp: "2026-08-15T09:30:00Z", actor: "System Router", note: "Assigned to Drainage Dept" },
      { status: "In Progress", timestamp: "2026-08-16T10:00:00Z", actor: "CleanCity Environmental (Private)", note: "Drain clearing crew dispatched" },
      { status: "Repair Completed", timestamp: "2026-08-20T09:00:00Z", actor: "CleanCity Environmental", note: "Suction clearing completed" },
      { status: "Quality Testing", timestamp: "2026-08-20T10:30:00Z", actor: "Municipal Inspector", note: "Hydro-flow & blockage test PASSED" },
      { status: "Resolved", timestamp: "2026-08-20T11:00:00Z", actor: "Drainage Dept Admin", note: "Quality test verified. Issue marked ready for citizen audit." }
    ],
    resolutionVerification: {
      totalVotes: 3,
      yesFixed: 2,
      notFixed: 1,
      citizenNotes: [
        { user: "Rajesh T.", status: "Yes, fixed", comment: "Water drained completely. Good job!" }
      ]
    },
    aiScoreBreakdown: {
      location: 94,
      image: 88,
      text: 85,
      category: 100,
      time: 92,
      overall: 91.8
    },
    safetyRiskScore: 88,
    citizenImpactScore: 85
  },
  {
    id: "RD-5012",
    title: "Cracked Asphalt & Gravel Erosion",
    category: "Damaged Road",
    description: "Extremely bumpy 50-meter stretch with loose gravel after recent sewer line laying.",
    latitude: 18.5240,
    longitude: 73.8710,
    address: "High Street Commercial Avenue",
    severity: "Medium",
    status: "Assigned",
    department: "Roads & Infrastructure",
    dateReported: "2026-08-17T16:20:00Z",
    lastUpdated: "2026-08-18T10:00:00Z",
    confirmationsCount: 6,
    duplicatesAvoidedCount: 4,
    primaryImage: IMG_POTHOLE,
    resolutionProofImage: null,
    reportedBy: "Karan Mehta",
    adoptedByContractor: null,
    qualityTesting: null,
    duplicateReports: [],
    confirmations: [],
    timeline: [
      { status: "Reported", timestamp: "2026-08-17T16:20:00Z", actor: "Karan Mehta", note: "Road surface erosion" }
    ],
    aiScoreBreakdown: {
      location: 91,
      image: 82,
      text: 80,
      category: 100,
      time: 89,
      overall: 88.4
    },
    safetyRiskScore: 60,
    citizenImpactScore: 68
  },
  {
    id: "WTR-6022",
    title: "High-Pressure Water Main Burst Leakage",
    category: "Water Leakage",
    description: "Clean drinking water bursting out from underground pipeline joint flooding the road.",
    latitude: 18.5080,
    longitude: 73.8350,
    address: "Green Park Avenue, near Water Tank",
    severity: "Critical",
    status: "In Progress",
    department: "Water Supply & Distribution",
    dateReported: "2026-08-20T06:00:00Z",
    lastUpdated: "2026-08-20T09:30:00Z",
    confirmationsCount: 15,
    duplicatesAvoidedCount: 11,
    primaryImage: IMG_WATER_LEAK,
    resolutionProofImage: null,
    reportedBy: "Sunita Rao",
    adoptedByContractor: "Apex Plumbing & Pipeworks Ltd",
    qualityTesting: null,
    duplicateReports: [
      {
        id: "DUP-5501",
        submittedBy: "Rajeev N.",
        dateSubmitted: "2026-08-20T07:15:00Z",
        description: "Water pipe bursting near Green Park water tank.",
        image: IMG_WATER_LEAK,
        matchScore: 98,
        distanceMeters: 5,
        status: "Merged & Verified"
      }
    ],
    confirmations: [],
    timeline: [
      { status: "Reported", timestamp: "2026-08-20T06:00:00Z", actor: "Sunita Rao", note: "Burst pipe" },
      { status: "In Progress", timestamp: "2026-08-20T09:30:00Z", actor: "Apex Pipeworks (Private Partner)", note: "Valve isolated under direct adoption scheme" }
    ],
    aiScoreBreakdown: {
      location: 98,
      image: 95,
      text: 92,
      category: 100,
      time: 99,
      overall: 96.8
    },
    safetyRiskScore: 95,
    citizenImpactScore: 94
  }
];

export const CATEGORIES = [
  "Pothole",
  "Broken Streetlight",
  "Garbage Dump",
  "Overflowing Drain",
  "Damaged Road",
  "Water Leakage",
  "Fallen Tree",
  "Broken Footpath",
  "Traffic Signal Failure",
  "Other Civic Issue"
];

export const DEPARTMENTS = {
  "Pothole": "Roads & Infrastructure",
  "Damaged Road": "Roads & Infrastructure",
  "Broken Footpath": "Roads & Infrastructure",
  "Broken Streetlight": "Electrical & Lighting",
  "Traffic Signal Failure": "Electrical & Lighting",
  "Garbage Dump": "Solid Waste & Sanitation",
  "Overflowing Drain": "Drainage & Sewerage",
  "Water Leakage": "Water Supply & Distribution",
  "Fallen Tree": "Parks & Environment",
  "Other Civic Issue": "General Public Works"
};

export const MUNICIPAL_STATS = {
  totalReportsSubmitted: 1248,
  duplicateTicketsPrevented: 324,
  masterIssuesCreated: 924,
  activeMasterIssues: 42,
  resolvedMasterIssues: 882,
  citizenConfirmationsCount: 3840,
  duplicateReductionPercentage: 74.2,
  avgResolutionDays: 2.8,
  workloadSavedHours: 1620,
  taxpayerMoneySavedEstINR: 4050000
};

// Private Contractor Incentive Tiers & Bidding Multipliers
export const CONTRACTOR_TIERS = [
  {
    tier: "Bronze Tier",
    level: 1,
    issuesRequired: 5,
    tenderMultiplier: "1.2x (+20%)",
    csrTaxRebateINR: 100000,
    perks: "Basic Municipal Vendor Directory Listing & 1.2x Weightage on Small Works"
  },
  {
    tier: "Silver Tier",
    level: 2,
    issuesRequired: 15,
    tenderMultiplier: "1.8x (+80%)",
    csrTaxRebateINR: 500000,
    perks: "Priority Alert for Road Repair Tenders & 1.8x Bidding Evaluation Bonus"
  },
  {
    tier: "Gold Tier",
    level: 3,
    issuesRequired: 30,
    tenderMultiplier: "2.5x (+150%)",
    csrTaxRebateINR: 1200000,
    perks: "Direct Auto-Allocation on Minor Municipal Infrastructure Contracts & 2.5x Bonus"
  },
  {
    tier: "Platinum Tier",
    level: 4,
    issuesRequired: 50,
    tenderMultiplier: "3.5x (+250%)",
    csrTaxRebateINR: 2500000,
    perks: "First-Right-of-Refusal on Major Municipal Smart City Tenders & Maximum CSR Tax Exemption"
  }
];

// Sample Private Contractors Leaderboard Data
export const PRIVATE_CONTRACTORS_LEADERBOARD = [
  {
    id: "cont-1",
    name: "L&T Infrastructure & Civic Works",
    tier: "Platinum Tier",
    level: 4,
    issuesSolvedCount: 42,
    tenderPriorityMultiplier: "3.5x (+250% Chance)",
    csrTaxRebateEarnedINR: 1850000,
    citizenApprovalRating: "98.4%",
    specialty: "Road Maintenance & Asphalt Paving"
  },
  {
    id: "cont-2",
    name: "Apex Plumbing & Pipeworks Ltd",
    tier: "Gold Tier",
    level: 3,
    issuesSolvedCount: 26,
    tenderPriorityMultiplier: "2.5x (+150% Chance)",
    csrTaxRebateEarnedINR: 1100000,
    citizenApprovalRating: "96.8%",
    specialty: "Water Pipeline & Underground Leakage"
  },
  {
    id: "cont-3",
    name: "CleanCity Environmental Services",
    tier: "Silver Tier",
    level: 2,
    issuesSolvedCount: 14,
    tenderPriorityMultiplier: "1.8x (+80% Chance)",
    csrTaxRebateEarnedINR: 480000,
    citizenApprovalRating: "95.2%",
    specialty: "Drainage & Solid Waste Management"
  },
  {
    id: "cont-4",
    name: "Tata Power Civic Lighting",
    tier: "Silver Tier",
    level: 2,
    issuesSolvedCount: 11,
    tenderPriorityMultiplier: "1.8x (+80% Chance)",
    csrTaxRebateEarnedINR: 420000,
    citizenApprovalRating: "97.1%",
    specialty: "Electrical Grid & Streetlight Arrays"
  }
];
