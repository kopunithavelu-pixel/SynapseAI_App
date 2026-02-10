import { ArrowLeft, Mic, Play, Pause, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { useState, useEffect } from 'react';

export function VoiceRecording() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [hasRecording, setHasRecording] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcription, setTranscription] = useState('');

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordingTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleRecord = () => {
    if (!isRecording) {
      setIsRecording(true);
      setRecordingTime(0);
    }
  };

  const handleStop = () => {
    setIsRecording(false);
    setHasRecording(true);
    setIsProcessing(true);
    
    // Simulate transcription processing
    setTimeout(() => {
      setIsProcessing(false);
      setTranscription("I've been experiencing headaches for about 3 weeks now. They usually start in the afternoon and get worse when I'm working on my computer. The pain is usually on both sides of my head and feels like a tight band around it.");
    }, 2000);
  };

  const handleDelete = () => {
    setHasRecording(false);
    setRecordingTime(0);
    setTranscription('');
  };

  if (isProcessing) {
    return (
      <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col items-center justify-center mx-auto">
        <div className="w-16 h-16 border-4 border-[#667eea] border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-[16px] text-[#657786]">Transcribing your message...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A] pr-8">
          Describe Your Symptoms
        </h2>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        
        {/* Instructions */}
        <div className="text-center mb-8">
          <h3 className="text-[18px] font-semibold text-[#14171A] mb-2">
            Describe your symptoms in your own words
          </h3>
          <p className="text-[14px] text-[#657786]">
            Your doctor will listen to this before your appointment
          </p>
        </div>

        {/* Record Button */}
        <div className="relative mb-6">
          <button
            onClick={handleRecord}
            disabled={isRecording || hasRecording}
            className={`w-40 h-40 rounded-full flex items-center justify-center transition-all ${
              isRecording
                ? 'bg-[#E24A4A] animate-pulse'
                : hasRecording
                ? 'bg-[#00C896]'
                : 'bg-[#E24A4A] hover:bg-[#d43838] active:scale-95'
            } disabled:cursor-not-allowed shadow-2xl`}
          >
            <Mic className="w-16 h-16 text-white" strokeWidth={1.5} />
          </button>
          {!isRecording && !hasRecording && (
            <p className="text-center text-[14px] text-[#657786] mt-4">
              Tap to Record
            </p>
          )}
        </div>

        {/* Timer */}
        <div className="text-[32px] font-semibold text-[#14171A] mb-6">
          {formatTime(recordingTime)}
        </div>

        {/* Waveform Visualization (when recording) */}
        {isRecording && (
          <div className="flex gap-1 items-center justify-center h-16 mb-8">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="w-1 bg-gradient-to-t from-[#667eea] to-[#764ba2] rounded-full animate-pulse"
                style={{
                  height: `${Math.random() * 60 + 10}px`,
                  animationDelay: `${i * 50}ms`,
                }}
              />
            ))}
          </div>
        )}

        {/* Control Buttons */}
        {isRecording && (
          <div className="flex gap-4">
            <button
              onClick={() => setIsRecording(false)}
              className="w-14 h-14 rounded-full bg-white border-2 border-[#E1E8ED] flex items-center justify-center hover:bg-[#F5F7FA] transition-colors"
            >
              <Pause className="w-6 h-6 text-[#14171A]" />
            </button>
            <button
              onClick={handleStop}
              className="w-14 h-14 rounded-full bg-white border-2 border-[#E1E8ED] flex items-center justify-center hover:bg-[#F5F7FA] transition-colors"
            >
              <div className="w-5 h-5 bg-[#E24A4A] rounded"></div>
            </button>
          </div>
        )}

        {/* Playback Controls */}
        {hasRecording && !isRecording && (
          <div className="w-full space-y-6">
            {/* Waveform Playback */}
            <div className="flex gap-1 items-center justify-center h-12">
              {[...Array(40)].map((_, i) => (
                <div
                  key={i}
                  className="w-1 bg-[#667eea] rounded-full"
                  style={{
                    height: `${Math.random() * 48}px`,
                  }}
                />
              ))}
            </div>

            {/* Play/Pause and Delete */}
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-14 h-14 rounded-full bg-[#667eea] flex items-center justify-center hover:bg-[#5568d3] transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white" />
                ) : (
                  <Play className="w-6 h-6 text-white" />
                )}
              </button>
              <button
                onClick={handleDelete}
                className="w-14 h-14 rounded-full bg-white border-2 border-[#E1E8ED] flex items-center justify-center hover:bg-[#F5F7FA] transition-colors"
              >
                <Trash2 className="w-5 h-5 text-[#E24A4A]" />
              </button>
            </div>

            {/* Transcription Preview */}
            {transcription && (
              <div className="bg-[#F5F7FA] rounded-lg p-4 mx-6">
                <p className="text-[12px] font-medium text-[#657786] mb-2">
                  Transcription (editable)
                </p>
                <textarea
                  value={transcription}
                  onChange={(e) => setTranscription(e.target.value)}
                  className="w-full bg-transparent text-[14px] text-[#14171A] resize-none focus:outline-none"
                  rows={4}
                />
              </div>
            )}
          </div>
        )}
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="p-6 border-t border-[#E1E8ED] bg-white space-y-3">
        {hasRecording ? (
          <>
            <Button 
              size="lg" 
              className="w-full rounded-xl"
              onClick={() => navigate('/review-summary')}
            >
              Add Recording
            </Button>
            <button
              onClick={() => navigate('/review-summary')}
              className="w-full text-[#667eea] text-[14px] font-medium hover:underline"
            >
              Skip for Now
            </button>
          </>
        ) : (
          <button
            onClick={() => navigate('/review-summary')}
            className="w-full text-[#667eea] text-[14px] font-medium hover:underline"
          >
            Skip for Now
          </button>
        )}
      </div>
    </div>
  );
}
