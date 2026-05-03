// src/components/UI/Input.jsx
// Reusable form input with label, error, and icon support

import React, { forwardRef } from 'react';

const Input = forwardRef(({
  label,
  error,
  hint,
  icon,
  className = '',
  required = false,
  ...props
}, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1.5">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full rounded-none border-2 text-base transition-all duration-150
            px-4 py-3.5
            ${icon ? 'pl-12' : ''}
            ${error
              ? 'border-red-400 bg-red-50 focus:ring-red-500 focus:border-red-500'
              : 'border-slate-200 bg-white focus:ring-blue-500 focus:border-blue-500 hover:border-blue-400'
            }
            focus:outline-none focus:ring-4 focus:ring-blue-500/10
            disabled:bg-slate-50 disabled:text-slate-400 disabled:cursor-not-allowed
            placeholder:text-slate-400/60
            ${className}
          `}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
      {hint && !error && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
