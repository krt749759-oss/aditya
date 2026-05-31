import React from 'react';
import { Phone, Calendar, MessageSquare, Star, Clock } from 'lucide-react';
import { CLINIC_META } from '../data';

interface NavbarProps {
  onNavigate: (section: string) => void;
  activeSection: string;
  onOpenBookingHistory: () => void;
  bookingCount: number;
}

export default function Navbar({ onNavigate, activeSection, onOpenBookingHistory, bookingCount }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Brand Logo & Name */}
        <div className="flex flex-col cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-brand-500 uppercase">
              Krishna Dental Patna
            </span>
          </div>
          <span className="hidden sm:inline-block text-[11px] tracking-normal text-slate-500 font-normal leading-tight">
            A Complete Family Dental Clinic
          </span>
        </div>

        {/* Dynamic Clinic status badge for minimalist header style */}
        <div className="hidden lg:flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.2 text-3xs font-medium text-slate-600">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Clinic Open • 10:00 AM - 8:30 PM</span>
        </div>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex items-center space-x-1 font-medium">
          <button
            onClick={() => onNavigate('services')}
            className={`rounded-lg px-3 py-1.5 text-xs tracking-tight transition-all duration-150 ${
              activeSection === 'services'
                ? 'bg-brand-100 text-brand-700 font-semibold'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Services
          </button>
          <button
            onClick={() => onNavigate('reviews')}
            className={`rounded-lg px-3 py-1.5 text-xs tracking-tight transition-all duration-150 ${
              activeSection === 'reviews'
                ? 'bg-brand-100 text-brand-700 font-semibold'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Patient Reviews
          </button>
          <button
            onClick={() => onNavigate('team')}
            className={`rounded-lg px-3 py-1.5 text-xs tracking-tight transition-all duration-150 ${
              activeSection === 'team'
                ? 'bg-brand-100 text-brand-700 font-semibold'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Our Doctor
          </button>
          <button
            onClick={() => onNavigate('about')}
            className={`rounded-lg px-3 py-1.5 text-xs tracking-tight transition-all duration-150 ${
              activeSection === 'about'
                ? 'bg-brand-100 text-brand-700 font-semibold'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            Location & Hours
          </button>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Booking History Notification */}
          <button
            onClick={onOpenBookingHistory}
            className="relative flex h-9.5 w-9.5 items-center justify-center rounded-lg border border-gray-200 text-gray-600 transition-all hover:bg-gray-50 hover:text-gray-900"
            title="My Bookings"
          >
            <Calendar className="h-4.5 w-4.5" />
            {bookingCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-600 font-mono text-3xs font-bold text-white ring-2 ring-white">
                {bookingCount}
              </span>
            )}
          </button>

          {/* Call Line */}
          <a
            href={`tel:${CLINIC_META.phone.replace(/\s+/g, '')}`}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-brand-200 px-3 py-1.8 text-xs font-semibold text-brand-700 transition-colors hover:bg-brand-50"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call {CLINIC_META.phone}</span>
          </a>

          {/* Quick AI Consultant Toggle */}
          <button
            onClick={() => onNavigate('ai-assistant')}
            className="flex items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-1.8 text-xs font-semibold text-white shadow-sm shadow-brand-100 transition-all hover:bg-brand-700 hover:shadow-md"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span className="hidden xs:inline">Ask AI Doctor</span>
          </button>
        </div>

      </div>
    </header>
  );
}
