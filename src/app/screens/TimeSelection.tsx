import { ArrowLeft, Check, Video } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import * as Switch from '@radix-ui/react-switch';
import { useState } from 'react';

export function TimeSelection() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState('8');
  const [selectedTime, setSelectedTime] = useState('9:00 AM');
  const [isVideoConsult, setIsVideoConsult] = useState(false);

  const dates = [
    { day: 'Mon', date: '8', today: true },
    { day: 'Tue', date: '9' },
    { day: 'Wed', date: '10' },
    { day: 'Thu', date: '11' },
    { day: 'Fri', date: '12' },
    { day: 'Sat', date: '13' },
    { day: 'Sun', date: '14' },
  ];

  const timeSlots = {
    morning: ['9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM'],
    afternoon: ['2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM'],
    evening: ['5:00 PM', '5:30 PM', '6:00 PM'],
  };

  const unavailableSlots = ['9:30 AM', '10:00 AM', '3:00 PM'];

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-[#F5F7FA] flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center bg-white border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A] pr-8">
          Select Time
        </h2>
      </div>

      {/* Doctor Preview Card */}
      <div className="px-6 py-4 bg-white border-b border-[#E1E8ED]">
        <div className="flex items-center gap-3">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1615177393114-bd2917a4f74a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwZG9jdG9yJTIwcHJvZmVzc2lvbmFsJTIwbWVkaWNhbHxlbnwxfHx8fDE3NzA1MzQ1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Dr. Michael Rodriguez"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="text-[14px] font-semibold text-[#14171A]">
              Dr. Michael Rodriguez
            </h3>
            <p className="text-[12px] text-[#657786]">
              Next available: Today 2:30 PM
            </p>
          </div>
          <button className="text-[12px] text-[#667eea] font-medium hover:underline">
            Change Doctor
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
        
        {/* Date Selector */}
        <div>
          <h3 className="text-[14px] font-semibold text-[#14171A] mb-3">Select Date</h3>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {dates.map((date) => (
              <button
                key={date.date}
                onClick={() => setSelectedDate(date.date)}
                className={`flex-shrink-0 w-16 py-3 rounded-xl text-center transition-all ${
                  selectedDate === date.date
                    ? 'bg-[#667eea] text-white'
                    : 'bg-white text-[#14171A] border border-[#E1E8ED]'
                }`}
              >
                <div className="text-[12px] font-medium mb-1">{date.day}</div>
                <div className="text-[16px] font-semibold">{date.date}</div>
                {date.today && (
                  <div className="text-[10px] mt-1">Today</div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Time Slots */}
        <div className="space-y-4">
          {/* Morning */}
          <div>
            <h4 className="text-[14px] font-semibold text-[#657786] mb-3">Morning</h4>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.morning.map((time) => {
                const isUnavailable = unavailableSlots.includes(time);
                const isSelected = selectedTime === time;

                return (
                  <button
                    key={time}
                    onClick={() => !isUnavailable && setSelectedTime(time)}
                    disabled={isUnavailable}
                    className={`py-3 rounded-lg text-[14px] font-medium transition-all ${
                      isUnavailable
                        ? 'bg-[#F5F7FA] text-[#657786] line-through cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#667eea] text-white'
                        : 'bg-white text-[#14171A] border border-[#E1E8ED] hover:border-[#667eea]'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Afternoon */}
          <div>
            <h4 className="text-[14px] font-semibold text-[#657786] mb-3">Afternoon</h4>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.afternoon.map((time) => {
                const isUnavailable = unavailableSlots.includes(time);
                const isSelected = selectedTime === time;

                return (
                  <button
                    key={time}
                    onClick={() => !isUnavailable && setSelectedTime(time)}
                    disabled={isUnavailable}
                    className={`py-3 rounded-lg text-[14px] font-medium transition-all ${
                      isUnavailable
                        ? 'bg-[#F5F7FA] text-[#657786] line-through cursor-not-allowed'
                        : isSelected
                        ? 'bg-[#667eea] text-white'
                        : 'bg-white text-[#14171A] border border-[#E1E8ED] hover:border-[#667eea]'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Evening */}
          <div>
            <h4 className="text-[14px] font-semibold text-[#657786] mb-3">Evening</h4>
            <div className="grid grid-cols-3 gap-2">
              {timeSlots.evening.map((time) => {
                const isSelected = selectedTime === time;

                return (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 rounded-lg text-[14px] font-medium transition-all ${
                      isSelected
                        ? 'bg-[#667eea] text-white'
                        : 'bg-white text-[#14171A] border border-[#E1E8ED] hover:border-[#667eea]'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Selected Slot Info */}
        {selectedTime && (
          <Card className="bg-[#667eea]/5 border-[#667eea]/30">
            <CardContent>
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-[#667eea] flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-[14px] font-semibold text-[#14171A] mb-1">
                    Selected: Today, {selectedTime}
                  </p>
                  <p className="text-[12px] text-[#657786] mb-2">
                    Your information will be sent to Dr. Rodriguez
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="success" className="text-[11px]">Symptoms ✓</Badge>
                    <Badge variant="success" className="text-[11px]">Medical history ✓</Badge>
                    <Badge variant="success" className="text-[11px]">Voice memo ✓</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Appointment Type */}
        <div>
          <Card>
            <CardContent className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Video className="w-5 h-5 text-[#667eea]" />
                <div>
                  <p className="text-[14px] font-medium text-[#14171A]">
                    Video Consultation
                  </p>
                  <p className="text-[12px] text-[#657786]">
                    Meet from home
                  </p>
                </div>
              </div>
              <Switch.Root
                checked={isVideoConsult}
                onCheckedChange={setIsVideoConsult}
                className="w-11 h-6 bg-[#E1E8ED] rounded-full relative data-[state=checked]:bg-[#4A90E2] transition-colors"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
              </Switch.Root>
            </CardContent>
          </Card>
        </div>

        <div className="text-[12px] text-[#657786] text-center">
          15 minute appointment
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="p-6 border-t border-[#E1E8ED] bg-white">
        <Button 
          size="lg" 
          className="w-full rounded-xl"
          onClick={() => navigate('/confirmation')}
        >
          Confirm Appointment
        </Button>
      </div>
    </div>
  );
}
