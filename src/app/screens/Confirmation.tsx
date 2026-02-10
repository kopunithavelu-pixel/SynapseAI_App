import { CheckCircle, Calendar, Clock, MapPin, User, Video } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useEffect, useState } from 'react';

export function Confirmation() {
  const navigate = useNavigate();
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    setTimeout(() => setShowAnimation(true), 100);
  }, []);

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-[#F5F7FA] flex flex-col relative overflow-hidden mx-auto">
      
      {/* Success Animation */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        {/* Checkmark */}
        <div className={`flex flex-col items-center mb-8 transition-all duration-500 ${showAnimation ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <div className="w-32 h-32 rounded-full bg-[#00C896]/10 flex items-center justify-center mb-6">
            <CheckCircle className="w-20 h-20 text-[#00C896]" strokeWidth={1.5} />
          </div>
          <h1 className="text-[28px] font-semibold text-[#14171A] mb-2 text-center">
            Appointment Confirmed!
          </h1>
          <p className="text-[16px] text-[#657786] text-center">
            We're looking forward to seeing you
          </p>
        </div>

        {/* Appointment Details Card */}
        <Card className="mb-6 shadow-lg">
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-[#667eea]" />
              <span className="text-[15px] text-[#14171A]">
                Today, February 8, 2026
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-[#667eea]" />
              <span className="text-[15px] text-[#14171A]">
                9:00 AM - 9:15 AM
              </span>
            </div>
            <div className="flex items-start gap-3">
              <User className="w-5 h-5 text-[#667eea] flex-shrink-0 mt-0.5" />
              <div className="flex items-center gap-2">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwbWVkaWNhbHxlbnwxfHx8fDE3NzA1MzQ1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Dr. Michael Rodriguez"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="text-[15px] text-[#14171A]">
                  Dr. Michael Rodriguez
                </span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-[#667eea]" />
              <span className="text-[15px] text-[#14171A]">
                Royal Clinic, 123 Health St
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Video className="w-5 h-5 text-[#667eea]" />
              <span className="text-[15px] text-[#14171A]">
                In-person consultation
              </span>
            </div>
          </CardContent>
        </Card>

        {/* What Happens Next */}
        <Card className="mb-6">
          <CardContent>
            <h3 className="text-[16px] font-semibold text-[#14171A] mb-4">
              What happens next?
            </h3>
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#00C896] flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-[14px] text-[#14171A] font-medium">
                    Your symptoms sent to Dr. Rodriguez
                  </p>
                  <p className="text-[12px] text-[#657786]">
                    Completed
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#667eea] flex items-center justify-center">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <div>
                  <p className="text-[14px] text-[#14171A] font-medium">
                    Doctor reviewing your case
                  </p>
                  <p className="text-[12px] text-[#657786]">
                    2 hours before appointment
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="flex-shrink-0 w-6 h-6 rounded-full border-2 border-[#E1E8ED] flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#E1E8ED]"></div>
                </div>
                <div>
                  <p className="text-[14px] text-[#14171A] font-medium">
                    Reminder sent
                  </p>
                  <p className="text-[12px] text-[#657786]">
                    1 hour before appointment
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 mb-6">
          <Button 
            size="lg" 
            className="w-full rounded-xl"
            onClick={() => {}}
          >
            <Calendar className="w-5 h-5 mr-2" />
            Add to Calendar
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="w-full rounded-xl"
            onClick={() => {}}
          >
            <MapPin className="w-5 h-5 mr-2" />
            Get Directions
          </Button>
          <button 
            className="w-full text-[14px] text-[#667eea] font-medium hover:underline"
            onClick={() => {}}
          >
            View Details
          </button>
        </div>

        {/* Success Message */}
        <Card className="bg-[#00C896]/5 border-[#00C896]/30">
          <CardContent>
            <p className="text-[14px] text-[#14171A] leading-relaxed">
              Dr. Rodriguez has received your health information and will be prepared for your visit.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom Button */}
      <div className="p-6 border-t border-[#E1E8ED] bg-white">
        <Button 
          size="lg" 
          variant="secondary"
          className="w-full rounded-xl"
          onClick={() => navigate('/')}
        >
          Back to Home
        </Button>
      </div>
    </div>
  );
}
