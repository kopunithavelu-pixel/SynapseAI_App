import { ArrowLeft, Camera, Edit, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { useState } from 'react';

export function MedicareIntegration() {
  const navigate = useNavigate();
  const [scanned, setScanned] = useState(false);

  const handleScan = () => {
    // Simulate scanning
    setTimeout(() => {
      setScanned(true);
    }, 1000);
  };

  if (!scanned) {
    return (
      <div className="w-full max-w-[390px] h-full max-h-[844px] bg-black flex flex-col relative overflow-hidden mx-auto">
        
        {/* Header */}
        <div className="px-6 py-4 flex items-center">
          <button onClick={() => navigate(-1)} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Camera Viewfinder */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <p className="text-white text-center text-[16px] mb-8">
            Position your Medicare card within the frame
          </p>

          {/* Viewfinder Frame */}
          <div className="relative w-[320px] h-[200px] mb-8">
            <div className="absolute inset-0 border-2 border-dashed border-white rounded-xl"></div>
            {/* Corner Guides */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-xl"></div>
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-xl"></div>
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-xl"></div>
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-xl"></div>
          </div>

          <p className="text-white/70 text-center text-[14px] mb-12">
            We'll auto-fill your details securely
          </p>
        </div>

        {/* Bottom Buttons */}
        <div className="p-6 flex gap-3">
          <Button 
            size="lg" 
            className="flex-1 rounded-xl"
            onClick={handleScan}
          >
            <Camera className="w-5 h-5 mr-2" />
            Scan Card
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="flex-1 rounded-xl bg-white"
            onClick={() => setScanned(true)}
          >
            Manual Entry
          </Button>
        </div>
      </div>
    );
  }

  // Success State
  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A] pr-8">
          Medicare Card
        </h2>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 py-8">
        {/* Success Checkmark */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full bg-[#00C896]/10 flex items-center justify-center mb-4">
            <CheckCircle className="w-12 h-12 text-[#00C896]" />
          </div>
          <h2 className="text-[20px] font-semibold text-[#14171A]">
            Card Verified ✓
          </h2>
        </div>

        {/* Pre-filled Form */}
        <div className="space-y-4">
          <div>
            <label className="block text-[14px] font-medium text-[#14171A] mb-2">
              Medicare Number
            </label>
            <Input value="2756 •••• •••• 1" disabled />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#14171A] mb-2">
              Name
            </label>
            <Input value="Sarah Chen" />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#14171A] mb-2">
              Date of Birth
            </label>
            <Input value="15/03/1979" type="date" />
          </div>

          <div>
            <label className="block text-[14px] font-medium text-[#14171A] mb-2">
              IRN (Individual Reference Number)
            </label>
            <Input value="1" />
          </div>
        </div>

        {/* Rescan Link */}
        <button 
          className="mt-6 text-[14px] text-[#667eea] hover:underline"
          onClick={() => setScanned(false)}
        >
          Rescan Card
        </button>
      </div>

      {/* Fixed Bottom Button */}
      <div className="p-6 border-t border-[#E1E8ED] bg-white">
        <Button 
          size="lg" 
          variant="success"
          className="w-full rounded-xl"
          onClick={() => navigate('/symptom-input')}
        >
          Verify Details
        </Button>
      </div>
    </div>
  );
}
