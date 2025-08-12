import React from 'react';

const Introduction: React.FC = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 sm:top-10 left-4 sm:left-10 w-20 h-20 sm:w-32 sm:h-32 bg-amber-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-4 sm:bottom-10 right-4 sm:right-10 w-24 h-24 sm:w-40 sm:h-40 bg-orange-300 rounded-full blur-3xl"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-amber-800 mb-6 sm:mb-8 animate-slide-in-left gradient-text text-center">
          Introduction
        </h2>
        
        <div className="space-y-6 sm:space-y-8 text-amber-900">
          <p className="text-lg sm:text-xl leading-relaxed animate-slide-in-right text-center" style={{animationDelay: '0.2s'}}>
            This proposal introduces a comprehensive entertainment hub in Maiduguri, combining:
          </p>
          
          <ul className="space-y-3 sm:space-y-4 pl-0 sm:pl-6">
            <li className="animate-slide-in-right hover-lift p-3 sm:p-4 rounded-xl bg-white/50 backdrop-blur-sm" style={{animationDelay: '0.4s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-lg sm:text-xl font-bold">🏎️</span>
                </div>
                <span className="text-base sm:text-lg font-medium text-center">A world-class go-kart racing track (Urban Spiral)</span>
              </div>
            </li>
            <li className="animate-slide-in-right hover-lift p-3 sm:p-4 rounded-xl bg-white/50 backdrop-blur-sm" style={{animationDelay: '0.6s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-lg sm:text-xl font-bold">⚡</span>
                </div>
                <span className="text-base sm:text-lg font-medium text-center">Tactical combat arena for paintball or laser tag</span>
              </div>
            </li>
            <li className="animate-slide-in-right hover-lift p-3 sm:p-4 rounded-xl bg-white/50 backdrop-blur-sm" style={{animationDelay: '0.8s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-lg sm:text-xl font-bold">🎮</span>
                </div>
                <span className="text-base sm:text-lg font-medium text-center">A virtual racing arcade with full-sim rigs</span>
              </div>
            </li>
            <li className="animate-slide-in-right hover-lift p-3 sm:p-4 rounded-xl bg-white/50 backdrop-blur-sm" style={{animationDelay: '1s'}}>
              <div className="flex flex-col items-center">
                <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                  <span className="text-white text-lg sm:text-xl font-bold">🍕</span>
                </div>
                <span className="text-base sm:text-lg font-medium text-center">A snack bar offering fast foods and cold treats</span>
              </div>
            </li>
          </ul>
          
          <div className="space-y-4 animate-slide-in-right" style={{animationDelay: '1.2s'}}>
            <p className="text-lg sm:text-xl leading-relaxed font-medium text-center">
              This facility is designed to create safe fun, youth employment, tourism revenue, and regional pride.
            </p>
            
            <p className="text-lg sm:text-xl leading-relaxed font-medium text-center">
              We seek visionary donors or investors to help bring this first-of-its-kind concept to life in Northeast Nigeria.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction; 