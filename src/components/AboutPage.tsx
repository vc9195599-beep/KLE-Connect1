/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Card } from './ui/Card';
import { Badge } from './ui/Badge';
import { Building2, Calendar, Briefcase, Bot, ShieldCheck } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <Badge variant="accent">Official Platform Guide</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[#102A56] tracking-tight">About KLE Connect</h1>
        <p className="text-slate-600 text-base max-w-2xl mx-auto">
          The unified campus event discovery and placement information platform for the KLE Society network.
        </p>
      </div>

      {/* Main Content Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-8 space-y-4">
          <div className="p-3 bg-blue-100 text-[#102A56] rounded-2xl w-fit">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">Unifying KLE Branches</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            KLE Connect bridges information gaps across participating KLE colleges, including KLE Technological University Hubballi, KLE Belagavi, and affiliated campuses. Students can seamlessly discover approved technical and cultural events hosted by any KLE institution.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="p-3 bg-orange-100 text-[#F97316] rounded-2xl w-fit">
            <Calendar className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">Events & Common Calendar</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Browse technical hackathons, coding workshops, cultural fests, and competitions. The interactive common event calendar provides clear scheduling across all participating colleges, paired with secure individual and team registrations.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="p-3 bg-green-100 text-green-700 rounded-2xl w-fit">
            <Briefcase className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">Placement Information</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Exclusive career opportunities and corporate recruitment drives for eligible 5th- and 6th-semester students. Review company overviews, job descriptions, compensation, and interview stages with strict privacy protection.
          </p>
        </Card>

        <Card className="p-8 space-y-4">
          <div className="p-3 bg-purple-100 text-purple-700 rounded-2xl w-fit">
            <Bot className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900">AI Campus Assistant</h3>
          <p className="text-slate-600 text-sm leading-relaxed">
            Students have access to an AI-powered advisory assistant grounded in approved KLE Connect records to answer questions about event schedules, deadlines, and placement eligibility.
          </p>
        </Card>
      </div>

      <Card className="p-8 bg-[#102A56] text-white flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <h3 className="text-xl font-bold">Secure KLE Governance</h3>
          <p className="text-blue-200 text-xs sm:text-sm max-w-xl">
            Strict multi-role hierarchy (Main Admin, Principal, Approved Professor, and Student) ensures verified identity and authorised content publishing.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-white/10 px-4 py-2.5 rounded-2xl border border-white/20 text-xs font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#F97316]" />
          <span>KLE Society Verified Platform</span>
        </div>
      </Card>
    </div>
  );
};
