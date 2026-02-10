import { X, CheckCircle, AlertTriangle, Send } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { Input } from '../components/Input';
import { useState } from 'react';

export function Prescription() {
  const navigate = useNavigate();
  const [medication, setMedication] = useState('Ibuprofen');
  const [strength, setStrength] = useState('400mg');
  const [frequency, setFrequency] = useState('Twice daily');
  const [duration, setDuration] = useState('14');
  const [quantity, setQuantity] = useState('28');
  const [repeats, setRepeats] = useState('2');

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-8">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#E1E8ED] flex items-center justify-between">
          <h2 className="text-[24px] font-semibold text-[#14171A]">New Prescription</h2>
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-[#F5F7FA] rounded-lg transition-colors">
            <X className="w-5 h-5 text-[#657786]" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6 grid grid-cols-3 gap-6">
            
            {/* Left Column - Form */}
            <div className="col-span-2 space-y-6">
              
              {/* Medication Search */}
              <div>
                <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                  Medication
                </label>
                <input
                  type="text"
                  value={medication}
                  onChange={(e) => setMedication(e.target.value)}
                  placeholder="Search medication..."
                  className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#667eea]"
                />
                {medication && (
                  <div className="mt-2 bg-white border border-[#E1E8ED] rounded-lg divide-y divide-[#E1E8ED]">
                    <button className="w-full px-4 py-3 text-left hover:bg-[#F5F7FA] transition-colors">
                      <p className="text-[15px] font-medium text-[#14171A]">Ibuprofen 400mg tablets</p>
                      <p className="text-[13px] text-[#657786]">Generic • Recommended</p>
                    </button>
                    <button className="w-full px-4 py-3 text-left hover:bg-[#F5F7FA] transition-colors">
                      <p className="text-[15px] font-medium text-[#14171A]">Ibuprofen 200mg tablets</p>
                      <p className="text-[13px] text-[#657786]">Generic</p>
                    </button>
                  </div>
                )}
              </div>

              {/* Dosage Details */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                    Strength
                  </label>
                  <select
                    value={strength}
                    onChange={(e) => setStrength(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#667eea]"
                  >
                    <option>200mg</option>
                    <option>400mg</option>
                    <option>600mg</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                    Frequency
                  </label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value)}
                    className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#667eea]"
                  >
                    <option>Once daily</option>
                    <option>Twice daily</option>
                    <option>Three times daily</option>
                    <option>Four times daily</option>
                    <option>As needed</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                    Duration (days)
                  </label>
                  <Input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                    Quantity (tablets)
                  </label>
                  <Input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                    Repeats
                  </label>
                  <Input
                    type="number"
                    value={repeats}
                    onChange={(e) => setRepeats(e.target.value)}
                  />
                </div>
              </div>

              {/* Instructions */}
              <div>
                <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                  Instructions
                </label>
                <textarea
                  rows={3}
                  defaultValue="Take with food. May cause drowsiness. Do not exceed 1200mg per day."
                  className="w-full px-4 py-3 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#667eea] resize-none"
                />
              </div>

              {/* Safety Checks */}
              <div className="space-y-3">
                <h3 className="text-[16px] font-semibold text-[#14171A]">Safety Checks</h3>
                
                <Card className="bg-[#00C896]/5 border-[#00C896]/30">
                  <CardContent className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-[14px] font-medium text-[#14171A]">
                        No drug interactions found ✓
                      </p>
                      <p className="text-[13px] text-[#657786]">
                        No interactions with patient's current medications
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#00C896]/5 border-[#00C896]/30">
                  <CardContent className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-[14px] font-medium text-[#14171A]">
                        Allergy check passed ✓
                      </p>
                      <p className="text-[13px] text-[#657786]">
                        Patient allergies: Penicillin (not affected)
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-[#F5F7FA] border-[#E1E8ED]">
                  <CardContent className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-[#00C896] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-[14px] font-medium text-[#14171A]">
                        No contraindications detected ✓
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Delivery */}
              <div>
                <label className="block text-[14px] font-medium text-[#14171A] mb-3">
                  Delivery Method
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-4 bg-[#F5F7FA] rounded-lg border-2 border-[#667eea] cursor-pointer">
                    <input type="radio" name="delivery" defaultChecked className="w-4 h-4 text-[#667eea]" />
                    <div className="flex-1">
                      <p className="text-[15px] font-medium text-[#14171A]">Send to patient's pharmacy</p>
                      <p className="text-[13px] text-[#657786]">HealthPlus Pharmacy, 123 Main St</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-4 bg-[#F5F7FA] rounded-lg border-2 border-[#E1E8ED] cursor-pointer hover:border-[#667eea]/50 transition-colors">
                    <input type="radio" name="delivery" className="w-4 h-4 text-[#667eea]" />
                    <div className="flex-1">
                      <p className="text-[15px] font-medium text-[#14171A]">Patient will collect physical prescription</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Right Column - Preview */}
            <div>
              <Card className="sticky top-0">
                <CardContent>
                  <h3 className="text-[16px] font-semibold text-[#14171A] mb-4">Prescription Preview</h3>
                  <div className="space-y-3 text-[13px]">
                    <div className="pb-3 border-b border-[#E1E8ED]">
                      <p className="text-[#657786]">PATIENT</p>
                      <p className="font-medium text-[#14171A]">Sarah Chen</p>
                      <p className="text-[#657786]">DOB: 15/03/1979</p>
                      <p className="text-[#657786]">Medicare: 2756 •••• •••• 1</p>
                    </div>
                    <div className="pb-3 border-b border-[#E1E8ED]">
                      <p className="text-[#657786]">MEDICATION</p>
                      <p className="font-medium text-[#14171A]">{medication} {strength}</p>
                      <p className="text-[#657786]">Quantity: {quantity} tablets</p>
                      <p className="text-[#657786]">Repeats: {repeats}</p>
                    </div>
                    <div className="pb-3 border-b border-[#E1E8ED]">
                      <p className="text-[#657786]">DIRECTIONS</p>
                      <p className="text-[#14171A]">{frequency} for {duration} days</p>
                      <p className="text-[#14171A] mt-2">Take with food. May cause drowsiness.</p>
                    </div>
                    <div>
                      <p className="text-[#657786]">PRESCRIBER</p>
                      <p className="font-medium text-[#14171A]">Dr. Michael Rodriguez</p>
                      <p className="text-[#657786]">Royal Clinic</p>
                      <p className="text-[#657786]">Date: Feb 8, 2026</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Time Comparison */}
              <div className="mt-4 bg-[#667eea]/10 rounded-lg p-4">
                <p className="text-[12px] text-[#657786] mb-2">TIME SAVED</p>
                <div className="flex items-center justify-between text-[13px]">
                  <span className="text-[#E24A4A]">Traditional: ~5 min</span>
                  <span className="text-[#00C896] font-semibold">Synapse: 30 sec</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-[#E1E8ED] bg-[#F5F7FA] flex items-center justify-between">
          <button className="text-[14px] text-[#667eea] hover:underline">
            Save as Template
          </button>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate(-1)}>
              Cancel
            </Button>
            <Button onClick={() => {
              // Show success then navigate
              navigate('/in-consultation');
            }}>
              <Send className="w-4 h-4 mr-2" />
              Generate & Send Prescription
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
