import { ArrowLeft, TrendingUp, TrendingDown, Users, Clock, Star, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Card, CardContent } from '../components/Card';
import { currentDoctor } from '../../shared/data/mockData';

export function Analytics() {
  const navigate = useNavigate();
  const stats = currentDoctor.stats;

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col overflow-hidden">
      <div className="px-8 py-4 bg-white border-b border-[#E1E8ED] flex items-center">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-lg hover:bg-gray-100">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="flex-1 text-center text-[20px] font-semibold pr-8">Performance Analytics</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="grid grid-cols-4 gap-6">
            <Card>
              <CardContent>
                <div className="flex justify-between mb-2">
                  <p className="text-[13px] text-gray-600">Patients</p>
                  <Users className="w-5 h-5 text-[#4A90E2]" />
                </div>
                <p className="text-[32px] font-bold">{stats.patientsThisMonth}</p>
                <div className="flex items-center gap-1 text-[12px] text-green-600">
                  <TrendingUp className="w-3 h-3" />
                  <span>+12%</span>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="flex justify-between mb-2">
                  <p className="text-[13px] text-gray-600">Avg Time</p>
                  <Clock className="w-5 h-5 text-[#667eea]" />
                </div>
                <p className="text-[32px] font-bold">{stats.avgConsultTime}m</p>
                <p className="text-[12px] text-green-600">↓35% vs traditional</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="flex justify-between mb-2">
                  <p className="text-[13px] text-gray-600">Satisfaction</p>
                  <Star className="w-5 h-5 text-[#F59E0B]" />
                </div>
                <p className="text-[32px] font-bold">{stats.patientSatisfaction}/5</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <div className="flex justify-between mb-2">
                  <p className="text-[13px] text-gray-600">AI Usage</p>
                  <Sparkles className="w-5 h-5 text-[#764ba2]" />
                </div>
                <p className="text-[32px] font-bold">{stats.aiBriefUsageRate}%</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardContent>
              <h3 className="text-[18px] font-semibold mb-4">Time Savings</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <p>Traditional</p>
                    <p className="font-semibold">18 min</p>
                  </div>
                  <div className="w-full h-8 bg-gray-400 rounded-lg"></div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <p>AI-Assisted</p>
                    <p className="font-semibold text-[#667eea]">{stats.avgConsultTime} min</p>
                  </div>
                  <div className="w-full h-8 bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-lg" style={{width:'67%'}}></div>
                </div>
              </div>
              <div className="mt-6 p-4 bg-green-50 rounded-xl">
                <p className="font-semibold text-green-900">Time Saved: {stats.timeSavedThisMonth.toFixed(1)}h this month</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
