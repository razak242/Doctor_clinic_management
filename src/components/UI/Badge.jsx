// src/components/UI/Badge.jsx
// Status badge for patient states

import React from 'react';

const badgeVariants = {
  normal: 'bg-emerald-100 text-emerald-700',      // Green
  recovering: 'bg-orange-100 text-orange-700',   // Orange
  critical: 'bg-red-100 text-red-700',           // Red
  completed: 'bg-emerald-100 text-emerald-700',   // Green
  'not completed': 'bg-slate-100 text-slate-600', // Gray
};

const Badge = ({ status, className = '' }) => {
  const key = status?.toLowerCase?.() || '';
  const style = badgeVariants[key] || 'bg-blue-50 text-blue-600 border border-blue-100';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${style} ${className}`}>
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-60"></span>
      {status}
    </span>
  );
};

export default Badge;
