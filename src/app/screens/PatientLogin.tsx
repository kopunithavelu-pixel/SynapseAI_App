import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Shield, Lock, CheckCircle, Building2 } from 'lucide-react';

export function PatientLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('sarah.chen@email.com');
  const [password, setPassword] = useState('demo123');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In real app, would validate credentials
    // For demo, any email/password works
    navigate('/patient/home');
  };

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col relative overflow-hidden mx-auto">
      
      {/* Header with Logo */}
      <div className="px-8 pt-12 pb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-12 h-12 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-xl flex items-center justify-center">
            <Shield className="w-7 h-7 text-white" />
          </div>
        </div>
        <h1 className="text-[28px] font-bold text-center text-gray-900 mb-2">
          Synapse AI
        </h1>
        <p className="text-[16px] text-center text-gray-600">
          Welcome back
        </p>
      </div>

      {/* Login Form */}
      <div className="flex-1 px-8 flex flex-col">
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email Input */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your.email@example.com"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-[13px] hover:text-gray-700"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="flex justify-end">
            <button
              type="button"
              className="text-[14px] text-[#667eea] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <Button 
            size="lg" 
            className="w-full rounded-2xl shadow-lg shadow-[#4A90E2]/25 mt-6"
            type="submit"
          >
            Sign In
          </Button>
        </form>

        {/* Trust Badges */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#4A90E2]/10 flex items-center justify-center flex-shrink-0">
              <Building2 className="w-4 h-4 text-[#4A90E2]" />
            </div>
            <span className="text-[12px] text-gray-600">Medicare Integrated</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#667eea]/10 flex items-center justify-center flex-shrink-0">
              <CheckCircle className="w-4 h-4 text-[#667eea]" />
            </div>
            <span className="text-[12px] text-gray-600">ISO 27001 Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#4A90E2]/10 flex items-center justify-center flex-shrink-0">
              <Lock className="w-4 h-4 text-[#4A90E2]" />
            </div>
            <span className="text-[12px] text-gray-600">256-bit Encryption</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#667eea]/10 flex items-center justify-center flex-shrink-0">
              <Shield className="w-4 h-4 text-[#667eea]" />
            </div>
            <span className="text-[12px] text-gray-600">AU Health Compliant</span>
          </div>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Sign Up Link */}
        <div className="pb-8 text-center">
          <p className="text-[14px] text-gray-600">
            Don't have an account?{' '}
            <Link 
              to="/patient/signup" 
              className="text-[#667eea] font-medium hover:underline"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
