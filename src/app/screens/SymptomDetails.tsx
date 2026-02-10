import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { TextArea } from '../components/Input';
import * as Slider from '@radix-ui/react-slider';
import { useState } from 'react';

export function SymptomDetails() {
  const navigate = useNavigate();
  const [painLevel, setPainLevel] = useState([7]);
  const [frequency, setFrequency] = useState('Daily');
  const [duration, setDuration] = useState('2-4 hours');
  const [triggers, setTriggers] = useState<string[]>(['Stress', 'Lack of sleep', 'Screen time']);
  const [notes, setNotes] = useState('');

  const painEmojis = ['😌', '😌', '😐', '😐', '😟', '😟', '😣', '😣', '😖', '😖'];
  const frequencyOptions = ['Daily', 'Few times/week', 'Weekly', 'Occasional'];
  const triggerOptions = ['Stress', 'Lack of sleep', 'Screen time', 'Weather', 'Food', 'Not sure'];

  const toggleTrigger = (trigger: string) => {
    setTriggers(prev =>
      prev.includes(trigger)
        ? prev.filter(t => t !== trigger)
        : [...prev, trigger]
    );
  };

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A]">
          About Your Headaches
        </h2>
        <div className="w-8"></div>
      </div>

      {/* Progress Indicator */}
      <div className="px-6 py-4 bg-[#F5F7FA]">
        <p className="text-[12px] text-[#657786] text-center mb-2">Step 2 of 4</p>
        <div className="flex gap-2">
          <div className="flex-1 h-1.5 rounded-full bg-[#667eea]"></div>
          <div className="flex-1 h-1.5 rounded-full bg-[#667eea]"></div>
          <div className="flex-1 h-1.5 rounded-full bg-[#E1E8ED]"></div>
          <div className="flex-1 h-1.5 rounded-full bg-[#E1E8ED]"></div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
        
        {/* Pain Level */}
        <div>
          <label className="block text-[16px] font-semibold text-[#14171A] mb-4">
            Pain Level
          </label>
          <div className="text-center mb-4">
            <span className="text-[48px] text-[#667eea] font-bold">{painLevel[0]}</span>
          </div>
          <Slider.Root
            value={painLevel}
            onValueChange={setPainLevel}
            max={10}
            min={1}
            step={1}
            className="relative flex items-center select-none touch-none w-full h-5"
          >
            <Slider.Track className="bg-[#E1E8ED] relative grow rounded-full h-2">
              <Slider.Range className="absolute bg-gradient-to-r from-[#00C896] via-[#F5A623] to-[#E24A4A] rounded-full h-full" />
            </Slider.Track>
            <Slider.Thumb className="block w-6 h-6 bg-white border-2 border-[#667eea] rounded-full shadow-lg hover:bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#667eea] focus:ring-offset-2" />
          </Slider.Root>
          <div className="flex justify-between mt-2">
            {painEmojis.map((emoji, i) => (
              <span key={i} className={`text-lg ${painLevel[0] === i + 1 ? 'scale-125' : 'opacity-40'} transition-all`}>
                {emoji}
              </span>
            ))}
          </div>
        </div>

        {/* Frequency */}
        <div>
          <label className="block text-[16px] font-semibold text-[#14171A] mb-3">
            How often?
          </label>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {frequencyOptions.map((option) => (
              <button
                key={option}
                onClick={() => setFrequency(option)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-[14px] font-medium transition-all ${
                  frequency === option
                    ? 'bg-[#667eea] text-white'
                    : 'bg-[#F5F7FA] text-[#657786] border border-[#E1E8ED]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-[16px] font-semibold text-[#14171A] mb-3">
            How long does each episode last?
          </label>
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg text-[15px] focus:outline-none focus:ring-2 focus:ring-[#667eea]"
          >
            <option>Less than 1 hour</option>
            <option>1-2 hours</option>
            <option>2-4 hours</option>
            <option>4-8 hours</option>
            <option>More than 8 hours</option>
          </select>
        </div>

        {/* Triggers */}
        <div>
          <label className="block text-[16px] font-semibold text-[#14171A] mb-3">
            What seems to trigger them?
          </label>
          <div className="flex flex-wrap gap-2">
            {triggerOptions.map((trigger) => (
              <button
                key={trigger}
                onClick={() => toggleTrigger(trigger)}
                className={`px-4 py-2 rounded-full text-[14px] font-medium transition-all ${
                  triggers.includes(trigger)
                    ? 'bg-[#667eea] text-white'
                    : 'bg-[#F5F7FA] text-[#657786] border border-[#E1E8ED]'
                }`}
              >
                {trigger}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-[16px] font-semibold text-[#14171A] mb-3">
            Anything else we should know?
          </label>
          <TextArea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={4}
            maxLength={500}
            placeholder="Describe any other symptoms or details..."
          />
          <div className="text-right mt-1">
            <span className="text-[12px] text-[#657786]">{notes.length}/500</span>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="p-6 border-t border-[#E1E8ED] bg-white">
        <Button 
          size="lg" 
          className="w-full rounded-xl"
          onClick={() => navigate('/voice-recording')}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
