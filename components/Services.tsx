export default function Services() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-teal-50/30 to-white">
  <div className="container mx-auto px-4">
    {/* Section Header */}
    <div className="max-w-3xl mx-auto text-center mb-20">
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-teal-100 rounded-full mb-6">
        <div className="w-2 h-2 bg-teal-600 rounded-full animate-pulse"></div>
        <span className="text-sm font-semibold text-teal-900 tracking-wide uppercase">Comprehensive Care Services</span>
      </div>
      <h2 className="text-5xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
        Excellence in Every
        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-coral-500 mt-2">
          Aspect of Care
        </span>
      </h2>
      <p className="text-xl text-slate-600 leading-relaxed">
        From preventive care to specialized treatment, we're committed to your health journey with personalized attention and cutting-edge medical expertise.
      </p>
    </div>

    {/* Services Grid */}
    <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
      
      {/* Service 1 - Expert Physicians */}
      <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:border-teal-200">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-2/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-600/20 to-transparent z-10"></div>
            <img 
              src="https://picsum.photos/seed/carepoint-medical-group-service-1/800/600" 
              alt="Board-certified physicians consulting with patient"
              className="w-full h-64 md:h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 z-20">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="md:w-3/5 p-8 md:p-10">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors duration-300">
                  Expert Medical Team
                </h3>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 rounded-full mb-4">
                  <span className="text-sm font-semibold text-teal-700">50+ Years Combined</span>
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              Our board-certified physicians bring over five decades of combined medical expertise, ensuring you receive the highest standard of care backed by extensive knowledge and proven experience.
            </p>
            <div className="flex items-center gap-3 text-teal-600 font-semibold group-hover:gap-4 transition-all duration-300">
              <span>Meet Our Doctors</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Service 2 - Quick Appointments */}
      <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:border-coral-200">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-2/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-coral-500/20 to-transparent z-10"></div>
            <img 
              src="https://picsum.photos/seed/carepoint-medical-group-service-2/800/600" 
              alt="Patient scheduling same-day appointment on digital device"
              className="w-full h-64 md:h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 z-20">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-coral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="md:w-3/5 p-8 md:p-10">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-coral-500 transition-colors duration-300">
                  Flexible Scheduling
                </h3>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-coral-50 rounded-full mb-4">
                  <span className="text-sm font-semibold text-coral-700">Same & Next-Day</span>
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              Your health can't wait. We offer same-day and next-day appointment availability because we understand that timely care is crucial for your wellbeing and peace of mind.
            </p>
            <div className="flex items-center gap-3 text-coral-500 font-semibold group-hover:gap-4 transition-all duration-300">
              <span>Check Availability</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Service 3 - Comprehensive Care */}
      <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:border-teal-200">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-2/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-600/20 to-transparent z-10"></div>
            <img 
              src="https://picsum.photos/seed/carepoint-medical-group-service-3/800/600" 
              alt="Medical professionals providing comprehensive healthcare services"
              className="w-full h-64 md:h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 z-20">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
            </div>
          </div>
          <div className="md:w-3/5 p-8 md:p-10">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-teal-600 transition-colors duration-300">
                  Complete Healthcare
                </h3>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-50 rounded-full mb-4">
                  <span className="text-sm font-semibold text-teal-700">Primary & Specialty</span>
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              From routine check-ups to specialized treatments, we provide comprehensive primary and specialty care services all under one roof, making your healthcare journey seamless and coordinated.
            </p>
            <div className="flex items-center gap-3 text-teal-600 font-semibold group-hover:gap-4 transition-all duration-300">
              <span>View All Services</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Service 4 - Online Booking */}
      <div className="group bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-slate-100 hover:border-coral-200">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-2/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-coral-500/20 to-transparent z-10"></div>
            <img 
              src="https://picsum.photos/seed/carepoint-medical-group-service-4/800/600" 
              alt="Easy online appointment booking system on mobile and desktop"
              className="w-full h-64 md:h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute top-4 left-4 z-20">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8 text-coral-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </div>
          <div className="md:w-3/5 p-8 md:p-10">
            <div className="flex items-start gap-4 mb-4">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-coral-500 transition-colors duration-300">
                  Digital Convenience
                </h3>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-coral-50 rounded-full mb-4">
                  <span className="text-sm font-semibold text-coral-700">24/7 Access</span>
                </div>
              </div>
            </div>
            <p className="text-slate-600 leading-relaxed mb-6">
              Book appointments anytime, anywhere with our intuitive online scheduling system. Manage your healthcare on your terms with easy access to appointment booking, reminders, and medical records.
            </p>
            <div className="flex items-center gap-3 text-coral-500 font-semibold group-hover:gap-4 transition-all duration-300">
              <span>Book Now</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
      </div>

    </div>

    {/* Bottom CTA */}
    <div className="mt-20 text-center">
      <div className="inline-flex flex-col sm:flex-row gap-4 items-center justify-center">
        <button className="px-8 py-4 bg-gradient-to-r from-teal-600 to-teal-700 text-white font-semibold rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-3 group">
          <span>Schedule Your Visit</span>
          <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
        <button className="px-8 py-4 bg-white text-slate-700 font-semibold rounded-2xl border-2 border-slate-200 hover:border-teal-600 hover:text-teal-600 transition-all duration-300 flex items-center gap-3 group">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          <span>Call Us Today</span>
        </button>
      </div>
      <p className="mt-6 text-slate-500">
        Questions? Our care team is here to help • <span className="text-teal-600 font-semibold">Available 7 days a week</span>
      </p>
    </div>
  </div>
</section>
  );
}