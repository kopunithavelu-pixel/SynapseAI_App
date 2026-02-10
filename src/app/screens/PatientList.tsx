import { ArrowLeft, Search, ChevronDown, Sparkles, Clock, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Badge } from '../components/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function PatientList() {
  const navigate = useNavigate();

  const patients = [
    {
      time: '2:30 PM',
      name: 'Sarah Chen',
      age: 45,
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      complaint: 'Recurring Headaches - 3 weeks',
      severity: 'high',
      aiBriefStatus: 'ready',
      tags: ['New Patient'],
      estimate: '15 min',
    },
    {
      time: '3:00 PM',
      name: 'John Smith',
      age: 62,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      complaint: 'Follow-up: Diabetes management',
      severity: 'medium',
      aiBriefStatus: 'processing',
      tags: ['Follow-up'],
      estimate: '15 min',
    },
    {
      time: '3:30 PM',
      name: 'Emma Wilson',
      age: 28,
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      complaint: 'Walk-in - Flu symptoms',
      severity: 'low',
      aiBriefStatus: 'none',
      tags: [],
      estimate: '15 min',
    },
    {
      time: '4:00 PM',
      name: 'Michael Brown',
      age: 51,
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      complaint: 'Chest pain - urgent review',
      severity: 'urgent',
      aiBriefStatus: 'ready',
      tags: ['Urgent'],
      estimate: '15 min',
    },
  ];

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col">
      
      {/* Header */}
      <div className="bg-white border-b border-[#E1E8ED] px-8 py-6">
        <div className="flex items-center gap-4 mb-4">
          <button onClick={() => navigate('/doctor-dashboard')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#14171A]" />
          </button>
          <h1 className="text-[28px] font-bold text-[#14171A]">
            Today's Patients - February 8, 2026
          </h1>
        </div>

        {/* Filter Bar */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#657786]" />
            <input
              type="text"
              placeholder="Filter by name..."
              className="w-full pl-10 pr-4 py-2 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
            />
          </div>
          <select className="px-4 py-2 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2]">
            <option>All Patients</option>
            <option>Brief Ready</option>
            <option>Processing</option>
            <option>Walk-ins</option>
          </select>
          <button className="px-4 py-2 bg-[#F5F7FA] border border-[#E1E8ED] rounded-lg flex items-center gap-2 hover:bg-[#E1E8ED] transition-colors">
            <span>Time</span>
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>

        {/* Metrics Banner */}
        <div className="mt-4 bg-gradient-to-r from-[#667eea]/10 to-[#764ba2]/10 rounded-lg p-4 flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#00C896]"></div>
            <span className="text-[14px] text-[#14171A]">
              <span className="font-semibold">5 briefs</span> ready to review
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#F5A623]"></div>
            <span className="text-[14px] text-[#14171A]">
              <span className="font-semibold">2</span> processing
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#667eea]" />
            <span className="text-[14px] text-[#14171A]">
              Avg review time: <span className="font-semibold">90 seconds</span>
            </span>
          </div>
        </div>
      </div>

      {/* Patient Table */}
      <div className="flex-1 overflow-y-auto px-8 py-6">
        <div className="bg-white rounded-lg border border-[#E1E8ED] overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#F5F7FA] border-b border-[#E1E8ED]">
              <tr>
                <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Time</th>
                <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Patient</th>
                <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Age</th>
                <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Chief Complaint</th>
                <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">AI Brief Status</th>
                <th className="px-6 py-4 text-left text-[14px] font-semibold text-[#14171A]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {patients.map((patient, i) => (
                <tr key={i} className="border-b border-[#E1E8ED] hover:bg-[#F5F7FA] transition-colors">
                  <td className="px-6 py-4">
                    <span className="text-[16px] font-semibold text-[#14171A]">{patient.time}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <ImageWithFallback
                        src={patient.avatar}
                        alt={patient.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="text-[15px] font-medium text-[#14171A]">{patient.name}</p>
                        {patient.tags.length > 0 && (
                          <div className="flex gap-1 mt-1">
                            {patient.tags.map((tag, j) => (
                              <Badge key={j} variant={tag === 'Urgent' ? 'warning' : 'primary'} className="text-[10px]">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[15px] text-[#14171A]">{patient.age}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      {patient.severity === 'urgent' && (
                        <AlertCircle className="w-4 h-4 text-[#E24A4A]" />
                      )}
                      {patient.severity === 'high' && (
                        <div className="w-2 h-2 rounded-full bg-[#E24A4A]"></div>
                      )}
                      {patient.severity === 'medium' && (
                        <div className="w-2 h-2 rounded-full bg-[#F5A623]"></div>
                      )}
                      <span className="text-[15px] text-[#14171A]">{patient.complaint}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {patient.aiBriefStatus === 'ready' && (
                      <Badge variant="success" className="flex items-center gap-1 w-fit">
                        <Sparkles className="w-3 h-3" />
                        Brief Ready
                      </Badge>
                    )}
                    {patient.aiBriefStatus === 'processing' && (
                      <Badge variant="warning" className="flex items-center gap-1 w-fit">
                        <div className="w-3 h-3 border-2 border-[#F5A623] border-t-transparent rounded-full animate-spin"></div>
                        Processing...
                      </Badge>
                    )}
                    {patient.aiBriefStatus === 'none' && (
                      <Badge variant="neutral" className="w-fit">No Brief</Badge>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate('/patient-brief')}
                        disabled={patient.aiBriefStatus === 'processing'}
                        className={`px-4 py-2 rounded-lg text-[14px] font-medium transition-colors ${
                          patient.aiBriefStatus === 'ready'
                            ? 'bg-[#667eea] text-white hover:bg-[#5568d3]'
                            : patient.aiBriefStatus === 'processing'
                            ? 'bg-[#E1E8ED] text-[#657786] cursor-not-allowed'
                            : 'bg-[#F5F7FA] text-[#14171A] border border-[#E1E8ED] hover:bg-[#E1E8ED]'
                        }`}
                      >
                        {patient.aiBriefStatus === 'ready' ? 'View Brief' : 'View'}
                      </button>
                      <button className="p-2 hover:bg-[#F5F7FA] rounded-lg transition-colors">
                        <ChevronDown className="w-5 h-5 text-[#657786]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="mt-6 flex items-center justify-between">
          <p className="text-[14px] text-[#657786]">Showing 1-10 of 23</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-white border border-[#E1E8ED] rounded-lg text-[14px] hover:bg-[#F5F7FA] transition-colors">
              Previous
            </button>
            <button className="px-4 py-2 bg-[#667eea] text-white rounded-lg text-[14px] hover:bg-[#5568d3] transition-colors">
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
