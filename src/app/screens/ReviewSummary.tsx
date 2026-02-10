import { ArrowLeft, User, FileText, Heart, BookOpen, Mic, Edit, Play } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent, CardHeader } from '../components/Card';
import { Badge } from '../components/Badge';

export function ReviewSummary() {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-[#F5F7FA] flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center bg-white border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A]">
          Review Your Information
        </h2>
        <button className="p-2">
          <Edit className="w-5 h-5 text-[#667eea]" />
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        
        {/* Personal Details Card */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#4A90E2]/10 flex items-center justify-center">
                <User className="w-5 h-5 text-[#4A90E2]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#14171A]">
                Personal Information
              </h3>
            </div>
            <button className="p-2">
              <Edit className="w-4 h-4 text-[#667eea]" />
            </button>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[14px] text-[#657786]">Name:</span>
              <span className="text-[14px] font-medium text-[#14171A]">Sarah Chen</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[14px] text-[#657786]">DOB:</span>
              <span className="text-[14px] font-medium text-[#14171A]">15/03/1979 (45 years)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[14px] text-[#657786]">Medicare:</span>
              <span className="text-[14px] font-medium text-[#14171A]">2756 •••• •••• 1</span>
            </div>
          </CardContent>
        </Card>

        {/* Chief Complaint Card */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#667eea]/10 flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#667eea]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#14171A]">
                Chief Complaint
              </h3>
            </div>
            <button className="p-2">
              <Edit className="w-4 h-4 text-[#667eea]" />
            </button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <p className="text-[18px] font-medium text-[#14171A]">
                Recurring Headaches
              </p>
              <div className="flex items-center gap-2">
                <Badge variant="secondary">3 weeks</Badge>
                <div className="flex-1 h-2 bg-[#E1E8ED] rounded-full overflow-hidden">
                  <div className="h-full w-[70%] bg-gradient-to-r from-[#F5A623] to-[#E24A4A] rounded-full"></div>
                </div>
                <span className="text-[14px] font-semibold text-[#E24A4A]">7/10</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Symptoms Card */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#00C896]/10 flex items-center justify-center">
                <Heart className="w-5 h-5 text-[#00C896]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#14171A]">
                Symptoms Summary
              </h3>
            </div>
            <button className="p-2">
              <Edit className="w-4 h-4 text-[#667eea]" />
            </button>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-[14px] text-[#14171A]">•</span>
                <span className="text-[14px] text-[#14171A]">Pain level: 7/10</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[14px] text-[#14171A]">•</span>
                <span className="text-[14px] text-[#14171A]">Frequency: Daily</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[14px] text-[#14171A]">•</span>
                <span className="text-[14px] text-[#14171A]">Duration: 2-4 hours per episode</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[14px] text-[#14171A]">•</span>
                <span className="text-[14px] text-[#14171A]">Triggers: Stress, lack of sleep, screen time</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Medical History Card */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#F5A623]/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#F5A623]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#14171A]">
                Medical History
              </h3>
            </div>
            <button className="p-2">
              <Edit className="w-4 h-4 text-[#667eea]" />
            </button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="success">Connected to My Health Record ✓</Badge>
              </div>
              <div className="space-y-2 text-[14px] text-[#14171A]">
                <p>• Recent medications: None</p>
                <p>• Allergies: Penicillin</p>
              </div>
              <button className="text-[14px] text-[#667eea] hover:underline">
                Tap to view full history
              </button>
            </div>
          </CardContent>
        </Card>

        {/* Voice Recording Card */}
        <Card>
          <CardHeader className="flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#667eea]/10 flex items-center justify-center">
                <Mic className="w-5 h-5 text-[#667eea]" />
              </div>
              <h3 className="text-[16px] font-semibold text-[#14171A]">
                Voice Message
              </h3>
            </div>
            <button className="p-2">
              <Edit className="w-4 h-4 text-[#667eea]" />
            </button>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <button className="w-10 h-10 rounded-full bg-[#667eea] flex items-center justify-center">
                <Play className="w-5 h-5 text-white" />
              </button>
              <div className="flex-1 flex gap-0.5 items-center h-8">
                {[...Array(30)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-[#667eea] rounded-full"
                    style={{
                      height: `${Math.random() * 32}px`,
                    }}
                  />
                ))}
              </div>
              <span className="text-[14px] font-medium text-[#657786]">0:47</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="p-6 border-t border-[#E1E8ED] bg-white flex gap-3">
        <Button 
          variant="outline"
          size="lg" 
          className="flex-1 rounded-xl"
          onClick={() => {}}
        >
          Save as Draft
        </Button>
        <Button 
          size="lg" 
          className="flex-1 rounded-xl"
          onClick={() => navigate('/doctor-selection')}
        >
          Book Appointment
        </Button>
      </div>
    </div>
  );
}
