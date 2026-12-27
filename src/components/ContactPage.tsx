/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Badge } from './ui/Badge';
import { SuccessBanner } from './ui/States';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;

    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="text-center space-y-3">
        <Badge variant="accent">Official Support</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-[#102A56] tracking-tight">Contact KLE Connect Support</h1>
        <p className="text-slate-600 text-base max-w-xl mx-auto">
          Reach out to official platform administrators for technical support, account verification, or college publishing queries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Support Info */}
        <div className="space-y-6 lg:col-span-1">
          <Card className="p-6 space-y-6">
            <h3 className="text-lg font-extrabold text-[#102A56]">Support Desk</h3>

            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-[#F97316] flex-shrink-0 mt-0.5" />
                <div>
                  <b className="text-slate-900 block">KLE Society Central Office</b>
                  <span>Vidyanagar, Hubballi - 580031, Karnataka, India</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-[#102A56] flex-shrink-0" />
                <div>
                  <b className="text-slate-900 block">Official Support Email</b>
                  <span>support@kleconnect.klesociety.edu.in</span>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-[#102A56] flex-shrink-0" />
                <div>
                  <b className="text-slate-900 block">Helpdesk Phone</b>
                  <span>+91 836 2378300 / 301</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <Card className="p-6 sm:p-8">
            {submitted ? (
              <SuccessBanner
                title="Message Sent Successfully"
                message="Thank you for contacting KLE Connect support. Our team will review your inquiry and respond to your official email."
              />
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-xl font-extrabold text-[#102A56] mb-4">Send a Support Message</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Your Full Name *"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Rahul Patil"
                  />
                  <Input
                    label="Official KLE Email *"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="rahul.patil@klesociety.edu.in"
                  />
                </div>

                <Input
                  label="Subject *"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Professor Account Verification Issue"
                />

                <div className="space-y-1">
                  <label className="block text-xs font-bold text-slate-700">Message *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your support request in detail..."
                    className="w-full py-3 px-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#102A56]"
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="accent" size="lg" className="w-full">
                    <Send className="w-4 h-4 mr-2" />
                    <span>Submit Support Request</span>
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};
