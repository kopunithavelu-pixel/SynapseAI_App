import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Shield, ArrowLeft } from 'lucide-react';

export function PatientSignup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    dob: '',
    phone: '',
    medicareNumber: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateMedicareNumber = (value: string) => {
    // Australian Medicare number format: 2XXX XXXXX X
    const cleaned = value.replace(/\s/g, '');
    const regex = /^[2-6]\d{9}$/;
    return regex.test(cleaned);
  };

  const formatMedicareNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    if (cleaned.length <= 4) return cleaned;
    if (cleaned.length <= 9) return `${cleaned.slice(0, 4)} ${cleaned.slice(4)}`;
    return `${cleaned.slice(0, 4)} ${cleaned.slice(4, 9)} ${cleaned.slice(9, 10)}`;
  };

  const handleChange = (field: string, value: string) => {
    if (field === 'medicareNumber') {
      value = formatMedicareNumber(value);
    }
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    // Validation
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters';
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.medicareNumber.trim()) {
      newErrors.medicareNumber = 'Medicare number is required';
    } else if (!validateMedicareNumber(formData.medicareNumber)) {
      newErrors.medicareNumber = 'Invalid Medicare number format';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Success - navigate to security consent
    navigate('/security-consent');
  };

  return (
    <div className="w-full max-w-[390px] h-full max-h-[844px] bg-white flex flex-col relative overflow-auto mx-auto">
      
      {/* Header */}
      <div className="px-6 py-4 flex items-center border-b border-[#E1E8ED] sticky top-0 bg-white z-10">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ArrowLeft className="w-5 h-5 text-[#14171A]" />
        </button>
        <div className="flex-1 flex items-center justify-center gap-2 pr-8">
          <div className="w-8 h-8 bg-gradient-to-br from-[#667eea] to-[#764ba2] rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-[18px] font-semibold text-[#14171A]">
            Create Account
          </span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex-1 px-8 py-6 space-y-5">
        
        {/* Full Name */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Full Name
          </label>
          <Input
            type="text"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="John Smith"
          />
          {errors.name && (
            <p className="text-[12px] text-red-500 mt-1">{errors.name}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Email Address
          </label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="your.email@example.com"
          />
          {errors.email && (
            <p className="text-[12px] text-red-500 mt-1">{errors.email}</p>
          )}
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Date of Birth
          </label>
          <Input
            type="date"
            value={formData.dob}
            onChange={(e) => handleChange('dob', e.target.value)}
            max={new Date().toISOString().split('T')[0]}
          />
          {errors.dob && (
            <p className="text-[12px] text-red-500 mt-1">{errors.dob}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <Input
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="0412 345 678"
          />
          {errors.phone && (
            <p className="text-[12px] text-red-500 mt-1">{errors.phone}</p>
          )}
        </div>

        {/* Medicare Number */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Medicare Number
          </label>
          <Input
            type="text"
            value={formData.medicareNumber}
            onChange={(e) => handleChange('medicareNumber', e.target.value)}
            placeholder="2950 12345 6"
            maxLength={13}
          />
          <p className="text-[11px] text-gray-500 mt-1">
            Format: 2XXX XXXXX X
          </p>
          {errors.medicareNumber && (
            <p className="text-[12px] text-red-500 mt-1">{errors.medicareNumber}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Password
          </label>
          <div className="relative">
            <Input
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              placeholder="At least 6 characters"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-[13px] hover:text-gray-700"
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          {errors.password && (
            <p className="text-[12px] text-red-500 mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block text-[14px] font-medium text-gray-700 mb-2">
            Confirm Password
          </label>
          <Input
            type={showPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            placeholder="Re-enter password"
          />
          {errors.confirmPassword && (
            <p className="text-[12px] text-red-500 mt-1">{errors.confirmPassword}</p>
          )}
        </div>

        {/* Terms */}
        <div className="pt-2">
          <p className="text-[12px] text-gray-600 leading-relaxed">
            By creating an account, you agree to our{' '}
            <button type="button" className="text-[#667eea] hover:underline">
              Terms of Service
            </button>{' '}
            and{' '}
            <button type="button" className="text-[#667eea] hover:underline">
              Privacy Policy
            </button>
          </p>
        </div>

        {/* Submit Button */}
        <Button 
          size="lg" 
          className="w-full rounded-2xl shadow-lg shadow-[#4A90E2]/25 mt-6"
          type="submit"
        >
          Create Account
        </Button>

        {/* Sign In Link */}
        <div className="pt-4 pb-6 text-center">
          <p className="text-[14px] text-gray-600">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/patient/login')}
              className="text-[#667eea] font-medium hover:underline"
            >
              Sign in
            </button>
          </p>
        </div>
      </form>
    </div>
  );
}
