'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">
      {/* Logo */}
      <div className="flex-shrink-0 flex items-center gap-2">
        <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.5 1.5H9.5V0h1v1.5zM15 4l.707-.707.707.707-.707.707L15 4zM5 4l-.707-.707-.707.707.707.707L5 4zm9.5 6h1.5v1h-1.5v-1zM3.5 10h1.5v1h-1.5v-1zm6.5 8v1.5h-1V18h1zm4.5-3c0 2.485-2.015 4.5-4.5 4.5s-4.5-2.015-4.5-4.5 2.015-4.5 4.5-4.5 4.5 2.015 4.5 4.5z"/>
          </svg>
        </div>
        <div className="hidden sm:block">
          <p className="text-lg font-bold text-slate-900">CarePoint</p>
          <p className="text-xs text-teal-600 font-medium">Medical Group</p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-1">
        <Link href="/" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all duration-200">
          Home
        </Link>
        <a href="#services" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all duration-200">
          Services
        </a>
        <a href="#reservation" className="px-4 py-2 text-sm font-medium text-slate-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-all duration-200">
          Reservation
        </a>
      </div>

      {/* CTA Button */}
      <div className="hidden md:flex items-center gap-3">
        <button className="px-6 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg hover:shadow-teal-500/30 transition-all duration-200 transform hover:scale-105">
          Book Now
        </button>
      </div>

      {/* Mobile Menu Button */}
      <div className="md:hidden flex items-center gap-2">
        <button className="p-2 rounded-lg hover:bg-slate-100 transition-colors">
          <svg className="w-6 h-6 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </div>

    {/* Mobile Navigation - Hidden by default, shown via template state */}
    <div className="hidden md:hidden pb-4 border-t border-slate-100">
      <Link href="/" className="block px-4 py-3 text-sm font-medium text-slate-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
        Home
      </Link>
      <a href="#services" className="block px-4 py-3 text-sm font-medium text-slate-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
        Services
      </a>
      <a href="#reservation" className="block px-4 py-3 text-sm font-medium text-slate-700 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors">
        Reservation
      </a>
      <button className="w-full mt-3 px-6 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white text-sm font-semibold rounded-lg hover:shadow-lg transition-all duration-200">
        Book Now
      </button>
    </div>
  </div>

  {/* Subtle gradient accent line */}
  <div className="h-0.5 bg-gradient-to-r from-transparent via-teal-400 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
</nav>
  );
}