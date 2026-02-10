import { ArrowLeft, Filter, MapPin, Star, Lightbulb, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  image: string;
  badges: string[];
  available: string;
  nextSlot: string;
  distance: string;
  clinic: string;
  recommended?: boolean;
}

export function DoctorSelection() {
  const navigate = useNavigate();
  const [showSuggestion, setShowSuggestion] = useState(true);

  const doctors: Doctor[] = [
    {
      id: '1',
      name: 'Dr. Michael Rodriguez',
      specialty: 'General Practice',
      rating: 4.9,
      reviews: 234,
      image: 'https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwbWVkaWNhbHxlbnwxfHx8fDE3NzA1MzQ1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      badges: ['New patients', 'Bulk billing'],
      available: 'Available Today',
      nextSlot: 'Today 2:30 PM',
      distance: '2.3 km',
      clinic: 'Royal Clinic',
      recommended: true,
    },
    {
      id: '2',
      name: 'Dr. Sarah Thompson',
      specialty: 'General Practice',
      rating: 4.8,
      reviews: 189,
      image: 'https://images.unsplash.com/photo-1706565029539-d09af5896340?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzA0ODkxODh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      badges: ['New patients'],
      available: 'Available Tomorrow',
      nextSlot: 'Tomorrow 9:00 AM',
      distance: '1.8 km',
      clinic: 'Health Plus Medical',
    },
    {
      id: '3',
      name: 'Dr. James Chen',
      specialty: 'General Practice',
      rating: 4.7,
      reviews: 156,
      image: 'https://images.unsplash.com/photo-1762237798212-bcc000c00891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkb2N0b3IlMjBwb3J0cmFpdCUyMGhlYWRzaG90fGVufDF8fHx8MTc3MDUzNDU3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      badges: ['Bulk billing'],
      available: 'Available Today',
      nextSlot: 'Today 4:00 PM',
      distance: '3.5 km',
      clinic: 'City Medical Centre',
    },
  ];

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-[#F5F7FA] flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center bg-white border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A]">
          Choose Your Doctor
        </h2>
        <button className="p-2">
          <Filter className="w-5 h-5 text-[#14171A]" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* AI Suggestion Banner */}
        {showSuggestion && (
          <div className="mx-6 mt-4 mb-4">
            <Card className="bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 border-[#667eea]/30">
              <CardContent className="flex gap-3">
                <Lightbulb className="w-5 h-5 text-[#667eea] flex-shrink-0 mt-0.5" />
                <p className="flex-1 text-[14px] text-[#14171A]">
                  Based on your symptoms, <span className="font-semibold">Dr. Rodriguez</span> has expertise in chronic headaches
                </p>
                <button onClick={() => setShowSuggestion(false)} className="p-0.5 flex-shrink-0">
                  <X className="w-4 h-4 text-[#657786]" />
                </button>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Doctor Cards */}
        <div className="px-6 space-y-3 pb-6">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className={doctor.recommended ? 'border-[#667eea] border-2' : ''}>
              <CardContent className="flex gap-4">
                {/* Doctor Photo */}
                <div className="relative flex-shrink-0">
                  <ImageWithFallback
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div className="absolute bottom-0 right-0 w-4 h-4 bg-[#00C896] border-2 border-white rounded-full"></div>
                </div>

                {/* Doctor Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-[16px] font-semibold text-[#14171A] mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-[14px] text-[#657786] mb-2">
                    {doctor.specialty}
                  </p>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-[#F5A623] text-[#F5A623]" />
                    <span className="text-[14px] font-medium text-[#14171A]">
                      {doctor.rating}
                    </span>
                    <span className="text-[14px] text-[#657786]">
                      ({doctor.reviews} reviews)
                    </span>
                  </div>

                  {/* Badges */}
                  <div className="flex gap-2 mb-2 flex-wrap">
                    {doctor.badges.map((badge, i) => (
                      <Badge 
                        key={i} 
                        variant={badge.includes('Bulk') ? 'primary' : 'success'}
                        className="text-[11px]"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>

                  {/* Availability */}
                  <p className="text-[14px] text-[#00C896] font-medium mb-1">
                    {doctor.available}
                  </p>
                  <p className="text-[14px] font-semibold text-[#14171A] mb-2">
                    Next: {doctor.nextSlot}
                  </p>

                  {/* Location */}
                  <div className="flex items-center gap-1 text-[12px] text-[#657786]">
                    <MapPin className="w-3 h-3" />
                    <span>{doctor.distance} away • {doctor.clinic}</span>
                  </div>
                </div>
              </CardContent>

              {/* Action Buttons */}
              <div className="px-4 pb-4 flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="flex-1 text-[14px]"
                  onClick={() => {}}
                >
                  View Profile
                </Button>
                <Button 
                  variant={doctor.recommended ? 'secondary' : 'primary'}
                  size="sm"
                  className="flex-1 text-[14px]"
                  onClick={() => navigate('/time-selection')}
                >
                  Select
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {/* Show More Button */}
        <div className="px-6 pb-6 text-center">
          <button className="text-[14px] text-[#667eea] font-medium hover:underline">
            Show More Doctors
          </button>
        </div>
      </div>
    </div>
  );
}
