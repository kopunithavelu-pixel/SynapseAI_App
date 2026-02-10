import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { currentPatient, getDoctorById } from '../../shared/data/mockData';
import { 
  MessageSquare, 
  FileText, 
  Pill, 
  Calendar,
  Activity,
  ChevronRight,
  Bell,
  Settings,
  User
} from 'lucide-react';

export function PatientHome() {
  const navigate = useNavigate();
  
  // Get upcoming appointment
  const upcomingAppointment = currentPatient.appointments[0];
  const doctor = upcomingAppointment ? getDoctorById(upcomingAppointment.doctorId) : null;

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-[#F5F7FA] flex flex-col relative overflow-auto mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 bg-white border-b border-[#E1E8ED]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14px] text-gray-500">Welcome back,</p>
            <h1 className="text-[20px] font-semibold text-gray-900">
              {currentPatient.name.split(' ')[0]}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full hover:bg-gray-100 relative">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <button 
              onClick={() => navigate('/patient/settings')}
              className="p-2 rounded-full hover:bg-gray-100"
            >
              <Settings className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-6 space-y-6 overflow-auto">
        
        {/* PROMINENT: Symptom Entry CTA */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-3xl opacity-90"></div>
          <div className="relative p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-[20px] font-bold text-white mb-1">
                  Not Feeling Well?
                </h2>
                <p className="text-[14px] text-white/90">
                  Tell us your symptoms and we'll help you find care
                </p>
              </div>
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
            <Button
              size="lg"
              className="w-full bg-white text-[#667eea] hover:bg-white/90 rounded-2xl font-semibold shadow-lg"
              onClick={() => navigate('/symptom-input')}
            >
              Describe Your Symptoms
            </Button>
          </div>
        </div>

        {/* Upcoming Appointment */}
        {upcomingAppointment && doctor && (
          <Card>
            <CardContent>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[16px] font-semibold text-gray-900">
                  Upcoming Appointment
                </h3>
                <button
                  onClick={() => navigate('/patient/appointments')}
                  className="text-[13px] text-[#667eea] hover:underline"
                >
                  View all
                </button>
              </div>
              
              <div className="flex gap-4">
                <img
                  src={doctor.avatar}
                  alt={doctor.name}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                />
                <div className="flex-1">
                  <p className="text-[15px] font-medium text-gray-900">
                    {doctor.name}
                  </p>
                  <p className="text-[13px] text-gray-600 mb-2">
                    {doctor.specialty}
                  </p>
                  <div className="flex items-center gap-4 text-[13px]">
                    <span className="text-gray-700 font-medium">
                      📅 {new Date(upcomingAppointment.date).toLocaleDateString('en-AU', { 
                        weekday: 'short', 
                        month: 'short', 
                        day: 'numeric' 
                      })}
                    </span>
                    <span className="text-gray-700 font-medium">
                      🕐 {upcomingAppointment.time}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-[13px] text-gray-600 mb-2">
                  Reason: {currentPatient.currentSymptoms?.chief}
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full rounded-xl"
                  onClick={() => navigate('/patient/appointment-details')}
                >
                  View Details
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Quick Actions */}
        <div>
          <h3 className="text-[16px] font-semibold text-gray-900 mb-3">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 gap-3">
            
            <button
              onClick={() => navigate('/patient/medical-history')}
              className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-[#667eea] hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-[#4A90E2]/10 rounded-xl flex items-center justify-center mb-2">
                <FileText className="w-5 h-5 text-[#4A90E2]" />
              </div>
              <p className="text-[14px] font-medium text-gray-900">
                Medical History
              </p>
              <p className="text-[11px] text-gray-500 mt-1">
                View records
              </p>
            </button>

            <button
              onClick={() => navigate('/patient/prescriptions')}
              className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-[#667eea] hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-[#667eea]/10 rounded-xl flex items-center justify-center mb-2">
                <Pill className="w-5 h-5 text-[#667eea]" />
              </div>
              <p className="text-[14px] font-medium text-gray-900">
                Prescriptions
              </p>
              <p className="text-[11px] text-gray-500 mt-1">
                {currentPatient.medicalHistory.currentMedications.length} active
              </p>
            </button>

            <button
              onClick={() => navigate('/patient/messages')}
              className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-[#667eea] hover:shadow-md transition-all relative"
            >
              <div className="w-10 h-10 bg-[#00C896]/10 rounded-xl flex items-center justify-center mb-2">
                <MessageSquare className="w-5 h-5 text-[#00C896]" />
              </div>
              <p className="text-[14px] font-medium text-gray-900">
                Messages
              </p>
              <p className="text-[11px] text-gray-500 mt-1">
                1 unread
              </p>
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <button
              onClick={() => navigate('/patient/appointments')}
              className="bg-white p-4 rounded-2xl border border-gray-200 hover:border-[#667eea] hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-[#E24A4A]/10 rounded-xl flex items-center justify-center mb-2">
                <Calendar className="w-5 h-5 text-[#E24A4A]" />
              </div>
              <p className="text-[14px] font-medium text-gray-900">
                Appointments
              </p>
              <p className="text-[11px] text-gray-500 mt-1">
                View schedule
              </p>
            </button>
          </div>
        </div>

        {/* Health Summary */}
        <Card>
          <CardContent>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[16px] font-semibold text-gray-900">
                Health Summary
              </h3>
              <button className="text-[13px] text-[#667eea] hover:underline">
                View full profile
              </button>
            </div>

            <div className="space-y-3">
              {/* Current Medications */}
              <div className="pb-3 border-b border-gray-100">
                <p className="text-[13px] font-medium text-gray-700 mb-2">
                  Current Medications
                </p>
                {currentPatient.medicalHistory.currentMedications.map((med, idx) => (
                  <div key={idx} className="flex items-start gap-2 mb-1">
                    <span className="text-[12px] text-gray-600">•</span>
                    <p className="text-[12px] text-gray-600">
                      {med.name} {med.dosage} - {med.frequency}
                    </p>
                  </div>
                ))}
              </div>

              {/* Allergies */}
              <div className="pb-3 border-b border-gray-100">
                <p className="text-[13px] font-medium text-gray-700 mb-2">
                  Allergies
                </p>
                {currentPatient.medicalHistory.allergies.map((allergy, idx) => (
                  <div key={idx} className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 bg-red-50 text-red-700 text-[11px] rounded-full">
                      {allergy.severity}
                    </span>
                    <p className="text-[12px] text-gray-600">
                      {allergy.name}
                    </p>
                  </div>
                ))}
              </div>

              {/* Medical Conditions */}
              <div>
                <p className="text-[13px] font-medium text-gray-700 mb-2">
                  Medical Conditions
                </p>
                {currentPatient.medicalHistory.pastConditions
                  .filter(c => c.status !== 'Resolved')
                  .map((condition, idx) => (
                    <div key={idx} className="flex items-start gap-2 mb-1">
                      <span className="text-[12px] text-gray-600">•</span>
                      <p className="text-[12px] text-gray-600">
                        {condition.condition} ({condition.status})
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
