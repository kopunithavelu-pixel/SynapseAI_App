import { ArrowLeft, Send, CheckCircle, Mail, MessageSquare, Calendar, Star, Download } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { Button } from '../components/Button';

export function PatientCommunication() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col">
      
      {/* Header */}
      <div className="bg-white border-b border-[#E1E8ED] px-8 py-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#14171A]" />
          </button>
          <h1 className="text-[28px] font-bold text-[#14171A]">
            Patient Communication - Sarah Chen
          </h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          <div className="grid grid-cols-2 gap-8">
            
            {/* Left - Mobile Preview */}
            <div>
              <h2 className="text-[20px] font-semibold text-[#14171A] mb-4">Patient App Preview</h2>
              
              {/* Mobile Mockup */}
              <div className="mx-auto w-[390px] bg-white rounded-3xl shadow-2xl border-8 border-gray-800 overflow-hidden">
                {/* Mobile Status Bar */}
                <div className="bg-gray-800 px-6 py-2 flex items-center justify-between text-white text-[11px]">
                  <span>9:41</span>
                  <div className="flex gap-1">
                    <div className="w-4 h-3 border border-white rounded-sm"></div>
                    <div className="w-4 h-3 border border-white rounded-sm"></div>
                    <div className="w-4 h-3 border border-white rounded-sm bg-white"></div>
                  </div>
                </div>

                {/* Mobile App Content */}
                <div className="bg-[#F5F7FA] h-[600px] overflow-y-auto">
                  {/* Notification */}
                  <div className="bg-white m-4 rounded-xl shadow-sm p-4 border-l-4 border-[#667eea]">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 rounded-full bg-[#667eea] flex items-center justify-center">
                        <span className="text-white text-[16px]">🩺</span>
                      </div>
                      <p className="text-[14px] font-semibold text-[#14171A]">Your consultation summary is ready</p>
                    </div>
                    <p className="text-[12px] text-[#657786]">2 hours ago</p>
                  </div>

                  {/* Summary Card */}
                  <div className="bg-white m-4 rounded-xl shadow-sm overflow-hidden">
                    <div className="bg-gradient-to-r from-[#667eea] to-[#764ba2] p-4 text-white">
                      <h3 className="text-[18px] font-semibold mb-1">Your Visit Summary</h3>
                      <p className="text-[13px] text-white/80">Dr. Rodriguez • Feb 8, 2026</p>
                    </div>

                    <div className="p-4 space-y-4">
                      {/* Diagnosis */}
                      <div>
                        <p className="text-[12px] font-medium text-[#657786] mb-2">DIAGNOSIS</p>
                        <p className="text-[16px] font-semibold text-[#14171A] mb-2">Tension-Type Headaches</p>
                        <p className="text-[14px] text-[#14171A] leading-relaxed">
                          You have tension headaches, which are often caused by stress, poor sleep, or muscle tension. These are very common and treatable.
                        </p>
                      </div>

                      {/* Treatment Plan */}
                      <div className="pt-3 border-t border-[#E1E8ED]">
                        <p className="text-[12px] font-medium text-[#657786] mb-3">YOUR TREATMENT PLAN</p>
                        
                        <div className="space-y-3">
                          <div className="flex gap-3">
                            <span className="text-[20px]">💊</span>
                            <div className="flex-1">
                              <p className="text-[14px] font-medium text-[#14171A] mb-1">Medication</p>
                              <p className="text-[13px] text-[#657786]">Ibuprofen 400mg twice daily</p>
                              <p className="text-[12px] text-[#657786] mt-1">• Take with food to avoid stomach upset</p>
                              <p className="text-[12px] text-[#657786]">• May cause mild drowsiness</p>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <span className="text-[20px]">🏃</span>
                            <div className="flex-1">
                              <p className="text-[14px] font-medium text-[#14171A] mb-1">Lifestyle Changes</p>
                              <p className="text-[12px] text-[#657786]">• Practice stress management (resources attached)</p>
                              <p className="text-[12px] text-[#657786]">• Improve sleep routine (aim for 7-8 hours)</p>
                              <p className="text-[12px] text-[#657786]">• Take regular breaks from screens</p>
                            </div>
                          </div>

                          <div className="flex gap-3">
                            <span className="text-[20px]">👓</span>
                            <div className="flex-1">
                              <p className="text-[14px] font-medium text-[#14171A] mb-1">Next Steps</p>
                              <p className="text-[12px] text-[#657786]">• Book eye exam with optometrist (referral sent)</p>
                              <p className="text-[12px] text-[#657786]">• Return if headaches worsen or don't improve in 2 weeks</p>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Learn More */}
                      <div className="pt-3 border-t border-[#E1E8ED]">
                        <p className="text-[12px] font-medium text-[#657786] mb-2">📚 LEARN MORE</p>
                        <div className="space-y-2">
                          <button className="text-[13px] text-[#667eea] hover:underline">Understanding Tension Headaches →</button>
                          <button className="text-[13px] text-[#667eea] hover:underline">Stress Management Techniques →</button>
                          <button className="text-[13px] text-[#667eea] hover:underline">When to Seek Emergency Care →</button>
                        </div>
                      </div>

                      {/* Follow-up */}
                      <div className="bg-[#667eea]/10 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <Calendar className="w-4 h-4 text-[#667eea]" />
                          <p className="text-[13px] font-medium text-[#14171A]">Follow-up Reminder</p>
                        </div>
                        <p className="text-[12px] text-[#657786]">We'll check in with you in 2 weeks</p>
                      </div>

                      {/* Rating */}
                      <div className="pt-3 border-t border-[#E1E8ED]">
                        <p className="text-[13px] font-medium text-[#14171A] mb-3 text-center">Rate Your Experience</p>
                        <div className="flex justify-center gap-2">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-8 h-8 text-[#F5A623] fill-[#F5A623] cursor-pointer" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Delivery Status & Controls */}
            <div className="space-y-6">
              
              {/* Communication Status */}
              <Card>
                <CardContent>
                  <h2 className="text-[18px] font-semibold text-[#14171A] mb-4">Communication Status</h2>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#00C896]" />
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-[#14171A]">App notification sent</p>
                        <p className="text-[12px] text-[#657786]">2:43 PM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#00C896]" />
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-[#14171A]">Email sent</p>
                        <p className="text-[12px] text-[#657786]">2:43 PM</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-[#4A90E2]" />
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-[#14171A]">SMS reminder scheduled</p>
                        <p className="text-[12px] text-[#657786]">For 1 hour before follow-up</p>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-4 border-t border-[#E1E8ED]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-[#00C896]" />
                      <p className="text-[14px] font-semibold text-[#00C896]">Delivered and read ✓</p>
                    </div>
                    <p className="text-[12px] text-[#657786] ml-7">Patient viewed at 2:48 PM</p>
                  </div>
                </CardContent>
              </Card>

              {/* Scheduled Communications */}
              <Card>
                <CardContent>
                  <h2 className="text-[18px] font-semibold text-[#14171A] mb-4">Scheduled Communications</h2>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded-lg">
                      <Calendar className="w-5 h-5 text-[#667eea] flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-[#14171A]">1-week check-in</p>
                        <p className="text-[12px] text-[#657786]">Feb 15 - Automated</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded-lg">
                      <Calendar className="w-5 h-5 text-[#667eea] flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-[#14171A]">2-week follow-up reminder</p>
                        <p className="text-[12px] text-[#657786]">Feb 22 - Automated</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-[#F5F7FA] rounded-lg">
                      <MessageSquare className="w-5 h-5 text-[#667eea] flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-[#14171A]">Prescription refill reminder</p>
                        <p className="text-[12px] text-[#657786]">Feb 20 - Automated</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Patient Preferences */}
              <Card>
                <CardContent>
                  <h2 className="text-[18px] font-semibold text-[#14171A] mb-4">Patient Preferences</h2>
                  <div className="space-y-2 text-[14px]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#00C896]" />
                      <span className="text-[#14171A]">App notifications</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#00C896]" />
                      <span className="text-[#14171A]">Email</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#00C896]" />
                      <span className="text-[#14171A]">SMS (reminders only)</span>
                    </div>
                    <div className="pt-2 border-t border-[#E1E8ED]">
                      <p className="text-[13px] text-[#657786]">Language: English</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Resources Attached */}
              <Card>
                <CardContent>
                  <h2 className="text-[18px] font-semibold text-[#14171A] mb-4">Resources Attached</h2>
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-2 hover:bg-[#F5F7FA] rounded-lg cursor-pointer">
                      <Download className="w-4 h-4 text-[#667eea]" />
                      <span className="text-[13px] text-[#14171A]">Tension Headache Information Sheet.pdf</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 hover:bg-[#F5F7FA] rounded-lg cursor-pointer">
                      <Download className="w-4 h-4 text-[#667eea]" />
                      <span className="text-[13px] text-[#14171A]">Stress Management Guide.pdf</span>
                    </div>
                    <div className="flex items-center gap-3 p-2 hover:bg-[#F5F7FA] rounded-lg cursor-pointer">
                      <Download className="w-4 h-4 text-[#667eea]" />
                      <span className="text-[13px] text-[#14171A]">Headache Diary Template.pdf</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Patient Engagement Metrics */}
              <Card className="bg-[#00C896]/5 border-[#00C896]/30">
                <CardContent>
                  <h2 className="text-[18px] font-semibold text-[#14171A] mb-4">Patient Engagement</h2>
                  <div className="space-y-3 text-[14px]">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#00C896]" />
                      <span className="text-[#14171A]">Summary viewed: Yes (2:48 PM)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#00C896]" />
                      <span className="text-[#14171A]">Resources downloaded: 2 of 3</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-[#F5A623] fill-[#F5A623]" />
                      <span className="text-[#14171A]">Patient satisfaction: ⭐⭐⭐⭐⭐ (5/5)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#4A90E2]" />
                      <span className="text-[#14171A]">Medication compliance: Tracking started</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Send className="w-4 h-4 mr-2" />
                  Send Additional Message
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Calendar className="w-4 h-4 mr-2" />
                  Schedule Follow-up Call
                </Button>
              </div>

              {/* Comparison */}
              <div className="bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 rounded-lg p-4">
                <p className="text-[12px] font-medium text-[#657786] mb-2">TIME COMPARISON</p>
                <div className="space-y-1">
                  <p className="text-[13px] text-[#E24A4A] line-through">Traditional: Manual follow-up call (15+ min)</p>
                  <p className="text-[14px] font-semibold text-[#00C896]">Synapse AI: Automated, personalized, instant (30 sec review)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
