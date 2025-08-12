import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const InteractiveBooking: React.FC = () => {
  const [selectedActivity, setSelectedActivity] = useState('');
  const [participants, setParticipants] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const activities = [
    { value: 'go-kart', label: 'Go-Kart Racing', price: '$25' },
    { value: 'paintball', label: 'Tactical Combat', price: '$30' },
    { value: 'arcade', label: 'Virtual Racing', price: '$15' },
    { value: 'combo', label: 'All Activities Combo', price: '$60' }
  ];

  const handleBooking = () => {
    if (!selectedActivity || !participants || !name || !email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields to complete your booking.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Booking Confirmed! 🎉",
      description: `Your ${activities.find(a => a.value === selectedActivity)?.label} experience is booked for ${participants} participants!`,
    });

    // Reset form
    setSelectedActivity('');
    setParticipants('');
    setName('');
    setEmail('');
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-purple-600 to-blue-600">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-2xl">
            <CardHeader className="text-center px-4 sm:px-6 pt-6 pb-4">
              <CardTitle className="text-2xl sm:text-3xl font-bold text-gray-800">
                Book Your Adventure
              </CardTitle>
              <p className="text-gray-600 mt-2 text-sm sm:text-base">Ready for some fun? Let's get you booked!</p>
            </CardHeader>
            <CardContent className="space-y-4 sm:space-y-6 px-4 sm:px-6 pb-6">
              <div>
                <Label htmlFor="activity" className="text-sm sm:text-base">Choose Your Activity</Label>
                <Select value={selectedActivity} onValueChange={setSelectedActivity}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select an activity" />
                  </SelectTrigger>
                  <SelectContent>
                    {activities.map((activity) => (
                      <SelectItem key={activity.value} value={activity.value}>
                        {activity.label} - {activity.price}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="participants" className="text-sm sm:text-base">Number of Participants</Label>
                  <Input
                    id="participants"
                    type="number"
                    min="1"
                    max="20"
                    value={participants}
                    onChange={(e) => setParticipants(e.target.value)}
                    placeholder="How many people?"
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="name" className="text-sm sm:text-base">Your Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="mt-2"
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="email" className="text-sm sm:text-base">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="mt-2"
                />
              </div>

              <Button 
                onClick={handleBooking}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 sm:py-4 text-base sm:text-lg transform hover:scale-105 transition-all duration-300 mt-4"
              >
                BOOK NOW! 🚀
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default InteractiveBooking;