import { ArrowLeft, Lock, Building2, UserCheck, Shield } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Card, CardContent } from '../components/Card';
import * as Switch from '@radix-ui/react-switch';
import { useState } from 'react';

export function SecurityConsent() {
  const navigate = useNavigate();
  const [healthRecordAccess, setHealthRecordAccess] = useState(true);
  const [medicareLink, setMedicareLink] = useState(true);

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center border-b border-[#E1E8ED]">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <h2 className="flex-1 text-center text-[18px] font-semibold text-[#14171A] pr-8">
          Your Privacy Matters
        </h2>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {/* Central Illustration */}
        <div className="flex justify-center mb-8">
          <div className="w-[120px] h-[120px] rounded-full bg-gradient-to-br from-[#667eea] to-[#764ba2] flex items-center justify-center">
            <div className="relative">
              <Shield className="w-16 h-16 text-white" strokeWidth={1.5} />
              <Lock className="w-6 h-6 text-white absolute -bottom-1 -right-1" />
            </div>
          </div>
        </div>

        {/* Security Feature Cards */}
        <div className="space-y-4 mb-6">
          <Card>
            <CardContent className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#4A90E2]/10 flex items-center justify-center">
                <Lock className="w-6 h-6 text-[#4A90E2]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[18px] font-semibold text-[#14171A] mb-1">
                  Bank-Level Encryption
                </h3>
                <p className="text-[14px] text-[#657786]">
                  Your data is encrypted end-to-end
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#00C896]/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-[#00C896]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[18px] font-semibold text-[#14171A] mb-1">
                  Medicare Secure
                </h3>
                <p className="text-[14px] text-[#657786]">
                  Direct integration with Australian Medicare
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#667eea]/10 flex items-center justify-center">
                <UserCheck className="w-6 h-6 text-[#667eea]" />
              </div>
              <div className="flex-1">
                <h3 className="text-[18px] font-semibold text-[#14171A] mb-1">
                  Your Control
                </h3>
                <p className="text-[14px] text-[#657786]">
                  You decide what to share
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Toggle Switches */}
        <div className="space-y-4 mb-6">
          <Card>
            <CardContent className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-[16px] font-medium text-[#14171A]">
                  Access My Health Record
                </p>
              </div>
              <Switch.Root
                checked={healthRecordAccess}
                onCheckedChange={setHealthRecordAccess}
                className="w-11 h-6 bg-[#E1E8ED] rounded-full relative data-[state=checked]:bg-[#4A90E2] transition-colors"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
              </Switch.Root>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-[16px] font-medium text-[#14171A]">
                  Link Medicare Card
                </p>
              </div>
              <Switch.Root
                checked={medicareLink}
                onCheckedChange={setMedicareLink}
                className="w-11 h-6 bg-[#E1E8ED] rounded-full relative data-[state=checked]:bg-[#4A90E2] transition-colors"
              >
                <Switch.Thumb className="block w-5 h-5 bg-white rounded-full transition-transform duration-100 translate-x-0.5 will-change-transform data-[state=checked]:translate-x-[22px] shadow-sm" />
              </Switch.Root>
            </CardContent>
          </Card>
        </div>

        {/* Footer Text */}
        <div className="bg-[#F5F7FA] rounded-lg p-4 mb-6">
          <p className="text-[12px] text-[#657786] text-center">
            Protected by{' '}
            <a href="#" className="text-[#4A90E2] underline">
              Australian Privacy Principles
            </a>
          </p>
        </div>
      </div>

      {/* Fixed Bottom Button */}
      <div className="p-6 border-t border-[#E1E8ED] bg-white">
        <Button 
          size="lg" 
          className="w-full rounded-xl"
          onClick={() => navigate('/medicare-integration')}
        >
          Continue
        </Button>
      </div>
    </div>
  );
}
