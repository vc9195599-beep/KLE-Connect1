/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Building2, Sparkles, GraduationCap } from 'lucide-react';

interface IntroductionCarouselProps {
  onProceed: () => void;
}

export const IntroductionCarousel: React.FC<IntroductionCarouselProps> = ({ onProceed }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cards = [
    {
      title: 'Why KLE Connect Exists',
      subtitle: 'Unifying Campus Opportunities',
      description: 'Event and placement announcements across KLE colleges were previously fragmented across notice boards, messaging groups, and isolated channels. KLE Connect brings verified technical events, cultural festivals, and placement drives into one secure, unified portal.',
      icon: Sparkles,
      tag: 'Platform Overview'
    },
    {
      title: 'Our Core Purpose',
      subtitle: 'Discover & Participate Across Branches',
      description: 'Empower students across all participating KLE institutions to discover approved technical competitions, cultural fests, workshops, and high-value corporate placement drives with complete schedules, eligibility details, and organiser contacts.',
      icon: Building2,
      tag: 'Multi-College Discovery'
    },
    {
      title: 'Roles & Workflows',
      subtitle: 'Tailored Access for Students, Professors & Principals',
      description: 'Students discover events, register individually or in teams, and track placement eligibility. Approved Professors publish and manage events and placement drives. Principals oversee college approvals and governance.',
      icon: ShieldCheck,
      tag: 'Structured Governance'
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const activeCard = cards[currentIndex];
  const IconComponent = activeCard.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#102A56] via-[#1b477c] to-[#0b1d3a] flex flex-col justify-between text-white p-4 sm:p-8">
      {/* Top Header */}
      <div className="max-w-6xl mx-auto w-full flex items-center justify-between py-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-lg">
            <img src="/assets/aistudio/KLE_LOGO_920949ec.png" alt="KLE Society Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">KLE Connect</h1>
            <p className="text-xs text-blue-200">KLE Society Campus Platform</p>
          </div>
        </div>
        <div className="hidden sm:flex items-center space-x-2 bg-blue-950/60 border border-blue-800/60 px-4 py-1.5 rounded-full text-xs text-blue-200">
          <GraduationCap className="w-4 h-4 text-[#F97316]" />
          <span>Restricted to Verified KLE Members</span>
        </div>
      </div>

      {/* Main Carousel Area */}
      <div className="max-w-4xl mx-auto w-full my-auto px-4">
        <div className="text-center mb-8">
          <span className="inline-block bg-[#F97316]/20 text-[#F97316] border border-[#F97316]/40 text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider mb-3">
            {activeCard.tag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight mb-2">
            {activeCard.title}
          </h2>
          <p className="text-lg sm:text-xl text-blue-200 font-medium">
            {activeCard.subtitle}
          </p>
        </div>

        {/* Card Frame */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 sm:p-10 shadow-2xl relative transition-all duration-300">
          <div className="absolute -top-6 left-10 w-12 h-12 rounded-2xl bg-[#F97316] flex items-center justify-center shadow-lg">
            <IconComponent className="w-6 h-6 text-white" />
          </div>

          <p className="text-base sm:text-lg text-blue-50 leading-relaxed mt-4">
            {activeCard.description}
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/10 gap-4">
            {/* Indicators */}
            <div className="flex items-center space-x-2">
              {cards.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    currentIndex === idx ? 'w-8 bg-[#F97316]' : 'w-2.5 bg-white/30'
                  }`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center space-x-3">
              <button
                onClick={handlePrev}
                aria-label="Previous card"
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next card"
                className="p-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="mt-10 text-center">
          <button
            onClick={onProceed}
            className="inline-flex items-center space-x-3 bg-[#F97316] hover:bg-[#ea630c] text-white font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-orange-500/25 transition-all transform hover:-translate-y-0.5 text-lg"
          >
            <span>Continue to KLE Sign In</span>
            <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-xs text-blue-300 mt-3">
            Secure authentication for authorized KLE students, faculty, and administrators.
          </p>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto w-full text-center text-xs text-blue-300/70 py-4">
        KLE Campus Events & Placement Platform &copy; 2026 KLE Society. All rights reserved.
      </div>
    </div>
  );
};
