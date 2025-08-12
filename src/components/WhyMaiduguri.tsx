import React from 'react';

const WhyMaiduguri: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-stone-100 via-gray-100 to-slate-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 sm:top-20 right-10 sm:right-20 w-16 h-16 sm:w-24 sm:h-24 bg-stone-400 rounded-full blur-2xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 left-10 sm:left-20 w-20 h-20 sm:w-32 sm:h-32 bg-gray-400 rounded-full blur-2xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-stone-800 mb-8 sm:mb-10 md:mb-12 text-center animate-slide-in-left">
          Why <span className="gradient-text">Maiduguri?</span>
        </h2>
        
        <div className="space-y-4 sm:space-y-6 text-stone-700">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            <div className="animate-slide-in-left hover-lift p-4 sm:p-6 rounded-2xl bg-white/60 backdrop-blur-sm shadow-lg" style={{animationDelay: '0.2s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <span className="text-white text-xl sm:text-2xl font-bold">👥</span>
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-base sm:text-lg mb-2">Youth Population</h3>
                  <p className="text-stone-700 text-sm sm:text-base">Large youth population with limited recreation outlets</p>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-in-right hover-lift p-4 sm:p-6 rounded-2xl bg-white/60 backdrop-blur-sm shadow-lg" style={{animationDelay: '0.4s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <span className="text-white text-xl sm:text-2xl font-bold">🚀</span>
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-base sm:text-lg mb-2">Innovation Demand</h3>
                  <p className="text-stone-700 text-sm sm:text-base">Strong local demand for entertainment and innovation</p>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-in-left hover-lift p-4 sm:p-6 rounded-2xl bg-white/60 backdrop-blur-sm shadow-lg" style={{animationDelay: '0.6s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <span className="text-white text-xl sm:text-2xl font-bold">🕊️</span>
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-base sm:text-lg mb-2">Peacebuilding</h3>
                  <p className="text-stone-700 text-sm sm:text-base">Symbol of post-conflict peacebuilding and transformation</p>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-in-right hover-lift p-4 sm:p-6 rounded-2xl bg-white/60 backdrop-blur-sm shadow-lg" style={{animationDelay: '0.8s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center mb-3 shadow-lg">
                  <span className="text-white text-xl sm:text-2xl font-bold">💼</span>
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-base sm:text-lg mb-2">Economic Impact</h3>
                  <p className="text-stone-700 text-sm sm:text-base">Potential economic ripple effect for artisans and vendors</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMaiduguri; 