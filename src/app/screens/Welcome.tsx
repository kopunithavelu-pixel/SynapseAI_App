import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Shield, Lock, CheckCircle, Building2 } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';

export function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col relative overflow-hidden mx-auto">
      
      {/* Hero Image with Gradient Overlay */}
      <div className="relative h-[45%] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#4A90E2] via-[#667eea] to-[#667eea] opacity-30 z-10"></div>
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1691935444011-6dc287f96586?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwYXRpZW50JTIwY29uc3VsdGF0aW9uJTIwaWxsdXN0cmF0aW9uJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3NzA1MzMxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Doctor and patient consultation"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content Section */}
      <div className="flex-1 px-8 py-10 flex flex-col">
        {/* Headline and Subheadline */}
        <div className="mb-8">
          <h1 className="text-[28px] leading-[1.2] font-semibold text-gray-900 mb-3 tracking-tight">
            Your Health Journey, Simplified
          </h1>
          <p className="text-[16px] leading-[1.5] text-gray-600 font-normal">
            Secure. Private. Doctor-Ready.
          </p>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          {/* Medicare Integrated */}
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#4A90E2]/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-[#4A90E2]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] leading-[1.4] font-medium text-gray-900">
                Medicare Integrated
              </p>
            </div>
          </div>

          {/* ISO 27001 Certified */}
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#667eea]/10 flex items-center justify-center">
              <CheckCircle className="w-5 h-5 text-[#667eea]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] leading-[1.4] font-medium text-gray-900">
                ISO 27001 Certified
              </p>
            </div>
          </div>

          {/* 256-bit Encryption */}
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#4A90E2]/10 flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#4A90E2]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] leading-[1.4] font-medium text-gray-900">
                256-bit Encryption
              </p>
            </div>
          </div>

          {/* Australian Health Compliant */}
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#667eea]/10 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#667eea]" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] leading-[1.4] font-medium text-gray-900">
                Australian Health Compliant
              </p>
            </div>
          </div>
        </div>

        {/* Spacer to push button to bottom */}
        <div className="flex-1"></div>

        {/* CTA Button */}
        <Button 
          size="lg" 
          className="w-full rounded-2xl shadow-lg shadow-[#4A90E2]/25"
          onClick={() => navigate('/patient/signup')}
        >
          Get Started
        </Button>
        
        {/* Sign in link */}
        <button 
          className="mt-4 text-[14px] text-[#667eea] text-center w-full hover:underline"
          onClick={() => navigate('/patient/login')}
        >
          Already have an account? Sign in
        </button>
      </div>
    </div>
  );
}
