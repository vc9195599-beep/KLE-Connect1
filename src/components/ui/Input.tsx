/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', id, ...props }) => {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="space-y-1.5 w-full">
      {label && (
        <label htmlFor={inputId} className="block text-xs font-bold text-slate-700">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`w-full py-3 px-4 bg-slate-50 border rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#102A56] transition-all ${
          error ? 'border-red-500 bg-red-50/30' : 'border-slate-200'
        } ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}
    </div>
  );
};
