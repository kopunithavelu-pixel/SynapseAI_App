import { X, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';

export function TraditionalEMR() {
  const navigate = useNavigate();

  const tabs = [
    'Pathology Portal Login',
    'Radiology Results - NSW',
    'My Health Record',
    'Hospital Discharge Sum...',
    'Medicare Online',
    'eReferral',
    'Best Practice Software',
    'Clinical Guidelines',
  ];

  return (
    <div className="w-full h-full bg-[#F5F7FA] flex items-center justify-center p-8">
      {/* Desktop Browser Window */}
      <div className="w-full max-w-[1400px] h-full max-h-[900px] bg-white rounded-lg shadow-2xl flex flex-col overflow-hidden">
        
        {/* Browser Chrome */}
        <div className="bg-[#E1E8ED] px-4 py-2 flex items-center gap-2 border-b border-[#657786]/20">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#E24A4A]"></div>
            <div className="w-3 h-3 rounded-full bg-[#F5A623]"></div>
            <div className="w-3 h-3 rounded-full bg-[#00C896]"></div>
          </div>
          <div className="flex-1 bg-white rounded px-3 py-1 text-[11px] text-[#657786]">
            hospital-system.nsw.gov.au/patient-records
          </div>
        </div>

        {/* Browser Tabs - Cluttered */}
        <div className="bg-[#14171A] flex items-center overflow-x-auto">
          {tabs.map((tab, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-3 py-2 bg-[#657786] text-white text-[10px] border-r border-[#14171A] flex items-center gap-2 max-w-[140px]"
            >
              <span className="truncate">{tab}</span>
              <X className="w-3 h-3 flex-shrink-0" />
            </div>
          ))}
        </div>

        {/* Main Content Area */}
        <div className="flex-1 relative overflow-hidden bg-gradient-to-br from-[#F5F7FA] to-[#E1E8ED]">
          
          {/* Session Expired Modal (blocking) */}
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-2xl p-8 max-w-md w-full mx-4">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-8 h-8 text-[#E24A4A]" />
                <h2 className="text-[24px] font-bold text-[#14171A]">Session Expired</h2>
              </div>
              <p className="text-[16px] text-[#657786] mb-6">
                Please log in again to continue
              </p>
              <div className="space-y-4">
                <div>
                  <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                    Username
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-[#E1E8ED] rounded focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
                  />
                </div>
                <div>
                  <label className="block text-[14px] font-medium text-[#14171A] mb-2">
                    Password
                  </label>
                  <input
                    type="password"
                    className="w-full px-3 py-2 border border-[#E1E8ED] rounded focus:outline-none focus:ring-2 focus:ring-[#4A90E2]"
                  />
                </div>
                <div className="bg-[#E24A4A]/10 border border-[#E24A4A]/30 rounded p-3">
                  <p className="text-[14px] text-[#E24A4A] font-medium">
                    ✗ Incorrect password
                  </p>
                </div>
                <button className="w-full bg-[#4A90E2] text-white py-2 rounded hover:bg-[#357ABD]">
                  Login
                </button>
              </div>
            </div>
          </div>

          {/* Behind the modal - Basic Patient List (partially visible, blurred) */}
          <div className="p-6 blur-sm">
            <h1 className="text-[28px] font-bold text-[#14171A] mb-6">Patient List</h1>
            <div className="bg-white rounded-lg border border-[#E1E8ED] overflow-hidden">
              <table className="w-full">
                <thead className="bg-[#F5F7FA] border-b border-[#E1E8ED]">
                  <tr>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-[#657786]">Time</th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-[#657786]">Patient Name</th>
                    <th className="px-4 py-3 text-left text-[14px] font-medium text-[#657786]">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[...Array(8)].map((_, i) => (
                    <tr key={i} className="border-b border-[#E1E8ED]">
                      <td className="px-4 py-3 text-[14px] text-[#14171A]">9:{i}0 AM</td>
                      <td className="px-4 py-3 text-[14px] text-[#14171A]">Patient {i + 1}</td>
                      <td className="px-4 py-3">
                        <span className="text-[12px] px-2 py-1 bg-[#E24A4A]/10 text-[#E24A4A] rounded">
                          Running Late
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sticky Notes on Edges */}
          <div className="absolute top-4 right-4 w-32 h-32 bg-yellow-200 shadow-lg transform rotate-3 p-3">
            <p className="text-[10px] font-handwriting text-gray-800">
              Pathology Portal
              <br />
              User: mrodriguez
              <br />
              Pass: ••••••••
            </p>
          </div>
          <div className="absolute top-32 right-6 w-28 h-28 bg-yellow-300 shadow-lg transform -rotate-6 p-3">
            <p className="text-[10px] font-handwriting text-gray-800">
              eReferral
              <br />
              https://refer...
              <br />
              Token: ABC123
            </p>
          </div>
        </div>

        {/* Taskbar (bottom) - Many Windows */}
        <div className="bg-[#14171A] px-2 py-1 flex items-center gap-1 overflow-x-auto">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-2 py-1 bg-[#657786] rounded-sm"
              title={`Window ${i + 1}`}
            >
              <div className="w-4 h-4 bg-white/20 rounded-sm"></div>
            </div>
          ))}
        </div>

        {/* Time Indicator */}
        <div className="absolute bottom-16 right-4 bg-white/90 backdrop-blur-sm rounded-lg shadow-lg px-4 py-2 border-2 border-[#E24A4A]">
          <p className="text-[12px] font-medium text-[#E24A4A]">⏰ 9:15 AM - Running Behind Schedule</p>
        </div>
      </div>

      {/* Comparison Button */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2">
        <Button 
          size="lg"
          variant="secondary"
          className="shadow-2xl"
          onClick={() => navigate('/doctor-dashboard')}
        >
          See Synapse AI Solution →
        </Button>
      </div>
    </div>
  );
}
