/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { KLEEvent } from '../types';
import { Button } from './ui/Button';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';

interface CinematicHeroProps {
  events: KLEEvent[];
  onSelectEvent: (event: KLEEvent) => void;
  onExploreClick: () => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({ events, onSelectEvent, onExploreClick }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const publishedEvents = events.filter(e => e.workflowStatus === 'Published');
  const featured = publishedEvents.slice(0, 3);

  const slides = [
    {
      title: 'DISCOVER CAMPUS EVENTS',
      subtitle: 'Immersive Technical & Cultural Experiences Across KLE Society',
      bgImage: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1600&auto=format&fit=crop&q=80',
      tag: 'FEATURED CULTURAL & TECH FESTS',
      eventIndex: 0
    },
    {
      title: 'EXPLORE TECHNICAL & CULTURAL',
      subtitle: 'Hackathons, Coding Marathons, Dance Troupes & Apex Society Fests',
      bgImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1600&auto=format&fit=crop&q=80',
      tag: 'INNOVATION & HERITAGE',
      eventIndex: 1
    },
    {
      title: 'DISCOVER PLACEMENT OPPORTUNITIES',
      subtitle: 'Top Tier Corporate Recruitment Drives for Eligible 5th & 6th Semester Students',
      bgImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&auto=format&fit=crop&q=80',
      tag: 'CAREER & PLACEMENTS',
      eventIndex: 2
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const slide = slides[currentSlide];
  const activeEvent = featured[slide.eventIndex % featured.length] || featured[0];

  return (
    <div className="relative min-h-[85vh] bg-[#0b1d3a] text-white overflow-hidden flex flex-col justify-between">
      <div className="absolute inset-0 z-0">
        <img
          src={slide.bgImage}
          alt={slide.title}
          className="w-full h-full object-cover transform scale-105 transition-all duration-1000 ease-out filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b1d3a]/95 via-[#102A56]/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d3a] via-transparent to-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 flex items-center justify-between">
        <div className="flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-xs font-semibold text-orange-400">
          <Sparkles className="w-3.5 h-3.5 text-[#F97316]" />
          <span>{slide.tag}</span>
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCurrentSlide(prev => (prev - 1 + slides.length) % slides.length)}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => setCurrentSlide(prev => (prev + 1) % slides.length)}
            className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        <div className="lg:col-span-8 space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-none drop-shadow-2xl bg-gradient-to-r from-white via-blue-100 to-orange-300 bg-clip-text text-transparent">
            {slide.title}
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-2xl font-medium leading-relaxed drop-shadow">
            {slide.subtitle}
          </p>

          <div className="pt-4 flex items-center space-x-4">
            <Button onClick={onExploreClick} variant="accent" size="lg" className="rounded-2xl shadow-xl">
              <span>Explore Campus Events</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>

        {activeEvent && (
          <div className="lg:col-span-4 hidden lg:flex flex-col items-center justify-center relative">
            <div className="relative w-72 h-72 rounded-full border border-white/20 flex items-center justify-center animate-spin-slow">
              <div className="absolute top-0 w-3 h-3 bg-[#F97316] rounded-full shadow-lg" />
              <div className="absolute bottom-10 right-2 w-2 h-2 bg-blue-400 rounded-full" />
              
              <div
                onClick={() => onSelectEvent(activeEvent)}
                className="w-48 h-48 rounded-full overflow-hidden border-4 border-white/40 shadow-2xl cursor-pointer transform hover:scale-105 transition-transform relative group"
              >
                <img src={activeEvent.posterUrl} alt={activeEvent.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 text-center">
                  <span className="text-xs font-bold text-orange-400">{activeEvent.organisingClub}</span>
                  <span className="text-sm font-extrabold text-white line-clamp-1">{activeEvent.title}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-8 flex items-center justify-between border-t border-white/10 pt-4">
        <div className="flex items-center space-x-3">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2 rounded-full transition-all duration-500 ${
                currentSlide === idx ? 'w-12 bg-[#F97316]' : 'w-3 bg-white/30'
              }`}
            />
          ))}
        </div>
        <div className="text-xs text-blue-200 font-semibold hidden sm:block">
          KLE Society Campus Platform • 2026
        </div>
      </div>
    </div>
  );
};
