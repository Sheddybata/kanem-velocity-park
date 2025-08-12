import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const Stats: React.FC = () => {
  const features = [
    { 
      label: 'Go-Kart Track', 
      description: '310-meter professional racing circuit',
      icon: '🏁',
      color: 'text-red-400'
    },
    { 
      label: 'Combat Arena', 
      description: '25m x 30m tactical battlefield',
      icon: '⚔️',
      color: 'text-green-400'
    },
    { 
      label: 'Virtual Racing', 
      description: '4 full racing simulation rigs',
      icon: '🎮',
      color: 'text-blue-400'
    },
    { 
      label: 'Snack Bar', 
      description: 'Full-service food & beverage',
      icon: '🍕',
      color: 'text-yellow-400'
    }
  ];

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-20 h-20 sm:w-32 sm:h-32 bg-yellow-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-24 h-24 sm:w-40 sm:h-40 bg-amber-400 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-10 sm:mb-12 md:mb-16 animate-slide-in-left">
          FACILITY <span className="gradient-text">FEATURES</span>
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="bg-gray-800/80 backdrop-blur-sm border-gray-700 text-center hover-lift animate-scale-in"
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <CardContent className="p-4 sm:p-6 md:p-8">
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-gray-700 to-gray-600 rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-6 shadow-lg border border-gray-600">
                  <span className={`text-2xl sm:text-3xl md:text-4xl ${feature.color}`}>{feature.icon}</span>
                </div>
                <div className={`text-lg sm:text-xl md:text-2xl font-bold ${feature.color} mb-2 sm:mb-3`}>
                  {feature.label}
                </div>
                <div className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  {feature.description}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        
        <div className="text-center mt-10 sm:mt-12 md:mt-16 animate-slide-in-right" style={{animationDelay: '0.8s'}}>
          <div className="bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-2xl p-4 sm:p-6 md:p-8 max-w-2xl mx-auto mx-4">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">Coming Soon to Maiduguri!</h3>
            <p className="text-base sm:text-lg">
              We're building the future of entertainment in Northern Nigeria. 
              Join us on this exciting journey!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Stats;