import { CheckCircle, Edit, Download, Printer, Send, Clock, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import * as Switch from '@radix-ui/react-switch';
import { useState } from 'react';

export function ConsultationSummary() {
  const navigate = useNavigate();
  const [autoSend, setAutoSend] = useState({
    patient: true,
    healthRecord: true,
    specialist: false,
    pms: true,
  });

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col">
      
      {/* Header */}
      <div className="bg-white border-b border-[#E1E8ED] px-8 py-6">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-[28px] font-bold text-[#14171A]">Consultation Summary - Review & Approve</h1>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#00C896]" />
            <span className="text-[14px] text-[#657786]">Generated automatically at 2:42 PM</span>
          </div>
        </div>

        {/* Time Comparison Banner */}
        <div className="bg-gradient-to-r from-[#00C896]/10 to-[#667eea]/10 rounded-lg p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-center">
              <p className="text-[#E24A4A] text-[13px] line-through">Traditional: 8-10 min</p>
            </div>
            <div className="text-[24px] text-[#657786]">→</div>
            <div className="text-center">
              <p className="text-[#00C896] text-[20px] font-bold">47 seconds</p>
              <p className="text-[#657786] text-[12px]">Your Review Time</p>
            </div>
          </div>
          <Badge variant="success" className="text-[14px] px-4 py-2">
            <TrendingUp className="w-4 h-4 mr-1" />
            ~9 minutes saved
          </Badge>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="grid grid-cols-3 gap-6">
            
            {/* Left Column - SOAP Notes */}
            <div className="col-span-2 space-y-6">
              
              {/* Subjective */}
              <Card>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[18px] font-semibold text-[#14171A]">Subjective</h2>
                      <Badge variant="secondary" className="text-[11px]">AI Generated</Badge>
                    </div>
                    <button className="p-2 hover:bg-[#F5F7FA] rounded-lg transition-colors">
                      <Edit className="w-4 h-4 text-[#667eea]" />
                    </button>
                  </div>
                  <p className="text-[15px] text-[#14171A] leading-relaxed">
                    Patient presents with a 3-week history of recurring tension-type headaches, severity 7/10. Episodes occur daily, lasting 2-4 hours. Patient reports triggers include work-related stress, inadequate sleep, and prolonged screen exposure. Headaches significantly impact work concentration. No associated symptoms of nausea, photophobia, or aura. No recent head trauma.
                  </p>
                  <div className="mt-3 text-[13px] text-[#657786]">78 words</div>
                </CardContent>
              </Card>

              {/* Objective */}
              <Card>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[18px] font-semibold text-[#14171A]">Objective</h2>
                      <Badge variant="secondary" className="text-[11px]">AI Generated</Badge>
                    </div>
                    <button className="p-2 hover:bg-[#F5F7FA] rounded-lg transition-colors">
                      <Edit className="w-4 h-4 text-[#667eea]" />
                    </button>
                  </div>
                  <div className="space-y-3 text-[15px] text-[#14171A]">
                    <div>
                      <p className="font-semibold mb-1">Vital Signs:</p>
                      <p>BP: 118/76 mmHg, HR: 72 bpm, Temp: 36.8°C, Weight: 68 kg</p>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Physical Examination:</p>
                      <p>Neurological exam unremarkable. Cranial nerves II-XII intact. No focal deficits. Neck supple, no meningismus. Fundoscopic exam normal.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Assessment */}
              <Card>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[18px] font-semibold text-[#14171A]">Assessment</h2>
                      <Badge variant="secondary" className="text-[11px]">AI Generated</Badge>
                    </div>
                    <button className="p-2 hover:bg-[#F5F7FA] rounded-lg transition-colors">
                      <Edit className="w-4 h-4 text-[#667eea]" />
                    </button>
                  </div>
                  <div className="space-y-3 text-[15px] text-[#14171A]">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <p className="font-semibold">Primary Diagnosis:</p>
                        <select className="px-2 py-1 bg-[#F5F7FA] border border-[#E1E8ED] rounded text-[14px]">
                          <option>Tension-type headache (ICD-10: G44.209)</option>
                          <option>Migraine (G43.909)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold mb-1">Differential Diagnoses:</p>
                      <ul className="space-y-1 ml-4">
                        <li>• Migraine headache (less likely, no typical features)</li>
                        <li>• Medication overuse headache (ruled out, no analgesic use)</li>
                        <li>• Cervicogenic headache (consider if no improvement)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Plan */}
              <Card>
                <CardContent>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <h2 className="text-[18px] font-semibold text-[#14171A]">Plan</h2>
                      <Badge variant="secondary" className="text-[11px]">AI Generated</Badge>
                    </div>
                    <button className="p-2 hover:bg-[#F5F7FA] rounded-lg transition-colors">
                      <Edit className="w-4 h-4 text-[#667eea]" />
                    </button>
                  </div>
                  <div className="space-y-4 text-[15px] text-[#14171A]">
                    <div>
                      <p className="font-semibold mb-2">Medications:</p>
                      <p>• Ibuprofen 400mg PO twice daily with food for 14 days (28 tablets, 2 repeats)</p>
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Patient Education:</p>
                      <ul className="space-y-1">
                        <li>• Stress management techniques discussed</li>
                        <li>• Sleep hygiene recommendations provided</li>
                        <li>• Screen time reduction strategies</li>
                        <li>• Ergonomic workspace assessment recommended</li>
                      </ul>
                    </div>
                    <div>
                      <p className="font-semibold mb-2">Follow-up:</p>
                      <ul className="space-y-1">
                        <li>• Return in 2 weeks if symptoms persist or worsen</li>
                        <li>• Consider referral to neurologist if no improvement</li>
                        <li>• Vision assessment recommended (optometrist referral provided)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Sidebar */}
            <div className="space-y-6">
              
              {/* Auto-send Options */}
              <Card>
                <CardContent>
                  <h3 className="text-[16px] font-semibold text-[#14171A] mb-4">Document Actions</h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between">
                      <span className="text-[14px] text-[#14171A]">Send to patient's app</span>
                      <Switch.Root
                        checked={autoSend.patient}
                        onCheckedChange={(checked) => setAutoSend({...autoSend, patient: checked})}
                        className="w-11 h-6 bg-[#E1E8ED] rounded-full relative data-[state=checked]:bg-[#4A90E2] transition-colors"
                      >
                        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
                      </Switch.Root>
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-[14px] text-[#14171A]">Update My Health Record</span>
                      <Switch.Root
                        checked={autoSend.healthRecord}
                        onCheckedChange={(checked) => setAutoSend({...autoSend, healthRecord: checked})}
                        className="w-11 h-6 bg-[#E1E8ED] rounded-full relative data-[state=checked]:bg-[#4A90E2] transition-colors"
                      >
                        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
                      </Switch.Root>
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-[14px] text-[#14171A]">Send to specialist</span>
                      <Switch.Root
                        checked={autoSend.specialist}
                        onCheckedChange={(checked) => setAutoSend({...autoSend, specialist: checked})}
                        className="w-11 h-6 bg-[#E1E8ED] rounded-full relative data-[state=checked]:bg-[#4A90E2] transition-colors"
                      >
                        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
                      </Switch.Root>
                    </label>
                    <label className="flex items-center justify-between">
                      <span className="text-[14px] text-[#14171A]">Update practice system</span>
                      <Switch.Root
                        checked={autoSend.pms}
                        onCheckedChange={(checked) => setAutoSend({...autoSend, pms: checked})}
                        className="w-11 h-6 bg-[#E1E8ED] rounded-full relative data-[state=checked]:bg-[#4A90E2] transition-colors"
                      >
                        <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
                      </Switch.Root>
                    </label>
                  </div>
                </CardContent>
              </Card>

              {/* Billing Codes */}
              <Card>
                <CardContent>
                  <h3 className="text-[16px] font-semibold text-[#14171A] mb-4">Billing Codes</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[14px] font-medium text-[#14171A]">Item 23</p>
                        <p className="text-[12px] text-[#657786]">Standard consultation</p>
                      </div>
                      <Badge variant="success">Selected</Badge>
                    </div>
                    <div className="pt-2 border-t border-[#E1E8ED]">
                      <p className="text-[13px] text-[#657786] mb-1">Medicare rebate</p>
                      <p className="text-[18px] font-bold text-[#00C896]">$42.85</p>
                    </div>
                    <button className="text-[13px] text-[#667eea] hover:underline">
                      Adjust billing codes
                    </button>
                  </div>
                </CardContent>
              </Card>

              {/* Templates */}
              <Card>
                <CardContent>
                  <h3 className="text-[16px] font-semibold text-[#14171A] mb-4">Templates</h3>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start text-[13px]">
                      Save as template
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start text-[13px]">
                      Load from template
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Auto-save Indicator */}
              <div className="bg-[#00C896]/10 rounded-lg p-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-[#00C896]" />
                <span className="text-[13px] text-[#00C896] font-medium">All changes saved ✓</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="bg-white border-t border-[#E1E8ED] px-8 py-4 flex items-center justify-between">
        <div className="flex gap-2">
          <Button variant="outline">Continue Editing</Button>
          <Button variant="outline">Review Later</Button>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Printer className="w-4 h-4 mr-2" />
            Print
          </Button>
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export PDF
          </Button>
          <Button 
            size="lg"
            onClick={() => navigate('/analytics')}
          >
            <Send className="w-4 h-4 mr-2" />
            Approve & Send to Patient
          </Button>
        </div>
      </div>
    </div>
  );
}
