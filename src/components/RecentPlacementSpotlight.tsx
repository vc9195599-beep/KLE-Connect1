/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Award, Building, CheckCircle2, Briefcase, Sparkles } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';

interface PlacedStudent {
  id: string;
  name: string;
  company: string;
  role: string;
  package: string;
  photoUrl: string;
  branch: string;
}

const RECENTLY_PLACED: PlacedStudent[] = [
  {
    id: 'p-1',
    name: 'Rahul Patil',
    company: 'Tata Consultancy Services (TCS Digital)',
    role: 'Systems Engineer / Digital Innovator',
    package: '7.5 LPA',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    branch: 'B.E. CSE (2026 Batch)'
  },
  {
    id: 'p-2',
    name: 'Priya Sharma',
    company: 'Infosys (Power Programmer)',
    role: 'Specialist Programmer',
    package: '9.5 LPA',
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    branch: 'B.E. ISE (2026 Batch)'
  },
  {
    id: 'p-3',
    name: 'Aditya Hegde',
    company: 'Wipro Turbo',
    role: 'Project Engineer',
    package: '6.5 LPA',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    branch: 'B.E. ECE (2026 Batch)'
  }
];

export const RecentPlacementSpotlight: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    // Check localStorage for 24 hour rule
    const lastDismissed = localStorage.getItem('kle_placement_spotlight_dismissed');
    const now = Date.now();
    const TWENTY_FOUR_HOURS = 24 * 60 * 60 * 1000;

    if (lastDismissed && now - parseInt(lastDismissed, 10) < TWENTY_FOUR_HOURS) {
      return; // Already shown in last 24h
    }

    // Wait 2 minutes (120000ms) before showing popup
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 120000);

    return () => clearTimeout(timer);
  }, []);

  // Cycle students if multiple exist
  useEffect(() => {
    if (!isOpen) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % RECENTLY_PLACED.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem('kle_placement_spotlight_dismissed', Date.now().toString());
  };

  if (!isOpen) return null;

  const currentStudent = RECENTLY_PLACED[currentIndex];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-[60px] animate-fadeIn">
      <div className="relative w-full max-w-md bg-gradient-to-br from-[#102A56] via-[#1b477c] to-[#0f1f38] text-white rounded-3xl shadow-2xl border border-white/25 p-6 sm:p-8 overflow-hidden">
        {/* Decorative glow */}
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#F97316]/30 rounded-full blur-3xl pointer-events-none" />

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 text-white p-2 rounded-full transition-colors z-10"
          aria-label="Close spotlight"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-6 relative z-10">
          <div className="inline-flex items-center space-x-2 bg-[#F97316] text-white text-xs font-black uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Campus Spotlight</span>
          </div>

          <div>
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
              🎉 Congratulations! Recent Campus Placement
            </h3>
            <p className="text-xs text-blue-200 mt-1">
              Celebrating excellence at KLE Society Central Placements
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/15 flex flex-col items-center space-y-4">
            <div className="relative">
              <img
                src={currentStudent.photoUrl}
                alt={currentStudent.name}
                className="w-24 h-24 rounded-full object-cover border-4 border-[#F97316] shadow-xl"
              />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white p-1.5 rounded-full shadow">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>

            <div className="space-y-1 text-center">
              <h4 className="text-lg font-black text-white">{currentStudent.name}</h4>
              <p className="text-xs text-blue-200 font-medium">{currentStudent.branch}</p>
              <div className="pt-2">
                <span className="inline-block bg-[#F97316] text-white text-xs font-extrabold px-3 py-1 rounded-xl shadow">
                  {currentStudent.package}
                </span>
              </div>
            </div>

            <div className="w-full bg-black/20 p-3 rounded-xl text-center space-y-0.5">
              <div className="text-xs font-bold text-orange-300 flex items-center justify-center space-x-1">
                <Building className="w-3.5 h-3.5 mr-1" />
                <span>{currentStudent.company}</span>
              </div>
              <div className="text-xs text-slate-200">{currentStudent.role}</div>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex space-x-1.5">
              {RECENTLY_PLACED.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx === currentIndex ? 'bg-[#F97316] w-6' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>

            <Button
              onClick={handleClose}
              variant="accent"
              size="sm"
              className="rounded-2xl shadow-lg"
            >
              Awesome! Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
