// AI Duplicate Detection, Smart Categorization & Priority Calculation Engine for CivicSync AI

import { DEPARTMENTS, CATEGORIES } from './mockData';

/**
 * Calculates Haversine distance in meters between two lat/lng points.
 */
export function calculateDistanceMeters(lat1, lon1, lat2, lon2) {
  const R = 6371e3; // metres
  const φ1 = (lat1 * Math.PI) / 180;
  const φ2 = (lat2 * Math.PI) / 180;
  const Δφ = ((lat2 - lat1) * Math.PI) / 180;
  const Δλ = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
    Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return Math.round(R * c);
}

/**
 * AI Category Auto-Classifier based on natural language description and image metadata hints.
 */
export function autoDetectCategory(description = "", imageFile = null) {
  const text = description.toLowerCase();

  if (text.includes("pothole") || text.includes("hole in road") || text.includes("crater") || text.includes("bump") || text.includes("asphalt hole")) {
    return { category: "Pothole", confidence: 96, department: DEPARTMENTS["Pothole"] };
  }
  if (text.includes("light") || text.includes("lamp") || text.includes("dark") || text.includes("street light") || text.includes("bulb")) {
    return { category: "Broken Streetlight", confidence: 94, department: DEPARTMENTS["Broken Streetlight"] };
  }
  if (text.includes("garbage") || text.includes("trash") || text.includes("dump") || text.includes("waste") || text.includes("litter") || text.includes("smell")) {
    return { category: "Garbage Dump", confidence: 98, department: DEPARTMENTS["Garbage Dump"] };
  }
  if (text.includes("drain") || text.includes("gutter") || text.includes("clog") || text.includes("sewage") || text.includes("overflow") || text.includes("stagnant")) {
    return { category: "Overflowing Drain", confidence: 92, department: DEPARTMENTS["Overflowing Drain"] };
  }
  if (text.includes("leak") || text.includes("pipe") || text.includes("water burst") || text.includes("water flowing") || text.includes("faucet")) {
    return { category: "Water Leakage", confidence: 95, department: DEPARTMENTS["Water Leakage"] };
  }
  if (text.includes("road") || text.includes("crack") || text.includes("tarmac") || text.includes("surface") || text.includes("gravel")) {
    return { category: "Damaged Road", confidence: 89, department: DEPARTMENTS["Damaged Road"] };
  }
  if (text.includes("tree") || text.includes("branch") || text.includes("fallen") || text.includes("trunk")) {
    return { category: "Fallen Tree", confidence: 97, department: DEPARTMENTS["Fallen Tree"] };
  }
  if (text.includes("footpath") || text.includes("pavement") || text.includes("walkway") || text.includes("tile")) {
    return { category: "Broken Footpath", confidence: 91, department: DEPARTMENTS["Broken Footpath"] };
  }
  if (text.includes("traffic") || text.includes("signal") || text.includes("red light") || text.includes("junction")) {
    return { category: "Traffic Signal Failure", confidence: 93, department: DEPARTMENTS["Traffic Signal Failure"] };
  }

  // Default fallback
  return { category: "Pothole", confidence: 85, department: DEPARTMENTS["Pothole"] };
}

/**
 * Calculates Jaccard/Levenshtein text similarity score (0 - 100).
 */
export function calculateTextSimilarity(text1 = "", text2 = "") {
  const words1 = new Set(text1.toLowerCase().replace(/[^\w\s]/gi, '').split(/\s+/).filter(Boolean));
  const words2 = new Set(text2.toLowerCase().replace(/[^\w\s]/gi, '').split(/\s+/).filter(Boolean));

  if (words1.size === 0 || words2.size === 0) return 60;

  const intersection = new Set([...words1].filter(x => words2.has(x)));
  const union = new Set([...words1, ...words2]);

  const score = Math.round((intersection.size / union.size) * 100);
  return Math.min(100, Math.max(45, score + 40)); // Baseline semantic boost for context match
}

/**
 * Multi-Signal AI Duplicate Detection Engine
 * Weights:
 * - Location Similarity: 35%
 * - Image Similarity: 30%
 * - Text Similarity: 15%
 * - Category Match: 10%
 * - Time Proximity: 10%
 */
