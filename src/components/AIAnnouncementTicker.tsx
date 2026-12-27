/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

export interface AnnouncementItem {
  id: string;
  type: 'EVENT' | 'DEADLINE' | 'WINNER';
  title: string;
  dateTime: string;
  status: 'OPEN' | 'DUE' | '1ST' | '2ND' | '3RD';
  info: string;
}

export const INITIAL_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    type: 'EVENT',
    title: 'KLE National Hackathon 2026',
    dateTime: '15 APR 2026, 10:00 AM',
    status: 'OPEN',
    info: 'Main Auditorium, Hubli'
  },
  {
    id: 'ann-2',
    type: 'EVENT',
    title: 'Rhythm Apex Cultural Fest',
    dateTime: '22 APR 2026, 05:00 PM',
    status: 'OPEN',
    info: 'Open Air Theatre'
  },
  {
    id: 'ann-3',
    type: 'DEADLINE',
    title: 'TCS Digital Drive Registration',
    dateTime: '10 MAY 2026, 11:59 PM',
    status: 'DUE',
    info: 'Placement Portal Form'
  },
  {
    id: 'ann-4',
    type: 'DEADLINE',
    title: 'CodeSprint Abstract Submission',
    dateTime: '02 APR 2026, 06:00 PM',
    status: 'DUE',
    info: 'CS Department Portal'
  },
  {
    id: 'ann-5',
    type: 'WINNER',
    title: 'Smart India Hackathon 2025 Finals',
    dateTime: 'WON 20 JAN 2026',
    status: '1ST',
    info: '1st Place: Team Innovators (CSE)'
  },
  {
    id: 'ann-6',
    type: 'WINNER',
    title: 'Inter-College RoboWars Championship',
    dateTime: 'WON 12 FEB 2026',
    status: '2ND',
    info: '2nd Place: KLE Robotics Club'
  },
  {
    id: 'ann-7',
    type: 'WINNER',
    title: 'AI CodeCraft Hackathon',
    dateTime: 'WON 05 MAR 2026',
    status: '3RD',
    info: '3rd Place: Tech Titans (ISE)'
  }
];

export const AIAnnouncementTicker: React.FC = () => {
  const [announcements] = useState<AnnouncementItem[]>(INITIAL_ANNOUNCEMENTS);

  return (
    <div className="w-full bg-[#120606] border border-[#301010] rounded-lg shadow-md overflow-hidden p-1 my-2 font-mono">
      {/* Railway LED Display Enclosure */}
      <div className="bg-[#2a0303] border border-[#1a0101] rounded shadow-inner overflow-hidden relative">
        {/* Dot-matrix subtle background overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20 z-0"
          style={{
            backgroundImage: 'radial-gradient(circle, #ff2a1f 1px, transparent 1px)',
            backgroundSize: '8px 8px'
          }}
        />

        {/* Moving Announcement Row */}
        <div className="relative overflow-hidden h-7 sm:h-8 flex items-center bg-[#2a0303] z-10 px-3">
          <div className="flex whitespace-nowrap animate-marquee hover:[animation-play-state:paused] cursor-pointer items-center space-x-12">
            {/* Render items twice for seamless loop */}
            {[...announcements, ...announcements].map((item, idx) => (
              <div 
                key={`${item.id}-${idx}`}
                className="flex items-center space-x-4 text-[11px] sm:text-xs"
                style={{ color: '#ff2a1f', textShadow: '0 0 6px rgba(255,42,31,0.8), 0 0 2px rgba(255,42,31,0.9)' }}
              >
                <span className="bg-[#3a0404] text-yellow-300 px-2 py-0.5 rounded font-bold">[{item.type}]</span>
                <span className="font-black text-white">{item.title}</span>
                <span className="text-yellow-200 font-semibold">{item.dateTime}</span>
                <span className="text-emerald-400 font-bold">({item.status})</span>
                <span className="text-cyan-300 font-medium">{item.info}</span>
                <span className="text-red-500/60 ml-6">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee Keyframes */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 32s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  );
};
