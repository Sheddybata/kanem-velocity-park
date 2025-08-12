import React from 'react';

const PartnershipCall: React.FC = () => {
  return (
    <section className="relative py-12 sm:py-16 md:py-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src="/Go-kart1.png" 
          alt="Partnership Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-amber-900 bg-opacity-70"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 sm:mb-8 animate-slide-in-left">
            Partnership <span className="text-amber-300">Call</span>
          </h2>
          
          <p className="text-lg sm:text-xl md:text-2xl text-white leading-relaxed max-w-3xl mx-auto mb-8 sm:mb-12 px-4">
            We invite strategic investors, CSR sponsors, NGOs, and public-private collaborators 
            to support the growth of this next-gen leisure facility in Northern Nigeria.
          </p>
          
          {/* Partnership Opportunities */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 md:p-8 mb-8 sm:mb-12 max-w-2xl mx-auto animate-scale-in hover-lift mx-4">
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6 animate-slide-in-left">We are open to:</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="animate-slide-in-right hover-lift p-3 rounded-xl bg-white/10" style={{animationDelay: '0.2s'}}>
                <div className="flex flex-col items-center">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                    <span className="text-white text-sm sm:text-lg font-bold">💼</span>
                  </div>
                  <span className="text-white text-sm sm:text-lg text-center">Revenue sharing partnerships</span>
                </div>
              </li>
              <li className="animate-slide-in-right hover-lift p-3 rounded-xl bg-white/10" style={{animationDelay: '0.4s'}}>
                <div className="flex flex-col items-center">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                    <span className="text-white text-sm sm:text-lg font-bold">🏆</span>
                  </div>
                  <span className="text-white text-sm sm:text-lg text-center">Naming rights & legacy grants</span>
                </div>
              </li>
              <li className="animate-slide-in-right hover-lift p-3 rounded-xl bg-white/10" style={{animationDelay: '0.6s'}}>
                <div className="flex flex-col items-center">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                    <span className="text-white text-sm sm:text-lg font-bold">🎯</span>
                  </div>
                  <span className="text-white text-sm sm:text-lg text-center">Brand activations & product placement</span>
                </div>
              </li>
              <li className="animate-slide-in-right hover-lift p-3 rounded-xl bg-white/10" style={{animationDelay: '0.8s'}}>
                <div className="flex flex-col items-center">
                  <div className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-2 shadow-lg">
                    <span className="text-white text-sm sm:text-lg font-bold">💰</span>
                  </div>
                  <span className="text-white text-sm sm:text-lg text-center">Long-term equity investment</span>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-amber-900 px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-amber-50 transition-colors duration-300 w-full sm:w-auto">
              Become a Partner
            </button>
            <button className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-semibold text-base sm:text-lg hover:bg-white hover:text-amber-900 transition-colors duration-300 w-full sm:w-auto">
              Learn More
            </button>
          </div>
        </div>
      </div>
      
      {/* Watermark */}
      <div className="absolute bottom-4 right-4 text-white/60 text-xs sm:text-sm">
        Kanem velocity park
      </div>
    </section>
  );
};

export default PartnershipCall; 