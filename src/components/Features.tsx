import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Features: React.FC = () => {
  const features = [
    {
      title: "Karting Arena",
      description: "310-meter track with 14 exciting corners",
      details: [
        "8-10 go-karts with full driver gear",
        "Asphalt surface, tire barriers, pit lane, and timing booth",
        "Entry/exit safety lanes, shaded spectator stand",
        "Inspired by global standards with localized design"
      ],
      image: "/Go-kart1.png",
      color: "bg-red-500",
      badge: "Speed Thrills"
    },
    {
      title: "Tactical Combat Zone",
      description: "25m x 30m sandbag and barrel-themed battlefield",
      details: [
        "Paintball or laser tag with 15 vests, masks, markers",
        "Referee zone, loading deck, and team banners",
        "Great for team-building, events, and youth groups"
      ],
      image: "/Tactical combat.png",
      color: "bg-green-500",
      badge: "Team Strategy"
    },
    {
      title: "Virtual Racing Simulator",
      description: "4 full racing rigs with gaming seats, steering wheels, pedals, and monitors",
      details: [
        "Game titles: Gran Turismo, F1, Need for Speed, etc.",
        "PS5/PC-based, climate-controlled container room with LED lighting",
        "Can host esports competitions and private rentals"
      ],
      image: "/Arcade.png",
      color: "bg-blue-500",
      badge: "Digital Fun"
    },
    {
      title: "Snack Bar",
      description: "Compact outdoor bar serving delicious treats",
      details: [
        "Pizza, samosas, spring rolls, meat pies",
        "Ice cream and energy drinks",
        "Kitchen gear: fryer, oven, pizza warmer, cooler, freezer",
        "Seating for 20-30 with umbrella tents or shade sails"
      ],
      image: "/Snack Bar.png",
      color: "bg-yellow-500",
      badge: "Tasty Treats"
    }
  ];

  return (
    <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 sm:top-20 left-10 sm:left-20 w-24 h-24 sm:w-40 sm:h-40 bg-blue-300 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-10 sm:right-20 w-20 h-20 sm:w-32 sm:h-32 bg-indigo-300 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center mb-12 sm:mb-16 md:mb-20 text-gray-800 animate-slide-in-left">
          PARK <span className="gradient-text">ATTRACTIONS</span>
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className={`group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 cursor-pointer overflow-hidden animate-scale-in hover-lift`}
              style={{animationDelay: `${index * 0.2}s`}}
            >
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img 
                  src={feature.image} 
                  alt={feature.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              
              <CardHeader className="text-center pb-3 sm:pb-4 pt-4 sm:pt-6 px-4 sm:px-6">
                <Badge variant="secondary" className="mb-2 text-xs sm:text-sm">{feature.badge}</Badge>
                <CardTitle className="text-xl sm:text-2xl font-bold text-gray-800">{feature.title}</CardTitle>
                <p className="text-sm sm:text-base text-gray-600 font-medium">{feature.description}</p>
              </CardHeader>
              
              <CardContent className="pt-0 px-4 sm:px-6 pb-4 sm:pb-6">
                <ul className="space-y-1 sm:space-y-2">
                  {feature.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start text-xs sm:text-sm text-gray-600">
                      <span className="text-blue-500 mr-2 mt-1 flex-shrink-0">•</span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;