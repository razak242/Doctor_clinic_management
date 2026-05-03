// src/components/UI/Card.jsx
// Reusable card container with optional title/subtitle and action slot

import React from 'react';

const Card = ({ title, subtitle, action, children, className = '', padding = true }) => {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-slate-100 ${className}`}>
      {(title || action) && (
        <div className={`flex items-center justify-between ${padding ? 'px-5 pt-5' : 'px-5 pt-4'}`}>
          <div>
            {title && <h3 className="text-sm font-semibold text-slate-800">{title}</h3>}
            {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={padding ? 'p-5' : ''}>{children}</div>
    </div>
  );
};

export default Card;
