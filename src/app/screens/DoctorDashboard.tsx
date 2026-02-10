import { Search, Bell, LayoutDashboard, Users, MessageSquare, FolderOpen, BarChart3, Settings, HelpCircle, LogOut, Eye, MoreVertical, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { currentDoctor, getDoctorUpcomingPatients, patients } from '../../shared/data/mockData';
import { Button } from '../components/Button';

export function DoctorDashboard() {
  const navigate = useNavigate();

  const upcomingPatients = getDoctorUpcomingPatients(currentDoctor.id);
  const todayTotal = upcomingPatients.length;
  const completedToday = 3;

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex">
      
      {/* Left Sidebar */}
      <div className="w-64 bg-white border-r border-[#E1E8ED] flex flex-col flex-shrink-0">
        {/* Logo */}
        <div className="p-6 border-b border-[#E1E8ED]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-[20px] font-bold text-[#14171A]">Synapse AI</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          <button 
            onClick={() => navigate('/doctor/dashboard')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#667eea]/10 text-[#667eea] font-medium"
          >
            <LayoutDashboard className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button 
            onClick={() => navigate('/patient-list')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#657786] hover:bg-[#F5F7FA] transition-colors"
          >
            <Users className="w-5 h-5" />
            <span>Today's Patients</span>
            <Badge variant="primary" className="ml-auto">{todayTotal}</Badge>
          </button>
          <button 
            onClick={() => navigate('/patient-communication')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#657786] hover:bg-[#F5F7FA] transition-colors"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Messages</span>
            <Badge variant="warning" className="ml-auto">2</Badge>
          </button>
          <button 
            onClick={() => navigate('/patient-list')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#657786] hover:bg-[#F5F7FA] transition-colors"
          >
            <FolderOpen className="w-5 h-5" />
            <span>Patient Records</span>
          </button>
          <button 
            onClick={() => navigate('/analytics')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#657786] hover:bg-[#F5F7FA] transition-colors"
          >
            <BarChart3 className="w-5 h-5" />
            <span>Analytics</span>
          </button>
          
          <div className="h-4"></div>
          
          <button 
            onClick={() => navigate('/integration-architecture')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#657786] hover:bg-[#F5F7FA] transition-colors"
          >
            <span className="text-[18px]">🔗</span>
            <span>Integrations</span>
          </button>
          <button 
            onClick={() => navigate('/security')}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-[#657786] hover:bg-[#F5F7FA] transition-colors"
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
        </nav>

        {/* Bottom Profile */}
        <div className="p-4 border-t border-[#E1E8ED]">
          <div className="flex items-center gap-3 mb-2">
            <img
              src={currentDoctor.avatar}
              alt={currentDoctor.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-medium text-[#14171A] truncate">
                {currentDoctor.name}
              </p>
              <p className="text-[12px] text-[#657786] truncate">
                {currentDoctor.specialty}
              </p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/doctor/login')}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-[#657786] hover:bg-[#F5F7FA] transition-colors text-[13px]"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        {/* Top Header */}
        <div className="px-8 py-4 bg-white border-b border-[#E1E8ED] flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-semibold text-[#14171A]">
              Good afternoon, {currentDoctor.name.split(' ')[1]}
            </h1>
            <p className="text-[14px] text-[#657786]">
              {new Date().toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-lg hover:bg-[#F5F7FA] relative">
              <Bell className="w-5 h-5 text-[#657786]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#E24A4A] rounded-full"></span>
            </button>
          </div>
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-8">
          
          {/* Stats Overview */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] text-[#657786]">Today's Patients</p>
                  <Users className="w-5 h-5 text-[#4A90E2]" />
                </div>
                <p className="text-[32px] font-bold text-[#14171A]">{todayTotal}</p>
                <p className="text-[12px] text-[#00C896]">
                  {completedToday} completed
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] text-[#657786]">Avg Consult Time</p>
                  <BarChart3 className="w-5 h-5 text-[#667eea]" />
                </div>
                <p className="text-[32px] font-bold text-[#14171A]">{currentDoctor.stats.avgConsultTime}<span className="text-[20px]">m</span></p>
                <p className="text-[12px] text-[#00C896]">
                  ↓ 35% vs traditional
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] text-[#657786]">AI Brief Usage</p>
                  <Sparkles className="w-5 h-5 text-[#764ba2]" />
                </div>
                <p className="text-[32px] font-bold text-[#14171A]">{currentDoctor.stats.aiBriefUsageRate}<span className="text-[20px]">%</span></p>
                <p className="text-[12px] text-[#657786]">
                  This month
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[13px] text-[#657786]">Time Saved</p>
                  <LayoutDashboard className="w-5 h-5 text-[#00C896]" />
                </div>
                <p className="text-[32px] font-bold text-[#14171A]">{currentDoctor.stats.timeSavedThisMonth.toFixed(1)}<span className="text-[20px]">h</span></p>
                <p className="text-[12px] text-[#657786]">
                  This month
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Next Patient Highlight */}
          {upcomingPatients.length > 0 && (
            <Card className="mb-8 border-2 border-[#667eea] bg-gradient-to-br from-white to-[#F0F4FF]">
              <CardContent>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="text-[13px] text-[#667eea] font-medium mb-1 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      NEXT PATIENT
                    </p>
                    <h3 className="text-[20px] font-semibold text-[#14171A]">
                      {upcomingPatients[0].name}
                    </h3>
                  </div>
                  <Badge variant="success" className="text-[12px]">
                    AI Brief Ready
                  </Badge>
                </div>

                <div className="flex gap-6 mb-4">
                  <img
                    src={upcomingPatients[0].avatar}
                    alt={upcomingPatients[0].name}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <div className="grid grid-cols-2 gap-3 mb-3">
                      <div>
                        <p className="text-[11px] text-[#657786] mb-1">Age</p>
                        <p className="text-[14px] font-medium text-[#14171A]">{upcomingPatients[0].age} years</p>
                      </div>
                      <div>
                        <p className="text-[11px] text-[#657786] mb-1">Time</p>
                        <p className="text-[14px] font-medium text-[#14171A]">{upcomingPatients[0].appointments[0].time}</p>
                      </div>
                      <div className="col-span-2">
                        <p className="text-[11px] text-[#657786] mb-1">Chief Complaint</p>
                        <p className="text-[14px] font-medium text-[#14171A]">{upcomingPatients[0].currentSymptoms?.chief}</p>
                      </div>
                    </div>
                    
                    {upcomingPatients[0].currentSymptoms?.aiConfidence && (
                      <div className="mb-3">
                        <div className="flex items-center justify-between mb-1">
                          <p className="text-[11px] text-[#657786]">AI Analysis Confidence</p>
                          <p className="text-[11px] font-medium text-[#667eea]">
                            {upcomingPatients[0].currentSymptoms.aiConfidence}%
                          </p>
                        </div>
                        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full"
                            style={{ width: `${upcomingPatients[0].currentSymptoms.aiConfidence}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    size="lg"
                    className="flex-1 rounded-xl shadow-lg"
                    onClick={() => navigate('/patient-brief')}
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    View AI Brief
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="rounded-xl"
                    onClick={() => navigate('/patient-list')}
                  >
                    See All Patients
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Upcoming Patients List */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-semibold text-[#14171A]">
                Today's Schedule
              </h3>
              <button 
                onClick={() => navigate('/patient-list')}
                className="text-[14px] text-[#667eea] hover:underline"
              >
                View all →
              </button>
            </div>

            <div className="space-y-3">
              {upcomingPatients.slice(0, 3).map((patient) => {
                const appointment = patient.appointments.find(apt => apt.doctorId === currentDoctor.id);
                if (!appointment) return null;

                return (
                  <Card key={patient.id} className="hover:shadow-md transition-shadow cursor-pointer" onClick={() => navigate('/patient-brief')}>
                    <CardContent className="py-4">
                      <div className="flex items-center gap-4">
                        <img
                          src={patient.avatar}
                          alt={patient.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-[15px] font-medium text-[#14171A]">
                              {patient.name}, {patient.age}
                            </p>
                            {patient.currentSymptoms && (
                              <Badge variant="success" className="text-[10px]">
                                AI Brief Ready
                              </Badge>
                            )}
                          </div>
                          <p className="text-[13px] text-[#657786]">
                            {patient.currentSymptoms?.chief || appointment.type}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-[14px] font-medium text-[#14171A]">
                            {appointment.time}
                          </p>
                          <p className="text-[12px] text-[#657786]">
                            {appointment.type}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
