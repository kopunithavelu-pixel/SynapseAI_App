import { TrendingUp, DollarSign, Users, Zap, Heart, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';

export function SystemAnalytics() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col overflow-y-auto">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-[#4A90E2] to-[#667eea] px-8 py-12 text-white">
        <div className="max-w-7xl mx-auto">
          <Badge variant="success" className="mb-4 bg-white/20 border-white/40 text-white">
            NSW Health - Confidential
          </Badge>
          <h1 className="text-[42px] font-bold mb-2">NSW Health System - Synapse AI Impact Report</h1>
          <p className="text-[18px] text-white/90">Monthly Report - January 2026</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto w-full px-8 py-12 space-y-12">
        
        {/* Hero KPIs */}
        <div className="grid grid-cols-5 gap-6">
          <Card className="bg-gradient-to-br from-[#667eea]/10 to-[#764ba2]/10 border-2 border-[#667eea]">
            <CardContent>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#667eea] flex items-center justify-center">
                  <Zap className="w-6 h-6 text-white" />
                </div>
                <TrendingUp className="w-5 h-5 text-[#667eea]" />
              </div>
              <p className="text-[14px] text-[#657786] mb-2">Efficiency Gain</p>
              <p className="text-[72px] font-bold bg-gradient-to-r from-[#667eea] to-[#764ba2] bg-clip-text text-transparent leading-none">42%</p>
              <p className="text-[14px] text-[#14171A] font-medium mt-2">Admin Time Reduction</p>
              <p className="text-[12px] text-[#657786] mt-1">Across 150 participating clinics</p>
              <Badge variant="success" className="mt-2">↑ 5% vs previous month</Badge>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#00C896]/10 to-[#00b386]/10 border-2 border-[#00C896]">
            <CardContent>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#00C896] flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-[14px] text-[#657786] mb-2">Cost Savings</p>
              <p className="text-[56px] font-bold text-[#00C896] leading-none">$428K</p>
              <p className="text-[14px] text-[#14171A] font-medium mt-2">Duplicate Tests Prevented</p>
              <p className="text-[12px] text-[#657786] mt-1">2,847 unnecessary tests avoided</p>
              <p className="text-[12px] font-semibold text-[#00C896] mt-2">Annual projection: $5.1M/year</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#F5A623]/10 to-[#f59e0b]/10 border-2 border-[#F5A623]">
            <CardContent>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#F5A623] flex items-center justify-center">
                  <span className="text-[28px]">⭐</span>
                </div>
              </div>
              <p className="text-[14px] text-[#657786] mb-2">Patient Satisfaction</p>
              <p className="text-[72px] font-bold text-[#F5A623] leading-none">+23%</p>
              <p className="text-[14px] text-[#14171A] font-medium mt-2">Satisfaction Increase</p>
              <p className="text-[12px] text-[#657786] mt-1">Average: 4.7 → 4.9</p>
              <p className="text-[12px] text-[#F5A623] mt-2">Based on 47,230 patient surveys</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#4A90E2]/10 to-[#357ABD]/10 border-2 border-[#4A90E2]">
            <CardContent>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#4A90E2] flex items-center justify-center">
                  <Heart className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-[14px] text-[#657786] mb-2">Doctor Wellbeing</p>
              <p className="text-[72px] font-bold text-[#4A90E2] leading-none">−31%</p>
              <p className="text-[14px] text-[#14171A] font-medium mt-2">Burnout Reduction</p>
              <p className="text-[12px] text-[#657786] mt-1">Measured via quarterly surveys</p>
              <p className="text-[12px] font-semibold text-[#4A90E2] mt-2">Retention up 18%</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#E24A4A]/10 to-[#d43838]/10 border-2 border-[#E24A4A]">
            <CardContent>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 rounded-full bg-[#E24A4A] flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
              </div>
              <p className="text-[14px] text-[#657786] mb-2">Capacity Increase</p>
              <p className="text-[72px] font-bold text-[#E24A4A] leading-none">+5.2</p>
              <p className="text-[14px] text-[#14171A] font-medium mt-2">Extra Patients/Doctor/Day</p>
              <p className="text-[12px] text-[#657786] mt-1">Without increasing hours</p>
              <p className="text-[12px] font-semibold text-[#E24A4A] mt-2">+780 patients/day system-wide</p>
            </CardContent>
          </Card>
        </div>

        {/* Geographic Adoption Map */}
        <Card>
          <CardContent>
            <h2 className="text-[28px] font-bold text-[#14171A] mb-6">Geographic Adoption - NSW Coverage</h2>
            
            <div className="grid grid-cols-3 gap-8">
              <div className="col-span-2">
                {/* Simplified Map Visualization */}
                <div className="relative bg-gradient-to-br from-[#F5F7FA] to-[#E1E8ED] rounded-lg p-12 h-[400px] flex items-center justify-center border-2 border-[#E1E8ED]">
                  <div className="text-center">
                    <MapPin className="w-16 h-16 text-[#667eea] mx-auto mb-4" />
                    <p className="text-[24px] font-bold text-[#14171A] mb-2">NSW Health Districts</p>
                    <div className="flex gap-4 justify-center mt-6">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-[#667eea]"></div>
                        <span className="text-[14px] text-[#657786]">High Coverage (Metro Sydney)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-[#667eea]/40"></div>
                        <span className="text-[14px] text-[#657786]">Growing (Regional NSW)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded-full bg-[#E1E8ED]"></div>
                        <span className="text-[14px] text-[#657786]">Expansion Planned</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <Card className="bg-[#667eea]/10">
                  <CardContent>
                    <p className="text-[48px] font-bold text-[#667eea]">150</p>
                    <p className="text-[14px] text-[#14171A] font-medium">Clinics Active</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#4A90E2]/10">
                  <CardContent>
                    <p className="text-[48px] font-bold text-[#4A90E2]">892</p>
                    <p className="text-[14px] text-[#14171A] font-medium">Doctors Using Platform</p>
                  </CardContent>
                </Card>
                <Card className="bg-[#00C896]/10">
                  <CardContent>
                    <p className="text-[48px] font-bold text-[#00C896]">34%</p>
                    <p className="text-[14px] text-[#14171A] font-medium">NSW GP Coverage</p>
                    <p className="text-[12px] text-[#657786] mt-1">Target: 80% by 2027</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Time Recovered Chart */}
        <Card>
          <CardContent>
            <h2 className="text-[28px] font-bold text-[#14171A] mb-6">Cumulative Hours Saved Across System</h2>
            
            <div className="relative h-64 bg-gradient-to-t from-[#667eea]/5 to-transparent rounded-lg p-6">
              <svg className="w-full h-full" viewBox="0 0 1000 200">
                <defs>
                  <linearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#667eea" stopOpacity="0.3"/>
                    <stop offset="100%" stopColor="#667eea" stopOpacity="0.05"/>
                  </linearGradient>
                </defs>
                
                {/* Area fill */}
                <path
                  d="M 0 200 L 0 180 Q 100 170, 200 160 T 400 120 T 600 80 T 800 40 T 1000 20 L 1000 200 Z"
                  fill="url(#areaGradient)"
                />
                
                {/* Line */}
                <path
                  d="M 0 180 Q 100 170, 200 160 T 400 120 T 600 80 T 800 40 T 1000 20"
                  fill="none"
                  stroke="#667eea"
                  strokeWidth="3"
                />
                
                {/* Data points */}
                <circle cx="0" cy="180" r="5" fill="#667eea" />
                <circle cx="200" cy="160" r="5" fill="#667eea" />
                <circle cx="400" cy="120" r="5" fill="#667eea" />
                <circle cx="600" cy="80" r="5" fill="#667eea" />
                <circle cx="800" cy="40" r="5" fill="#667eea" />
                <circle cx="1000" cy="20" r="6" fill="#667eea" />
              </svg>
              
              <div className="absolute bottom-6 left-6 right-6 flex justify-between text-[12px] text-[#657786]">
                <span>Jan 2025</span>
                <span>Mar</span>
                <span>May</span>
                <span>Jul</span>
                <span>Sep</span>
                <span>Nov</span>
                <span>Jan 2026</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6 mt-6">
              <div className="text-center p-4 bg-[#667eea]/10 rounded-lg">
                <p className="text-[36px] font-bold text-[#667eea]">47,300</p>
                <p className="text-[14px] text-[#657786]">Hours saved/month currently</p>
              </div>
              <div className="text-center p-4 bg-[#4A90E2]/10 rounded-lg">
                <p className="text-[36px] font-bold text-[#4A90E2]">275</p>
                <p className="text-[14px] text-[#657786]">Full-time equivalent staff</p>
              </div>
              <div className="text-center p-4 bg-[#00C896]/10 rounded-lg">
                <p className="text-[36px] font-bold text-[#00C896]">96,000</p>
                <p className="text-[14px] text-[#657786]">Projected hrs/month by Dec 2026</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Financial Impact */}
        <div className="grid grid-cols-2 gap-6">
          <Card>
            <CardContent>
              <h2 className="text-[24px] font-bold text-[#14171A] mb-6">Revenue Impact</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-[#00C896]/10 rounded-lg">
                  <span className="text-[15px] text-[#14171A]">Increased billing capacity</span>
                  <span className="text-[20px] font-bold text-[#00C896]">+$12.3M</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#00C896]/10 rounded-lg">
                  <span className="text-[15px] text-[#14171A]">Improved coding accuracy</span>
                  <span className="text-[20px] font-bold text-[#00C896]">+$2.1M</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#00C896]/10 rounded-lg">
                  <span className="text-[15px] text-[#14171A]">Reduced overhead</span>
                  <span className="text-[20px] font-bold text-[#00C896]">+$890K</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-[#00C896] rounded-lg text-white">
                  <span className="text-[16px] font-semibold">Total Revenue Impact</span>
                  <span className="text-[24px] font-bold">+$15.3M/month</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <h2 className="text-[24px] font-bold text-[#14171A] mb-6">Cost Avoidance</h2>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 bg-[#4A90E2]/10 rounded-lg">
                  <span className="text-[15px] text-[#14171A]">Duplicate pathology tests</span>
                  <span className="text-[20px] font-bold text-[#4A90E2]">$285K</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#4A90E2]/10 rounded-lg">
                  <span className="text-[15px] text-[#14171A]">Duplicate radiology</span>
                  <span className="text-[20px] font-bold text-[#4A90E2]">$143K</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-[#4A90E2]/10 rounded-lg">
                  <span className="text-[15px] text-[#14171A]">Unnecessary hospital referrals</span>
                  <span className="text-[20px] font-bold text-[#4A90E2]">$67K</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-[#4A90E2] rounded-lg text-white">
                  <span className="text-[16px] font-semibold">Total Cost Avoidance</span>
                  <span className="text-[24px] font-bold">$428K/month</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* ROI Analysis */}
        <Card className="bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 border-2 border-[#667eea]">
          <CardContent>
            <h2 className="text-[28px] font-bold text-[#14171A] mb-6">Return on Investment</h2>
            <div className="grid grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-[14px] text-[#657786] mb-2">Investment</p>
                <p className="text-[36px] font-bold text-[#14171A]">$8.5M</p>
                <p className="text-[12px] text-[#657786]">Infrastructure + licenses</p>
              </div>
              <div>
                <p className="text-[14px] text-[#657786] mb-2">Monthly Return</p>
                <p className="text-[36px] font-bold text-[#00C896]">$15.7M</p>
                <p className="text-[12px] text-[#657786]">Combined benefits</p>
              </div>
              <div>
                <p className="text-[14px] text-[#657786] mb-2">Payback Period</p>
                <p className="text-[36px] font-bold text-[#667eea]">6.5 mo</p>
                <p className="text-[12px] text-[#657786]">Break-even achieved</p>
              </div>
              <div>
                <p className="text-[14px] text-[#657786] mb-2">3-Year ROI</p>
                <p className="text-[36px] font-bold text-[#F5A623]">487%</p>
                <p className="text-[12px] text-[#657786]">Projected return</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
