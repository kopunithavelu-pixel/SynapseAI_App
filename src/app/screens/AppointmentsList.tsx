import { ArrowLeft, Calendar, Clock, MapPin, Phone, Video } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import { currentPatient, getDoctorById } from '../../shared/data/mockData';

export function AppointmentsList() {
  const navigate = useNavigate();
  
  const upcomingAppointments = currentPatient.appointments.filter(
    apt => apt.status === 'Scheduled'
  );

  const pastAppointments = [
    {
      id: 'APT_PAST_001',
      doctorId: 'DR001',
      date: '2025-12-15',
      time: '10:00',
      status: 'Completed',
      type: 'Follow-up'
    }
  ];

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-[#F5F7FA] flex flex-col relative overflow-auto mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center bg-white border-b border-[#E1E8ED] sticky top-0 z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A] pr-8">
          My Appointments
        </h2>
      </div>

      <div className="flex-1 px-6 py-6 space-y-6 overflow-auto">
        
        {/* Upcoming Appointments */}
        <div>
          <h3 className="text-[16px] font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#667eea]" />
            Upcoming
          </h3>
          
          {upcomingAppointments.length > 0 ? (
            <div className="space-y-3">
              {upcomingAppointments.map((apt) => {
                const doctor = getDoctorById(apt.doctorId);
                if (!doctor) return null;

                return (
                  <Card key={apt.id}>
                    <CardContent>
                      <div className="flex gap-4 mb-4">
                        <img
                          src={doctor.avatar}
                          alt={doctor.name}
                          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <p className="text-[15px] font-semibold text-gray-900">
                            {doctor.name}
                          </p>
                          <p className="text-[13px] text-gray-600 mb-1">
                            {doctor.specialty}
                          </p>
                          <div className="flex items-center gap-1 text-[12px] text-gray-500">
                            <MapPin className="w-3 h-3" />
                            <span>{doctor.hospital}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-100">
                        <div className="flex items-center gap-2 text-[13px] text-gray-700">
                          <Calendar className="w-4 h-4 text-[#667eea]" />
                          <span className="font-medium">
                            {new Date(apt.date).toLocaleDateString('en-AU', {
                              weekday: 'short',
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[13px] text-gray-700">
                          <Clock className="w-4 h-4 text-[#667eea]" />
                          <span className="font-medium">{apt.time}</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <p className="text-[12px] text-gray-500 mb-1">Reason for visit</p>
                        <p className="text-[13px] text-gray-900">
                          {currentPatient.currentSymptoms?.chief || apt.type}
                        </p>
                      </div>

                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          className="flex-1 rounded-xl"
                          onClick={() => navigate('/patient/appointment-details')}
                        >
                          View Details
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="rounded-xl"
                        >
                          Reschedule
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-8">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-[14px] text-gray-600 mb-4">
                  No upcoming appointments
                </p>
                <Button
                  size="sm"
                  onClick={() => navigate('/symptom-input')}
                  className="rounded-xl"
                >
                  Book an Appointment
                </Button>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Past Appointments */}
        <div>
          <h3 className="text-[16px] font-semibold text-gray-900 mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-gray-500" />
            Past Appointments
          </h3>
          
          <div className="space-y-3">
            {pastAppointments.map((apt) => {
              const doctor = getDoctorById(apt.doctorId);
              if (!doctor) return null;

              return (
                <Card key={apt.id} className="opacity-75">
                  <CardContent>
                    <div className="flex gap-3 items-center mb-3">
                      <img
                        src={doctor.avatar}
                        alt={doctor.name}
                        className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1">
                        <p className="text-[14px] font-medium text-gray-900">
                          {doctor.name}
                        </p>
                        <p className="text-[12px] text-gray-600">
                          {new Date(apt.date).toLocaleDateString('en-AU', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric'
                          })}
                        </p>
                      </div>
                      <span className="px-3 py-1 bg-green-50 text-green-700 text-[11px] rounded-full font-medium">
                        Completed
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full rounded-xl"
                      onClick={() => navigate('/patient/consultation-summary')}
                    >
                      View Summary
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <Card className="bg-gradient-to-br from-[#667eea] to-[#764ba2] text-white border-0">
          <CardContent className="text-center py-6">
            <h3 className="text-[18px] font-semibold mb-2">
              Need to See a Doctor?
            </h3>
            <p className="text-[13px] text-white/90 mb-4">
              Describe your symptoms and we'll help you book an appointment
            </p>
            <Button
              size="lg"
              className="w-full bg-white text-[#667eea] hover:bg-white/90 rounded-xl"
              onClick={() => navigate('/symptom-input')}
            >
              Start Consultation
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
