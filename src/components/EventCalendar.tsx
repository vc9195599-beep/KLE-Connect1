/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { KLEEvent } from '../types';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { EmptyState } from './ui/States';
import { Calendar as CalendarIcon, MapPin, Building, Filter, Search, ChevronRight } from 'lucide-react';

interface EventCalendarProps {
  events: KLEEvent[];
  onSelectEvent: (event: KLEEvent) => void;
}

export const EventCalendar: React.FC<EventCalendarProps> = ({ events, onSelectEvent }) => {
  const [categoryFilter, setCategoryFilter] = useState<'All' | 'Technical' | 'Cultural'>('All');

  const publishedEvents = events.filter(e => e.workflowStatus === 'Published');

  const filteredEvents = publishedEvents.filter(event => {
    const matchesCategory = categoryFilter === 'All' || event.category === categoryFilter;
    return matchesCategory;
  });

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-extrabold text-[#102A56]">KLE Campus Event Calendar</h2>
            <p className="text-slate-600 text-sm">View scheduled technical and cultural events across KLE Society (View-Only).</p>
          </div>
          <Badge variant="accent">April & May 2026 Schedule</Badge>
        </div>

        <div className="max-w-xs">
          <label className="block text-xs font-bold text-slate-700 mb-1">Filter by Category</label>
          <div className="flex items-center space-x-2 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
            {(['All', 'Technical', 'Cultural'] as const).map(cat => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  categoryFilter === cat ? 'bg-[#102A56] text-white shadow' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {filteredEvents.length === 0 ? (
        <EmptyState
          title="No events scheduled"
          message="No approved events found matching your category filter."
          onAction={() => { setCategoryFilter('All'); }}
          actionLabel="Reset Filters"
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredEvents.map(event => (
            <Card
              key={event.id}
              hoverEffect
              onClick={() => onSelectEvent(event)}
              className="cursor-pointer flex flex-col justify-between p-6 border-slate-200 hover:border-[#102A56]"
            >
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 rounded-2xl bg-[#102A56] text-white flex flex-col items-center justify-center font-bold flex-shrink-0 shadow">
                  <span className="text-[10px] text-orange-400 uppercase tracking-wider">
                    {event.date.split('-')[1] === '04' ? 'APR' : 'MAY'}
                  </span>
                  <span className="text-xl">{event.date.split('-')[2]}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-blue-600 truncate">{event.organisingClub}</span>
                    <Badge variant={event.category === 'Technical' ? 'primary' : 'accent'}>
                      {event.category}
                    </Badge>
                  </div>

                  <h3 className="font-extrabold text-slate-900 text-base mb-1 truncate">{event.title}</h3>
                  
                  <div className="space-y-1 text-xs text-slate-500">
                    <div className="flex items-center space-x-1.5">
                      <CalendarIcon className="w-3.5 h-3.5 text-[#F97316]" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#102A56]" />
                      <span className="truncate">{event.venue}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                <span className="italic">View event details</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
