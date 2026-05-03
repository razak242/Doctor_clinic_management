// src/components/UI/LoadingSpinner.jsx
// Centered loading spinner with optional label

import React from 'react';

const LoadingSpinner = ({ label = 'Loading...', fullPage = false }) => {
  if (fullPage) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        <p className="text-sm text-slate-500">{label}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      <p className="text-sm text-slate-500">{label}</p>
    </div>
  );
};

export default LoadingSpinner;
