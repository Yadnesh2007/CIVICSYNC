import React from 'react';
import { calculateSmartPriority } from '../../services/aiEngine';

export default function SmartPriorityBadge({ issue }) {
  const priority = calculateSmartPriority(issue);

  return (
    <span className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full border font-bold text-xs ${priority.colorClass}`}>
      <span>{priority.badgeIcon}</span>
      <span>{priority.level} Priority ({priority.score})</span>
    </span>
  );
}
