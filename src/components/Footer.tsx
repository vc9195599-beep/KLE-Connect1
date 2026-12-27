/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#102A56] text-white py-12 mt-16 border-t-4 border-[#F97316]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow">
            <img src="/assets/aistudio/KLE_LOGO_920949ec.png" alt="KLE Society Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="font-extrabold text-base tracking-tight">KLE Connect</h3>
            <p className="text-xs text-blue-200">KLE Campus Events & Placement Information Platform</p>
          </div>
        </div>

        <div className="text-xs text-blue-200/80 max-w-md">
          Restricted multi-college platform for verified KLE students, approved professors, principals, and central administration.
        </div>

        <div className="text-xs text-blue-300">
          &copy; 2026 KLE Society. All rights reserved.
        </div>
      </div>
    </footer>
  );
};
