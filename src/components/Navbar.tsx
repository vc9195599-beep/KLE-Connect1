/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserProfile, Role } from '../types';
import { Shield, UserCheck, GraduationCap, Building2, LogOut, ChevronDown, CheckCircle2, AlertCircle, Info, Mail, Globe, Menu } from 'lucide-react';

interface NavbarProps {
  currentUser: UserProfile;
  onSwitchUser: (userKey: string) => void;
  onLogout: () => void;
  currentActivePage?: 'dashboard' | 'about' | 'contact';
  onNavigate?: (page: 'dashboard' | 'about' | 'contact') => void;
  isLoggedIn?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onSwitchUser,
  onLogout,
  currentActivePage = 'dashboard',
  onNavigate = () => {},
  isLoggedIn = false
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 h-[74px] transition-all duration-500 px-6 sm:px-12 flex items-center justify-between ${
      scrolled 
        ? 'bg-[#f7d9c6]/86 backdrop-blur-md border-b border-[#1d1a1c]/10 text-[#1d1a1c] shadow-sm' 
        : 'bg-transparent text-white/92 border-b border-white/28'
    }`}>
      {/* Left side */}
      <div className="flex items-center space-x-6">
        <div 
          onClick={() => onNavigate('dashboard')}
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-full bg-white p-1 flex items-center justify-center shadow-md">
            <img src="/assets/aistudio/KLE_LOGO_920949ec.png" alt="KLE Logo" className="w-full h-full object-contain" />
          </div>
          <span className="font-urbanist font-light text-[22px] sm:text-[26px] tracking-tight group-hover:opacity-80 transition-opacity">
            KLE Connect
          </span>
        </div>


      </div>

      {/* Centre Links */}
      <nav className="hidden md:flex items-center space-x-11 font-urbanist text-[14.5px] font-medium">
        <button
          onClick={() => onNavigate('dashboard')}
          className={`relative py-1 transition-colors hover:opacity-100 ${currentActivePage === 'dashboard' ? 'opacity-100 font-bold' : 'opacity-80'}`}
        >
          Dashboard & Drives
          {currentActivePage === 'dashboard' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-current" />}
        </button>
        <button
          onClick={() => onNavigate('about')}
          className={`relative py-1 transition-colors hover:opacity-100 ${currentActivePage === 'about' ? 'opacity-100 font-bold' : 'opacity-80'}`}
        >
          About Portal
          {currentActivePage === 'about' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-current" />}
        </button>
        <button
          onClick={() => onNavigate('contact')}
          className={`relative py-1 transition-colors hover:opacity-100 ${currentActivePage === 'contact' ? 'opacity-100 font-bold' : 'opacity-80'}`}
        >
          Contact Us
          {currentActivePage === 'contact' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-current" />}
        </button>
      </nav>

      {/* Right side */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => onLogout()}
          className="hidden sm:inline-block text-[14px] font-medium hover:opacity-80 transition-opacity flex items-center space-x-1.5"
        >
          <LogOut className="w-4 h-4 inline mr-1" />
          <span>{isLoggedIn ? 'Sign Out' : 'Sign In / Register'}</span>
        </button>

        <Globe className="w-5 h-5 opacity-75 hidden sm:block" />

        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className={`flex items-center space-x-3 px-3 py-1.5 rounded-[9px] border-[1.5px] transition-all ${
              scrolled ? 'border-[#1d1a1c]/20 bg-white/50 text-[#1d1a1c]' : 'border-white/35 bg-white/10 text-white'
            }`}
          >
            <Menu className="w-4 h-4" />
            <div className="w-[22px] h-[22px] rounded-full bg-[#f39419] text-white flex items-center justify-center font-bold text-xs shadow">
              {currentUser.name.charAt(0)}
            </div>
            <ChevronDown className="w-3.5 h-3.5 opacity-75" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-3 w-80 bg-[#fef7f2] text-[#1d1a1c] rounded-2xl shadow-2xl border border-[#1d1a1c]/10 py-3 z-50">
              <div className="px-4 py-2 border-b border-[#1d1a1c]/10">
                <div className="text-[11px] font-bold text-[#8a7f83] uppercase tracking-wider">SWITCH TEST PERSONA</div>
                <div className="text-xs text-[#f39419] font-semibold mt-0.5">{currentUser.name} ({currentUser.role})</div>
              </div>

              <div className="max-h-72 overflow-y-auto">
                <button
                  onClick={() => { onSwitchUser('studentEligible'); onNavigate('dashboard'); setDropdownOpen(false); }}
                  className="w-full text-left px-4 py-3 hover:bg-[#f7d9c6]/40 flex items-center justify-between text-xs border-b border-[#1d1a1c]/5 transition-colors"
                >
                  <div>
                    <div className="font-bold text-[#1d1a1c]">Student (6th Sem — Placements Open)</div>
                    <div className="text-[#5c5156] text-[11px]">Rahul Patil (KLE Tech Hubli)</div>
                  </div>
                  {currentUser.id === 'u-std-1' && <CheckCircle2 className="w-4 h-4 text-[#f39419]" />}
                </button>

                <button
                  onClick={() => { onSwitchUser('studentJunior'); onNavigate('dashboard'); setDropdownOpen(false); }}
                  className="w-full text-left px-4 py-3 hover:bg-[#f7d9c6]/40 flex items-center justify-between text-xs border-b border-[#1d1a1c]/5 transition-colors"
                >
                  <div>
                    <div className="font-bold text-[#1d1a1c]">Student (3rd Sem — Placements Locked)</div>
                    <div className="text-[#5c5156] text-[11px]">Sneha Deshmukh (KLE Belagavi)</div>
                  </div>
                  {currentUser.id === 'u-std-2' && <CheckCircle2 className="w-4 h-4 text-[#f39419]" />}
                </button>

                <button
                  onClick={() => { onSwitchUser('professorApproved'); onNavigate('dashboard'); setDropdownOpen(false); }}
                  className="w-full text-left px-4 py-3 hover:bg-[#f7d9c6]/40 flex items-center justify-between text-xs transition-colors"
                >
                  <div>
                    <div className="font-bold text-[#1d1a1c]">Professor (Approved Publisher)</div>
                    <div className="text-[#5c5156] text-[11px]">Dr. Anand Kulkarni</div>
                  </div>
                  {currentUser.id === 'u-prof-1' && <CheckCircle2 className="w-4 h-4 text-[#f39419]" />}
                </button>
              </div>

              <div className="p-3 border-t border-[#1d1a1c]/10 bg-[#f7d9c6]/30 rounded-b-2xl">
                <button
                  onClick={() => { onLogout(); setDropdownOpen(false); }}
                  className="w-full py-2.5 bg-[#f39419] hover:bg-[#e08514] text-white rounded-xl font-bold text-xs flex items-center justify-center space-x-2 shadow"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{isLoggedIn ? 'Sign Out' : 'Sign In / Register'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
