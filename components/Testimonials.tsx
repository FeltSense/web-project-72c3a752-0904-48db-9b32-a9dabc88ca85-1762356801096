export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-white via-medical-50/30 to-white relative overflow-hidden">
  {/* Decorative background elements */}
  <div className="absolute inset-0 opacity-40">
    <div className="absolute top-20 left-10 w-72 h-72 bg-medical-100 rounded-full blur-3xl"></div>
    <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-100 rounded-full blur-3xl"></div>
  </div>

  <div className="container-custom relative z-10">
    {/* Section Header */}
    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up">
      <div className="inline-flex items-center gap-2 bg-medical-100 text-medical-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
        Patient Stories
      </div>
      <h2 className="heading-1 text-neutral-900 mb-4">
        Trusted by Thousands of <span className="text-medical-600">Happy Patients</span>
      </h2>
      <p className="body-large text-neutral-600">
        Real experiences from real people who chose CarePoint for their healthcare journey
      </p>
    </div>

    {/* Video Testimonials Grid */}
    <div className="grid lg:grid-cols-2 gap-8 mb-12">
      {/* Featured Video Testimonial 1 */}
      <div className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        <div className="relative aspect-video bg-gradient-to-br from-medical-100 to-medical-200 overflow-hidden">
          {/* Video Thumbnail */}
          <img 
            src="https://cdn.pixabay.com/photo/2017/03/14/03/20/woman-2141808_1280.jpg"
            alt="Sarah Martinez testimonial"
            className="w-full h-full object-cover"
          />
          {/* Play Button Overlay */}
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
            <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-medical-600 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </button>
          </div>
          {/* Duration Badge */}
          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
            2:15
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <img 
              src="https://cdn.pixabay.com/photo/2017/03/14/03/20/woman-2141808_1280.jpg"
              alt="Sarah Martinez"
              className="w-14 h-14 rounded-full object-cover border-2 border-medical-200"
            />
            <div className="flex-1">
              <h3 className="font-display font-semibold text-lg text-neutral-900">Sarah Martinez</h3>
              <p className="text-sm text-neutral-600">Cardiology Patient</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <p className="text-neutral-700 leading-relaxed">
            "After my heart scare, Dr. Chen and the cardiology team at CarePoint literally saved my life. They caught an issue during my routine checkup that I had no idea about. Within 48 hours, I had a treatment plan, and they walked me through every single step. Three months later, my cholesterol dropped 40 points and I feel like I'm 30 again!"
          </p>
          <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center gap-4 text-sm text-neutral-600">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              3 months ago
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified Patient
            </span>
          </div>
        </div>
      </div>

      {/* Featured Video Testimonial 2 */}
      <div className="group bg-white rounded-2xl shadow-card hover:shadow-card-hover transition-all duration-300 overflow-hidden animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
        <div className="relative aspect-video bg-gradient-to-br from-accent-100 to-accent-200 overflow-hidden">
          <img 
            src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg"
            alt="Michael Chen testimonial"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
            <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
              <svg className="w-8 h-8 text-medical-600 ml-1" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
              </svg>
            </button>
          </div>
          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
            1:45
          </div>
        </div>
        <div className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <img 
              src="https://cdn.pixabay.com/photo/2016/11/21/12/42/beard-1845166_1280.jpg"
              alt="Michael Chen"
              className="w-14 h-14 rounded-full object-cover border-2 border-medical-200"
            />
            <div className="flex-1">
              <h3 className="font-display font-semibold text-lg text-neutral-900">Michael Chen</h3>
              <p className="text-sm text-neutral-600">Orthopedic Surgery Patient</p>
              <div className="flex gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
          </div>
          <p className="text-neutral-700 leading-relaxed">
            "I tore my ACL playing basketball and was devastated - thought my active lifestyle was over. Dr. Rodriguez performed the surgery and the physical therapy team was incredible. I was back to light jogging in 4 months instead of the typical 6-8. The online portal made scheduling PT sessions so easy, and they even sent me exercise videos to do at home. Now I'm back on the court!"
          </p>
          <div className="mt-4 pt-4 border-t border-neutral-200 flex items-center gap-4 text-sm text-neutral-600">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              5 months ago
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Verified Patient
            </span>
          </div>
        </div>
      </div>
    </div>

    {/* Additional Text Testimonials */}
    <div className="grid md:grid-cols-2 gap-6">
      {/* Testimonial 3 */}
      <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 p-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-neutral-700 leading-relaxed mb-6">
          "As a busy mom of three, finding time for doctor appointments was nearly impossible. CarePoint's telemedicine service has been a game-changer! I had a video consultation for my daughter's ear infection at 8 PM on a Tuesday, got a prescription sent to our pharmacy within 20 minutes, and she was feeling better by morning. The convenience is unmatched, and the doctors are just as thorough as in-person visits."
        </p>
        <div className="flex items-center gap-4">
          <img 
            src="https://cdn.pixabay.com/photo/2016/11/29/03/35/girl-1867092_1280.jpg"
            alt="Jennifer Thompson"
            className="w-12 h-12 rounded-full object-cover border-2 border-medical-200"
          />
          <div>
            <h4 className="font-semibold text-neutral-900">Jennifer Thompson</h4>
            <p className="text-sm text-neutral-600">Pediatric Telemedicine Patient</p>
          </div>
        </div>
      </div>

      {/* Testimonial 4 */}
      <div className="bg-white rounded-xl shadow-card hover:shadow-card-hover transition-all duration-300 p-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
        <div className="flex gap-1 mb-4">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-5 h-5 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <p className="text-neutral-700 leading-relaxed mb-6">
          "I've been managing type 2 diabetes for 15 years, and CarePoint's integrated care approach has transformed my health. My endocrinologist, nutritionist, and primary care doctor all communicate through their system, so everyone's on the same page. My A1C dropped from 8.2 to 6.4 in just 6 months! The patient portal lets me track everything - blood sugar, medications, appointments - all in one place."
        </p>
        <div className="flex items-center gap-4">
          <img 
            src="https://cdn.pixabay.com/photo/2017/06/26/02/47/man-2442565_1280.jpg"
            alt="Robert Williams"
            className="w-12 h-12 rounded-full object-cover border-2 border-medical-200"
          />
          <div>
            <h4 className="font-semibold text-neutral-900">Robert Williams</h4>
            <p className="text-sm text-neutral-600">Endocrinology Patient</p>
          </div>
        </div>
      </div>
    </div>

    {/* Trust Indicators */}
    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
      <div className="text-center">
        <div className="text-4xl font-display font-bold text-medical-600 mb-2">4.9/5</div>
        <div className="text-sm text-neutral-600">Average Rating</div>
        <div className="flex justify-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <svg key={i} className="w-4 h-4 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-display font-bold text-medical-600 mb-2">12,000+</div>
        <div className="text-sm text-neutral-600">Happy Patients</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-display font-bold text-medical-600 mb-2">98%</div>
        <div className="text-sm text-neutral-600">Would Recommend</div>
      </div>
      <div className="text-center">
        <div className="text-4xl font-display font-bold text-medical-600 mb-2">24/7</div>
        <div className="text-sm text-neutral-600">Care Available</div>
      </div>
    </div>

    {/* CTA */}
    <div className="mt-16 text-center animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
      <button className="btn-primary inline-flex items-center gap-2 group">
        Experience CarePoint Care
        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </button>
      <p className="text-sm text-neutral-600 mt-4">Join thousands of satisfied patients • No insurance required</p>
    </div>
  </div>
</section>
  );
}