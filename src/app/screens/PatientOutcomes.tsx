import { ArrowLeft, Search, TrendingUp, TrendingDown, AlertCircle, CheckCircle, Phone, ChevronDown, Activity } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { useState } from 'react';
import React from 'react';

export function PatientOutcomes() {
  const navigate = useNavigate();
  const [expandedPatient, setExpandedPatient] = useState<string | null>(null);

  const patients = [
    {
      id: '1',
      name: 'Sarah Chen',
      age: 45,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      diagnosis: 'Tension-Type Headaches',
      treatment: 'Ibuprofen 400mg BID, stress management',
      status: 'improving',
      adherence: 100,
      nextAction: 'Follow-up in 9 days',
      timeline: [
        { date: 'Feb 8', event: 'Initial consultation', type: 'appointment' },
        { date: 'Feb 9', event: 'Patient check-in: "Headaches slightly better"', type: 'checkin' },
        { date: 'Feb 11', event: 'Medication collected from pharmacy ✓', type: 'medication' },
        { date: 'Feb 13', event: 'Patient check-in: "Pain down to 4/10"', type: 'checkin' },
        { date: 'Feb 17', event: 'Scheduled follow-up', type: 'scheduled' },
      ],
      improvement: '50% reduction in frequency (Day 5)',
    },
    {
      id: '2',
      name: 'John Smith',
      age: 62,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      diagnosis: 'Type 2 Diabetes - Follow-up',
      treatment: 'Metformin adjustment, diet monitoring',
      status: 'stable',
      adherence: 78,
      nextAction: 'Check-in missed',
      alert: true,
    },
    {
      id: '3',
      name: 'Emma Wilson',
      age: 28,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      diagnosis: 'Acute Sinusitis',
      treatment: 'Antibiotics 7-day course',
      status: 'resolved',
      adherence: 100,
      nextAction: 'Completed - no further action',
    },
  ];

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col">
      
      {/* Header */}
      <div className="bg-white border-b border-[#E1E8ED] px-8 py-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#14171A]" />
          </button>
          <div className="flex-1">
            <h1 className="text-[28px] font-bold text-[#14171A]">Patient Outcomes & Follow-up Tracking</h1>
            <p className="text-[14px] text-[#657786] mt-1">Continuous care monitoring for better outcomes</p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#657786]" />
            <input
              type="text"
              placeholder="Search by patient name or condition..."
              className="w-full pl-10 pr-4 py-2 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
            />
          </div>
          <select className="px-4 py-2 bg-white border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]">
            <option>All Patients</option>
            <option>Requires Attention (2)</option>
            <option>Improving (18)</option>
            <option>Stable (5)</option>
          </select>
          <select className="px-4 py-2 bg-white border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]">
            <option>Last 2 weeks</option>
            <option>Last month</option>
            <option>Last 3 months</option>
          </select>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-8">
          
          {/* Summary Cards */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent>
                <p className="text-[14px] text-[#657786] mb-1">Total Patients Tracked</p>
                <p className="text-[36px] font-bold text-[#14171A]">25</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <p className="text-[14px] text-[#657786] mb-1">Treatment Adherence</p>
                <p className="text-[36px] font-bold text-[#00C896]">92%</p>
                <p className="text-[12px] text-[#00C896] flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" />
                  +5% vs last month
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <p className="text-[14px] text-[#657786] mb-1">Follow-up Completion</p>
                <p className="text-[36px] font-bold text-[#4A90E2]">96%</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <p className="text-[14px] text-[#657786] mb-1">Readmission Rate</p>
                <p className="text-[36px] font-bold text-[#00C896]">0%</p>
              </CardContent>
            </Card>
          </div>

          {/* Patient Outcomes List */}
          <Card>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-[#F5F7FA] border-b border-[#E1E8ED]">
                    <tr>
                      <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Patient</th>
                      <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Diagnosis</th>
                      <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Treatment Plan</th>
                      <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Status</th>
                      <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Adherence</th>
                      <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Next Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {patients.flatMap((patient) => {
                      const rows = [
                        <tr 
                          key={patient.id}
                          className={`border-b border-[#E1E8ED] hover:bg-[#F5F7FA] cursor-pointer ${
                            patient.id === '1' ? 'bg-[#667eea]/5' : ''
                          }`}
                          onClick={() => setExpandedPatient(expandedPatient === patient.id ? null : patient.id)}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <ImageWithFallback
                                src={patient.avatar}
                                alt={patient.name}
                                className="w-10 h-10 rounded-full object-cover"
                              />
                              <div>
                                <p className="text-[15px] font-medium text-[#14171A]">{patient.name}, {patient.age}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-[14px] text-[#14171A]">{patient.diagnosis}</p>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-[14px] text-[#14171A]">{patient.treatment}</p>
                          </td>
                          <td className="px-6 py-4">
                            {patient.status === 'improving' && (
                              <Badge variant="success" className="flex items-center gap-1 w-fit">
                                <TrendingUp className="w-3 h-3" />
                                Improving ✓
                              </Badge>
                            )}
                            {patient.status === 'stable' && (
                              <Badge variant="primary" className="flex items-center gap-1 w-fit">
                                <Activity className="w-3 h-3" />
                                Stable ✓
                              </Badge>
                            )}
                            {patient.status === 'resolved' && (
                              <Badge variant="success" className="flex items-center gap-1 w-fit">
                                <CheckCircle className="w-3 h-3" />
                                Resolved ✓
                              </Badge>
                            )}
                            {patient.improvement && expandedPatient !== patient.id && (
                              <p className="text-[12px] text-[#00C896] mt-1">{patient.improvement}</p>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <div className="w-32">
                              <div className="flex items-center justify-between mb-1">
                                <span className={`text-[14px] font-semibold ${
                                  patient.adherence >= 90 ? 'text-[#00C896]' : 'text-[#F5A623]'
                                }`}>
                                  {patient.adherence}%
                                </span>
                              </div>
                              <div className="h-2 bg-[#E1E8ED] rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full ${
                                    patient.adherence >= 90 ? 'bg-[#00C896]' : 'bg-[#F5A623]'
                                  }`}
                                  style={{ width: `${patient.adherence}%` }}
                                ></div>
                              </div>
                              {patient.adherence < 90 && (
                                <p className="text-[11px] text-[#F5A623] mt-1">3 missed doses this week</p>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            {patient.alert ? (
                              <div>
                                <Badge variant="warning" className="flex items-center gap-1 w-fit mb-2">
                                  <AlertCircle className="w-3 h-3" />
                                  {patient.nextAction}
                                </Badge>
                                <button className="text-[13px] text-[#667eea] hover:underline flex items-center gap-1">
                                  <Phone className="w-3 h-3" />
                                  Schedule call
                                </button>
                              </div>
                            ) : (
                              <p className="text-[14px] text-[#14171A]">{patient.nextAction}</p>
                            )}
                          </td>
                        </tr>
                      ];

                      // Add expanded row if needed
                      if (expandedPatient === patient.id && patient.timeline) {
                        rows.push(
                          <tr key={`${patient.id}-expanded`}>
                            <td colSpan={6} className="px-6 py-4 bg-[#F5F7FA]">
                              <div className="grid grid-cols-2 gap-6">
                                {/* Timeline */}
                                <div>
                                  <h4 className="text-[16px] font-semibold text-[#14171A] mb-4">Patient Journey Timeline</h4>
                                  <div className="space-y-4">
                                    {patient.timeline.map((item, i) => (
                                      <div key={i} className="flex gap-3">
                                        <div className="flex flex-col items-center">
                                          <div className={`w-3 h-3 rounded-full ${
                                            item.type === 'appointment' ? 'bg-[#667eea]' :
                                            item.type === 'checkin' ? 'bg-[#00C896]' :
                                            item.type === 'medication' ? 'bg-[#4A90E2]' :
                                            'bg-[#E1E8ED]'
                                          }`}></div>
                                          {i < patient.timeline.length - 1 && (
                                            <div className="w-0.5 h-12 bg-[#E1E8ED]"></div>
                                          )}
                                        </div>
                                        <div className="flex-1">
                                          <p className="text-[13px] font-medium text-[#14171A]">{item.date}</p>
                                          <p className="text-[14px] text-[#14171A]">{item.event}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Medication Compliance & Outcomes */}
                                <div className="space-y-4">
                                  <div>
                                    <h4 className="text-[16px] font-semibold text-[#14171A] mb-3">Medication Compliance (7 days)</h4>
                                    <div className="flex gap-2">
                                      {[100, 100, 100, 100, 100, 100, 100].map((val, i) => (
                                        <div key={i} className="flex-1">
                                          <div className="h-16 bg-[#E1E8ED] rounded-t flex items-end">
                                            <div 
                                              className="w-full bg-[#00C896] rounded-t"
                                              style={{ height: `${val}%` }}
                                            ></div>
                                          </div>
                                          <p className="text-[11px] text-center text-[#657786] mt-1">
                                            {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  </div>

                                  <div>
                                    <h4 className="text-[16px] font-semibold text-[#14171A] mb-3">Pain Level Trend</h4>
                                    <div className="h-32 relative">
                                      <svg className="w-full h-full" viewBox="0 0 280 100">
                                        <polyline
                                          points="0,30 40,35 80,40 120,55 160,60 200,70 240,85 280,85"
                                          fill="none"
                                          stroke="#00C896"
                                          strokeWidth="3"
                                        />
                                        <circle cx="0" cy="30" r="4" fill="#00C896" />
                                        <circle cx="280" cy="85" r="4" fill="#00C896" />
                                      </svg>
                                      <div className="absolute top-0 left-0 text-[11px] text-[#E24A4A]">7/10</div>
                                      <div className="absolute bottom-0 right-0 text-[11px] text-[#00C896]">4/10</div>
                                    </div>
                                    <p className="text-[13px] text-[#00C896] mt-2">↓ 43% reduction in pain</p>
                                  </div>

                                  <div className="bg-white rounded-lg p-3">
                                    <p className="text-[14px] font-medium text-[#14171A] mb-2">Doctor Notes</p>
                                    <textarea
                                      placeholder="Add notes about patient progress..."
                                      className="w-full px-3 py-2 bg-[#F5F7FA] border border-[#E1E8ED] rounded text-[13px] resize-none"
                                      rows={2}
                                    />
                                  </div>
                                </div>
                              </div>
                            </td>
                          </tr>
                        );
                      }
                      return rows;
                    })}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* AI Alerts */}
          <Card className="mt-6 border-[#F5A623] border-l-4">
            <CardContent>
              <h3 className="text-[18px] font-semibold text-[#14171A] mb-4 flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-[#F5A623]" />
                AI-Detected Patterns
              </h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-[#F5A623]/10 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-[#F5A623] flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-[14px] font-medium text-[#14171A]">John Smith: Declining medication adherence</p>
                    <p className="text-[13px] text-[#657786]">Suggested action: Phone check-in</p>
                  </div>
                  <button className="px-3 py-1 bg-[#667eea] text-white rounded text-[13px] hover:bg-[#5568d3]">
                    View Patient
                  </button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Practice Performance */}
          <div className="mt-6 grid grid-cols-3 gap-6">
            <Card>
              <CardContent>
                <h3 className="text-[16px] font-semibold text-[#14171A] mb-3">Treatment Success Rate</h3>
                <p className="text-[42px] font-bold text-[#00C896]">94%</p>
                <p className="text-[13px] text-[#657786]">vs. practice benchmark: 87%</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <h3 className="text-[16px] font-semibold text-[#14171A] mb-3">Patient Satisfaction</h3>
                <p className="text-[42px] font-bold text-[#F5A623]">4.8/5</p>
                <div className="flex gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-[#F5A623]">⭐</span>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <h3 className="text-[16px] font-semibold text-[#14171A] mb-3">Medication Adherence</h3>
                <p className="text-[42px] font-bold text-[#4A90E2]">89%</p>
                <p className="text-[13px] text-[#00C896] flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +7% vs last quarter
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}