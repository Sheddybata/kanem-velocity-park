import React from 'react';

const SustainableAndSocialImpact: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-amber-50 to-stone-100">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-amber-800 mb-4 sm:mb-6 animate-slide-in-left">
              Sustainable & <span className="gradient-text">Social Impact</span>
            </h2>
            <p className="text-lg sm:text-xl text-amber-700 max-w-3xl mx-auto animate-slide-in-right px-4" style={{animationDelay: '0.2s'}}>
              Creating lasting positive change in Northern Nigeria through entertainment and community development
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
            {/* Left side - Content */}
            <div className="space-y-6 sm:space-y-8">
              <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg">
                <h3 className="text-xl sm:text-2xl font-bold text-amber-800 mb-4 sm:mb-6">Social Impact & Sponsorship Value</h3>
                
                <div className="space-y-4 sm:space-y-6">
                  <div className="bg-amber-100 rounded-xl p-4 sm:p-6">
                    <h4 className="font-bold text-amber-900 text-base sm:text-lg mb-2">Jobs Created</h4>
                    <p className="text-amber-800 text-sm sm:text-base">Over 15 direct jobs + 30 indirect roles (vendors, maintenance, security)</p>
                  </div>
                  
                  <div className="bg-amber-100 rounded-xl p-4 sm:p-6">
                    <h4 className="font-bold text-amber-900 text-base sm:text-lg mb-2">Local Empowerment</h4>
                    <p className="text-amber-800 text-sm sm:text-base">Empowerment for local welders, cooks, electricians, and mechanics</p>
                  </div>
                  
                  <div className="bg-amber-100 rounded-xl p-4 sm:p-6">
                    <h4 className="font-bold text-amber-900 text-base sm:text-lg mb-2">Youth Development</h4>
                    <p className="text-amber-800 text-sm sm:text-base">Safe space for youth to learn teamwork, sportsmanship, and entrepreneurship</p>
                  </div>
                  
                  <div className="bg-amber-100 rounded-xl p-4 sm:p-6">
                    <h4 className="font-bold text-amber-900 text-base sm:text-lg mb-2">Branding Opportunities</h4>
                    <p className="text-amber-800 text-sm sm:text-base">Branding visibility across helmets, suits, arcade screens, signage, and digital ads</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Right side - SVG Image */}
            <div className="flex justify-center order-first lg:order-last">
              <div className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 shadow-lg">
                <img 
                  src="/social impact and sponsorship Value.svg" 
                  alt="Social Impact and Sponsorship Value"
                  className="w-full h-auto max-w-sm sm:max-w-md"
                />
              </div>
            </div>
          </div>
          
          {/* Bottom CTA */}
          <div className="text-center mt-10 sm:mt-12 md:mt-16">
            <div className="bg-amber-800 text-white rounded-2xl p-4 sm:p-6 md:p-8 max-w-4xl mx-auto mx-4">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Join Us in Building a Better Future</h3>
              <p className="text-base sm:text-lg mb-4 sm:mb-6">
                Your partnership goes beyond business - it's an investment in community transformation, 
                youth empowerment, and sustainable development in Northern Nigeria.
              </p>
              <a 
                href="tel:+2349021782214"
                className="inline-block bg-white text-amber-800 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-amber-50 transition-colors duration-300 w-full sm:w-auto cursor-pointer"
              >
                📞 Partner With Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainableAndSocialImpact; 