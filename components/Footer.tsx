'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-900 to-slate-950 text-slate-100 py-16 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    {/* Main Footer Content */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
      {/* Brand Section */}
      <div className="lg:col-span-1">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">CarePoint</h3>
            <p className="text-xs text-teal-400">Medical Group</p>
          </div>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed mt-4">
          Delivering compassionate, comprehensive healthcare with cutting-edge medical expertise.
        </p>
      </div>

      {/* Quick Links */}
      <div>
        <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wide">Navigation</h4>
        <ul className="space-y-3">
          <li>
            <a href="/" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              Home
            </a>
          </li>
          <li>
            <a href="#services" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              Services
            </a>
          </li>
          <li>
            <a href="#reservation" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              Book Appointment
            </a>
          </li>
          <li>
            <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              About Us
            </a>
          </li>
        </ul>
      </div>

      {/* Services */}
      <div>
        <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wide">Services</h4>
        <ul className="space-y-3">
          <li>
            <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              Primary Care
            </a>
          </li>
          <li>
            <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              Preventive Health
            </a>
          </li>
          <li>
            <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              Specialist Care
            </a>
          </li>
          <li>
            <a href="#" className="text-slate-400 hover:text-teal-400 transition-colors duration-200 text-sm">
              Urgent Care
            </a>
          </li>
        </ul>
      </div>

      {/* Contact & Social */}
      <div>
        <h4 className="text-sm font-semibold text-white mb-6 uppercase tracking-wide">Connect</h4>
        <div className="space-y-4">
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Phone</p>
            <a href="tel:+1234567890" className="text-slate-300 hover:text-teal-400 transition-colors text-sm font-medium">
              (123) 456-7890
            </a>
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-1">Email</p>
            <a href="mailto:hello@carepoint.com" className="text-slate-300 hover:text-teal-400 transition-colors text-sm font-medium">
              hello@carepoint.com
            </a>
          </div>
          <div className="pt-2">
            <p className="text-xs text-slate-500 uppercase tracking-wide mb-3">Follow Us</p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-teal-500 rounded-lg flex items-center justify-center transition-all duration-200 group">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-teal-500 rounded-lg flex items-center justify-center transition-all duration-200 group">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2s9 5 20 5a9.5 9.5 0 00-9-5.5c4.75 2.25 7-7 7-7"/>
                </svg>
              </a>
              <a href="#" className="w-9 h-9 bg-slate-800 hover:bg-teal-500 rounded-lg flex items-center justify-center transition-all duration-200 group">
                <svg className="w-4 h-4 text-slate-400 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-2 16h-2v-6h2v6zm-1-6.891c-.607 0-1.1-.496-1.1-1.109 0-.612.492-1.109 1.1-1.109s1.1.497 1.1 1.109c0 .613-.493 1.109-1.1 1.109zM16 16h-2v-3c0-.837-.414-1.4-1.04-1.4-.567 0-.9.38-.049 1.4v3h-2v-6h2v.856c.264-.415 1.092-1.056 2.675-1.056 1.967 0 3.414 1.286 3.414 4.056V16z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Divider */}
    <div className="h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent mb-8"></div>

    {/* Bottom Section */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
      <p className="text-sm text-slate-500">
        © 2024 CarePoint Medical Group. All rights reserved.
      </p>
      <div className="flex gap-6">
        <a href="#" className="text-sm text-slate-500 hover:text-teal-400 transition-colors">
          Privacy Policy
        </a>
        <a href="#" className="text-sm text-slate-500 hover:text-teal-400 transition-colors">
          Terms of Service
        </a>
        <a href="#" className="text-sm text-slate-500 hover:text-teal-400 transition-colors">
          Accessibility
        </a>
      </div>
    </div>

    {/* Accent Line */}
    <div className="mt-8 h-1 w-24 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-full"></div>
  </div>
</footer>
  );
}