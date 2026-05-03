// src/components/UI/Select.jsx
// Reusable select dropdown matching Input styling

import React, { forwardRef } from 'react';

const Select = forwardRef(({ label, error, hint, required = false, options = [], className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <select
        ref={ref}
        className={`
          w-full rounded-xl border text-sm transition-all duration-150
          px-3 py-2.5 appearance-none bg-white
          ${error
            ? 'border-red-400 bg-red-50 focus:ring-red-500 focus:border-red-500'
            : 'border-slate-300 focus:ring-blue-500 focus:border-blue-500 hover:border-slate-400'
          }
          focus:outline-none focus:ring-2
          disabled:bg-slate-50 disabled:cursor-not-allowed
          ${className}
        `}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