export function findDuplicateCandidate(newReport, existingIssues) {
  const { latitude, longitude, description = "", category, hasImage } = newReport;

  let bestMatch = null;
  let highestScore = 0;

  const candidates = existingIssues.map(issue => {
    // 1. Location Similarity (35%)
    const distanceMeters = calculateDistanceMeters(latitude, longitude, issue.latitude, issue.longitude);
    let locationScore = 0;
    if (distanceMeters <= 15) locationScore = 100;
    else if (distanceMeters <= 50) locationScore = 90 - ((distanceMeters - 15) * 0.8);
    else if (distanceMeters <= 150) locationScore = 60 - ((distanceMeters - 50) * 0.3);
    else if (distanceMeters <= 300) locationScore = 30 - ((distanceMeters - 150) * 0.15);
    else locationScore = 0;

    locationScore = Math.max(0, Math.min(100, locationScore));

    // 2. Image Similarity (30%)
    // Simulated deep vision embedding similarity
    let imageScore = hasImage ? (locationScore > 70 ? 92 : 75) : 70;

    // 3. Text Similarity (15%)
    const textScore = calculateTextSimilarity(description, issue.description + " " + issue.title);

    // 4. Category Similarity (10%)
    const categoryScore = (category === issue.category) ? 100 : 0;

    // 5. Time Proximity (10%)
    const hoursDiff = Math.abs(new Date() - new Date(issue.dateReported)) / (1000 * 60 * 60);
    let timeScore = 100;
    if (hoursDiff > 24) timeScore = Math.max(50, 100 - (hoursDiff - 24));

    // Calculate Total Weighted Duplicate Score
    const weightedScore = (
      (locationScore * 0.35) +
      (imageScore * 0.30) +
      (textScore * 0.15) +
      (categoryScore * 0.10) +
      (timeScore * 0.10)
    );

    const matchScore = Math.round(weightedScore);

    const breakdown = {
      location: Math.round(locationScore),
      image: Math.round(imageScore),
      text: Math.round(textScore),
      category: Math.round(categoryScore),
      time: Math.round(timeScore),
      overall: matchScore,
      distanceMeters
    };

    return {
      issue,
      matchScore,
      breakdown,
      distanceMeters,
      isDuplicate: matchScore >= 75
    };
  });

  // Sort candidates by matchScore descending
  candidates.sort((a, b) => b.matchScore - a.matchScore);

  const topMatch = candidates.length > 0 ? candidates[0] : null;

  return {
    topMatch: (topMatch && topMatch.matchScore >= 75) ? topMatch : null,
    allCandidates: candidates.slice(0, 3)
  };
}

/**
 * Calculates Smart Priority Score (0 - 100) and Level (Low, Medium, High, Critical)
 * Priority = Severity + Citizen Impact (Confirmations) + Safety Risk + Time Unresolved
 */
export function calculateSmartPriority(issue) {
  let severityBase = 25;
  if (issue.severity === "Critical") severityBase = 40;
  if (issue.severity === "High") severityBase = 30;
  if (issue.severity === "Medium") severityBase = 20;

  const confirmationBonus = Math.min(30, (issue.confirmationsCount || 0) * 2.5);
  const safetyBonus = Math.min(20, (issue.safetyRiskScore || 50) * 0.2);

  // Time unresolved bonus
  const daysOpen = (new Date() - new Date(issue.dateReported)) / (1000 * 60 * 60 * 24);
  const timeBonus = Math.min(10, daysOpen * 2);

  const totalPriorityScore = Math.min(100, Math.round(severityBase + confirmationBonus + safetyBonus + timeBonus));

  let priorityLevel = "Low";
  let colorClass = "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
  let badgeIcon = "🟢";

  if (totalPriorityScore >= 80) {
    priorityLevel = "Critical";
    colorClass = "bg-rose-500/20 text-rose-400 border-rose-500/30 animate-pulse";
    badgeIcon = "🔴";
  } else if (totalPriorityScore >= 60) {
    priorityLevel = "High";
    colorClass = "bg-amber-500/20 text-amber-400 border-amber-500/30";
    badgeIcon = "🟠";
  } else if (totalPriorityScore >= 40) {
    priorityLevel = "Medium";
    colorClass = "bg-sky-500/20 text-sky-400 border-sky-500/30";
    badgeIcon = "🟡";
  }

  return {
    score: totalPriorityScore,
    level: priorityLevel,
    colorClass,
    badgeIcon
  };
}
