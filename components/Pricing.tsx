export default function Pricing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-teal-50 py-20 px-4">
  {/* Header Section */}
  <div className="max-w-4xl mx-auto text-center mb-16">
    <div className="inline-block mb-4">
      <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
        Healthcare Access Made Simple
      </span>
    </div>
    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
      Your Complete Medical Solution
    </h1>
    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
      Join thousands of patients who trust CarePoint Medical Group for comprehensive, compassionate healthcare. Get instant access to our full suite of medical services.
    </p>
  </div>

  {/* Pricing Card */}
  <div className="max-w-md mx-auto">
    <div className="border-2 border-blue-600 bg-white rounded-2xl shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-300">
      {/* Card Header */}
      <div className="bg-gradient-to-r from-blue-600 to-teal-600 px-8 py-8 text-white">
        <h2 className="text-2xl font-bold mb-2">Complete Care Access</h2>
        <p className="text-blue-100">Everything you need for exceptional healthcare</p>
      </div>

      {/* Card Body */}
      <div className="px-8 py-10">
        {/* Price */}
        <div className="mb-8">
          <div className="text-5xl font-bold text-gray-900">$29</div>
          <p className="text-gray-600 mt-2 font-medium">One-time payment</p>
        </div>

        {/* Features List */}
        <div className="space-y-4 mb-10">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-teal-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">Board-certified physicians with 50+ years combined experience</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-teal-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">Same-day and next-day appointment availability</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-teal-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">Comprehensive primary and specialty care services</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-teal-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">Easy online appointment booking system</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-teal-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">Accepts most major insurance plans</span>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-1">
              <svg className="w-5 h-5 text-teal-600 font-bold" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className="text-gray-700 font-medium">Modern, comfortable facilities with latest medical technology</span>
          </div>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => window.location.href = 'https://buy.stripe.com/test_cNicN778gcvQ2NZ3gV6Ri00?client_reference_id=72c3a752-0904-48db-9b32-a9dabc88ca85'}
          className="w-full bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-bold hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl"
        >
          Get Your Website - $29
        </button>

        {/* Trust Badge */}
        <p className="text-center text-gray-500 text-sm mt-6">
          ✓ Secure payment • ✓ Instant access • ✓ 30-day guarantee
        </p>
      </div>
    </div>
  </div>

  {/* Social Proof */}
  <div className="max-w-2xl mx-auto mt-16 text-center">
    <p className="text-gray-600 mb-6 font-medium">Trusted by healthcare professionals nationwide</p>
    <div className="flex justify-center items-center gap-8 flex-wrap">
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-600">15K+</div>
        <p className="text-gray-600 text-sm">Active Patients</p>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-teal-600">98%</div>
        <p className="text-gray-600 text-sm">Satisfaction Rate</p>
      </div>
      <div className="text-center">
        <div className="text-3xl font-bold text-blue-600">50+</div>
        <p className="text-gray-600 text-sm">Years Experience</p>
      </div>
    </div>
  </div>
</div>
  );
}