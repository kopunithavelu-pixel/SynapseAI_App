import { ArrowLeft, Sparkles, AlertTriangle, Heart, Activity, FileText, ChevronRight, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { Badge } from '../components/Badge';
import { getDoctorUpcomingPatients, currentDoctor } from '../../shared/data/mockData';

export function PatientBrief() {
  const navigate = useNavigate();
  
  const upcomingPatients = getDoctorUpcomingPatients(currentDoctor.id);
  const patient = upcomingPatients[0];

  if (!patient) {
    return <div>No patient data</div>;
  }

  const symptoms = patient.currentSymptoms!;
  const history = patient.medicalHistory;

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex flex-col overflow-hidden">
      
      {/* Header */}
      <div className="px-8 py-4 bg-white border-b border-[#E1E8ED] flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-lg hover:bg-gray-100">
            <ArrowLeft className="w-5 h-5 text-[#14171A]" />
          </button>
          <div>
            <h1 className="text-[20px] font-semibold text-[#14171A]">AI Patient Brief</h1>
            <p className="text-[13px] text-[#657786]">Generated {new Date().toLocaleTimeString('en-AU', { hour: '2-digit', minute: '2-digit' })}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Badge variant="success" className="flex items-center gap-1">
            <Sparkles className="w-3 h-3" />
            AI Confidence: {symptoms.aiConfidence}%
          </Badge>
          <Button size="lg" className="rounded-xl" onClick={() => navigate('/in-consultation')}>
            Start Consultation
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          
          {/* Patient Info */}
          <Card className="border-2 border-[#667eea]">
            <CardContent>
              <div className="flex gap-6">
                <img src={patient.avatar} alt={patient.name} className="w-24 h-24 rounded-full object-cover" />
                <div className="flex-1">
                  <h2 className="text-[24px] font-semibold text-[#14171A] mb-1">{patient.name}</h2>
                  <div className="flex items-center gap-4 text-[14px] text-[#657786]">
                    <span>{patient.age} years</span>
                    <span>•</span>
                    <span>{patient.gender}</span>
                    <span>•</span>
                    <span>Medicare: {patient.medicareNumber}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-200 mt-3">
                    <div>
                      <p className="text-[11px] text-[#657786]">Phone</p>
                      <p className="text-[13px] font-medium">{patient.phone}</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#657786]">Email</p>
                      <p className="text-[13px] font-medium">{patient.email}</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#657786]">Last Visit</p>
                      <p className="text-[13px] font-medium">8 months ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Summary */}
          <Card className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-0">
            <CardContent>
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <h3 className="text-[18px] font-semibold mb-2">Chief Complaint: {symptoms.chief}</h3>
                  <div className="flex gap-4 text-[13px] text-white/90 mb-3">
                    <span>Duration: {symptoms.duration}</span>
                    <span>•</span>
                    <span>Severity: {symptoms.severity}/10</span>
                  </div>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                <p className="text-[14px] leading-relaxed">{symptoms.aiSummary}</p>
              </div>
            </CardContent>
          </Card>

          {/* Questions & Tests */}
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardContent>
                <h3 className="text-[16px] font-semibold mb-4">Recommended Questions</h3>
                <div className="space-y-2">
                  {['When do headaches occur?', 'Any triggers or patterns?', 'How is your sleep?', 'Stress levels?'].map((q, i) => (
                    <div key={i} className="flex gap-2 p-2 hover:bg-[#F5F7FA] rounded-lg">
                      <span className="text-[#667eea] font-medium">{i+1}.</span>
                      <p className="text-[13px]">{q}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <h3 className="text-[16px] font-semibold mb-4">Suggested Tests</h3>
                <div className="space-y-2">
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-[13px] font-medium text-green-900">BP Check</p>
                    <Badge variant="success" className="text-[10px] mt-1">Essential</Badge>
                  </div>
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-[13px] font-medium text-blue-900">Neuro Exam</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Differentials */}
          <Card>
            <CardContent>
              <h3 className="text-[16px] font-semibold mb-4">AI Differential Diagnoses</h3>
              <div className="space-y-3">
                {[{c:'Tension headache',p:65},{c:'Migraine',p:28},{c:'Cluster headache',p:7}].map((d,i) => (
                  <div key={i} className="p-3 bg-white border rounded-lg">
                    <div className="flex justify-between mb-2">
                      <p className="text-[14px] font-medium">{d.c}</p>
                      <span className="text-[13px] font-semibold text-[#667eea]">{d.p}%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full">
                      <div className="h-full bg-gradient-to-r from-[#667eea] to-[#764ba2] rounded-full" style={{width:`${d.p}%`}}></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
