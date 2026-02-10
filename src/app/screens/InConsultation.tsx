import { ArrowLeft, Mic, Pill, TestTube, FileText, MoreHorizontal, Play, ChevronRight, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Input, TextArea } from '../components/Input';
import { useState } from 'react';

export function InConsultation() {
  const navigate = useNavigate();
  const [consultTime, setConsultTime] = useState('12:34');
  const [vitals, setVitals] = useState({
    bp1: '118',
    bp2: '76',
    hr: '72',
    temp: '36.8',
    weight: '68'
  });
  const [notes, setNotes] = useState('');
  const [showBrief, setShowBrief] = useState(false);

  return (
    <div className="w-full h-full bg-white flex flex-col">
      
      {/* Minimal Header */}
      <div className="px-8 py-4 border-b border-[#E1E8ED] flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-lg flex items-center justify-center">
            <span className="text-white text-[14px] font-bold">S</span>
          </div>
          <span className="text-[14px] text-[#657786]">Sarah Chen, 45 • Today: Recurring Headaches</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-[14px] text-[#657786]">Consultation duration: {consultTime}</span>
          <button 
            onClick={() => setShowBrief(!showBrief)}
            className="px-3 py-1.5 bg-[#667eea]/10 text-[#667eea] rounded-lg text-[13px] font-medium hover:bg-[#667eea]/20 transition-colors"
          >
            {showBrief ? 'Hide' : 'Show'} Brief
          </button>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Main Consultation Area */}
        <div className="flex-1 flex flex-col overflow-y-auto p-8">
          {/* Patient Welcome */}
          <div className="max-w-3xl mx-auto w-full space-y-6">
            <div className="text-center mb-8">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                alt="Sarah Chen"
                className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
              />
              <h1 className="text-[32px] font-medium text-[#14171A] mb-1">Sarah Chen, 45</h1>
              <p className="text-[20px] text-[#657786]">Welcome!</p>
              <p className="text-[18px] text-[#667eea] mt-2">Today: Recurring Headaches</p>
            </div>

            {/* Vitals Entry */}
            <Card>
              <CardContent>
                <h2 className="text-[18px] font-semibold text-[#14171A] mb-4">Today's Vitals</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[14px] text-[#657786] mb-2">Blood Pressure (mmHg)</label>
                    <div className="flex gap-2 items-center">
                      <Input 
                        value={vitals.bp1} 
                        onChange={(e) => setVitals({...vitals, bp1: e.target.value})}
                        className="text-center"
                      />
                      <span className="text-[#657786]">/</span>
                      <Input 
                        value={vitals.bp2} 
                        onChange={(e) => setVitals({...vitals, bp2: e.target.value})}
                        className="text-center"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[14px] text-[#657786] mb-2">Heart Rate (bpm)</label>
                    <Input 
                      value={vitals.hr} 
                      onChange={(e) => setVitals({...vitals, hr: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] text-[#657786] mb-2">Temperature (°C)</label>
                    <Input 
                      value={vitals.temp} 
                      onChange={(e) => setVitals({...vitals, temp: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-[14px] text-[#657786] mb-2">Weight (kg)</label>
                    <Input 
                      value={vitals.weight} 
                      onChange={(e) => setVitals({...vitals, weight: e.target.value})}
                    />
                  </div>
                </div>
                <div className="mt-2 text-[12px] text-[#00C896] flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00C896]"></div>
                  Saving...
                </div>
              </CardContent>
            </Card>

            {/* Clinical Notes */}
            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-[18px] font-semibold text-[#14171A]">Consultation Notes</h2>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-[#667eea]/10 text-[#667eea] rounded-lg text-[13px] font-medium hover:bg-[#667eea]/20 transition-colors">
                    <Mic className="w-4 h-4" />
                    Speak to record
                  </button>
                </div>
                <TextArea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={8}
                  placeholder="Physical examination reveals no neurological deficits. Patient alert and oriented..."
                  className="font-mono text-[14px]"
                />
                <div className="mt-2 text-[12px] text-[#00C896] flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00C896]"></div>
                  Saved ✓
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="flex gap-3">
              <button 
                onClick={() => navigate('/prescription')}
                className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E1E8ED] transition-colors"
              >
                <Pill className="w-5 h-5 text-[#667eea]" />
                <span className="text-[15px] font-medium text-[#14171A]">Prescribe</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E1E8ED] transition-colors">
                <TestTube className="w-5 h-5 text-[#667eea]" />
                <span className="text-[15px] font-medium text-[#14171A]">Order Tests</span>
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E1E8ED] transition-colors">
                <FileText className="w-5 h-5 text-[#667eea]" />
                <span className="text-[15px] font-medium text-[#14171A]">Documents</span>
              </button>
              <button className="flex items-center justify-center gap-2 px-4 py-4 bg-[#F5F7FA] rounded-lg hover:bg-[#E1E8ED] transition-colors">
                <MoreHorizontal className="w-5 h-5 text-[#657786]" />
              </button>
            </div>

            {/* Complete Consultation */}
            <div className="pt-4">
              <Button 
                size="lg" 
                className="w-full"
                onClick={() => navigate('/consultation-summary')}
              >
                Complete Consultation
              </Button>
            </div>
          </div>
        </div>

        {/* Collapsible AI Brief Sidebar */}
        {showBrief && (
          <div className="w-96 border-l border-[#E1E8ED] bg-[#F5F7FA] overflow-y-auto p-6">
            <h3 className="text-[16px] font-semibold text-[#14171A] mb-4">AI Clinical Gist</h3>
            
            <div className="space-y-4">
              {/* Key Points */}
              <Card className="bg-white">
                <CardContent>
                  <p className="text-[14px] text-[#14171A] leading-relaxed">
                    <strong>Chief Complaint:</strong> Recurring tension headaches, 3 weeks, severity 7/10
                  </p>
                </CardContent>
              </Card>

              {/* Triggers */}
              <Card className="bg-white">
                <CardContent>
                  <p className="text-[13px] font-medium text-[#657786] mb-2">TRIGGERS</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary">Stress</Badge>
                    <Badge variant="secondary">Sleep deprivation</Badge>
                    <Badge variant="secondary">Screen time</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Voice Memo */}
              <Card className="bg-white">
                <CardContent>
                  <p className="text-[13px] font-medium text-[#657786] mb-3">PATIENT VOICE MEMO</p>
                  <div className="flex items-center gap-2">
                    <button className="w-8 h-8 rounded-full bg-[#667eea] flex items-center justify-center">
                      <Play className="w-4 h-4 text-white" />
                    </button>
                    <div className="flex-1 flex gap-0.5 items-center h-4">
                      {[...Array(20)].map((_, i) => (
                        <div
                          key={i}
                          className="flex-1 bg-[#667eea]/30 rounded-full"
                          style={{ height: `${Math.random() * 16}px` }}
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-[#657786]">0:47</span>
                  </div>
                </CardContent>
              </Card>

              {/* AI Suggestions */}
              <Card className="bg-[#4A90E2]/5 border-[#4A90E2]/30">
                <CardContent>
                  <p className="text-[13px] font-medium text-[#4A90E2] mb-3">AI SUGGESTIONS</p>
                  <div className="space-y-2 text-[13px] text-[#14171A]">
                    <p>• Neurological examination</p>
                    <p>• Vision assessment</p>
                    <p>• Sleep pattern review</p>
                  </div>
                  <button className="mt-3 text-[12px] text-[#4A90E2] hover:underline">
                    View all →
                  </button>
                </CardContent>
              </Card>

              {/* Allergy Warning */}
              <Card className="bg-[#E24A4A]/5 border-[#E24A4A]/30">
                <CardContent className="flex gap-2">
                  <AlertTriangle className="w-4 h-4 text-[#E24A4A] flex-shrink-0 mt-0.5" />
                  <p className="text-[13px] text-[#E24A4A]">
                    <strong>Allergy:</strong> Penicillin
                  </p>
                </CardContent>
              </Card>

              <button 
                className="w-full text-[13px] text-[#667eea] hover:underline flex items-center justify-center gap-1"
                onClick={() => navigate('/patient-brief')}
              >
                Full Brief
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
