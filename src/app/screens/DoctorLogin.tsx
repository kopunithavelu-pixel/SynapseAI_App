import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Sparkles, Info } from 'lucide-react';

export function DoctorLogin() {
  const navigate = useNavigate();
  const [employeeId, setEmployeeId] = useState('DR2024001');
  const [password, setPassword] = useState('demo123');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In demo, credentials are pre-filled - just login
    navigate('/doctor/dashboard');
  };

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#F5F7FA] to-[#E8EDF5] flex items-center justify-center p-8">
      
      <div className="w-full max-w-[480px] bg-white rounded-3xl shadow-2xl p-10">
        
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center gap-2 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-xl flex items-center justify-center shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-[32px] font-bold text-gray-900 mb-2">
            Synapse AI
          </h1>
          <p className="text-[16px] text-gray-600">
            Doctor Portal
          </p>
        </div>

        {/* Demo Notice */}
        <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-[13px] text-blue-900 font-medium mb-1">
              Demo Mode
            </p>
            <p className="text-[12px] text-blue-700 leading-relaxed">
              Credentials are pre-filled for demonstration. Simply click "Login to Dashboard" to proceed.
            </p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          
          {/* Employee ID */}
          <div>
            <label className="block text-[14px] font-medium text-gray-700 mb-2">
              Employee ID
            </label>
            <Input
              type="text"
              value={employeeId}
              onChange={(e) => setEmployeeId(e.target.value)}
              placeholder="DR2024XXX"
              required
              className="bg-gray-50"
            />
          </div>

          {/* Password */}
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
                className="bg-gray-50"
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

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-4 h-4 text-[#667eea] border-gray-300 rounded focus:ring-[#667eea]"
                defaultChecked
              />
              <span className="text-[13px] text-gray-600">Remember me</span>
            </label>
            <button
              type="button"
              className="text-[13px] text-[#667eea] hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <Button 
            size="lg" 
            className="w-full rounded-xl shadow-lg shadow-[#667eea]/25 mt-6"
            type="submit"
          >
            Login to Dashboard
          </Button>
        </form>

        {/* Security Notice */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center justify-center gap-6 text-[11px] text-gray-500">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Secure Connection</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>256-bit Encrypted</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <p className="text-[11px] text-gray-500">
            © 2026 Synapse AI. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
