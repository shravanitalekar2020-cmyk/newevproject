import React, { useState, useRef } from 'react';
import { ShieldCheck, Phone, CheckCircle2, AlertCircle, ArrowRight } from 'lucide-react';
import type { UserRole } from '../types';

interface SignInProps {
  onSignIn: (role: UserRole) => void;
}

export const SignIn: React.FC<SignInProps> = ({ onSignIn }) => {
  const [role, setRole] = useState<UserRole>('vehicle_owner');
  const [phoneNumber, setPhoneNumber] = useState('9876543210');
  const [otp, setOtp] = useState(['1', '2', '3', '4']);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const otpInputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) {
      // Handle paste
      const digits = value.replace(/\D/g, '').slice(0, 4).split('');
      const newOtp = [...otp];
      digits.forEach((d, i) => {
        newOtp[i] = d;
      });
      setOtp(newOtp);
      otpInputRefs[Math.min(digits.length, 3)].current?.focus();
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value.replace(/\D/g, '');
    setOtp(newOtp);
    setErrorMessage(null);

    // Auto-advance focus
    if (value && index < 3) {
      otpInputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      otpInputRefs[index - 1].current?.focus();
    }
  };

  const handleAutoFill = () => {
    setOtp(['1', '2', '3', '4']);
    setErrorMessage(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enteredOtp = otp.join('');
    if (enteredOtp !== '1234') {
      setErrorMessage('Invalid OTP code. Please enter demo code 1234.');
      return;
    }
    onSignIn(role);
  };

  return (
    <div className="min-h-[calc(100vh-100px)] flex items-center justify-center p-4 animate-fade-in-up">
      <div className="card-elevation-lg w-full max-w-md p-8 bg-[#111827]/95 border border-slate-800/90 rounded-2xl shadow-2xl backdrop-blur-xl">
        
        {/* Logo & Title */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white p-4 rounded-2xl mb-4 flex items-center justify-center shadow-lg shadow-emerald-500/25">
            <ShieldCheck className="w-10 h-10" />
          </div>
          <h2 className="text-2xl lg:text-3xl font-extrabold text-white sentence-case mb-1 tracking-wide">
            Battery guardian
          </h2>
          <p className="text-sm text-slate-400 sentence-case font-medium">
            IoT real-time battery thermal & safety telemetry
          </p>
        </div>

        {/* Role Switcher Toggle */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-300 mb-2 sentence-case">
            Account type
          </label>
          <div className="grid grid-cols-2 gap-1.5 bg-[#162032] p-1.5 rounded-full border border-slate-700/80">
            <button
              type="button"
              onClick={() => setRole('vehicle_owner')}
              className={`py-2 px-4 rounded-full text-xs font-extrabold transition-all sentence-case cursor-pointer ${
                role === 'vehicle_owner'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Vehicle owner
            </button>
            <button
              type="button"
              onClick={() => setRole('fleet_owner')}
              className={`py-2 px-4 rounded-full text-xs font-extrabold transition-all sentence-case cursor-pointer ${
                role === 'fleet_owner'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Fleet owner
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Phone Number Input */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5 sentence-case">
              Mobile number
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-emerald-400">
                <Phone className="w-4 h-4" />
              </div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter 10-digit mobile number"
                className="w-full pl-10 pr-4 py-2.5 bg-[#162032] border border-slate-700 rounded-xl text-sm font-bold text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-colors"
                required
              />
            </div>
          </div>

          {/* OTP Input Fields */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-slate-300 sentence-case">
                Enter 4-digit OTP
              </label>
              <button
                type="button"
                onClick={handleAutoFill}
                className="text-[11px] text-emerald-400 hover:text-emerald-300 hover:underline font-bold sentence-case cursor-pointer"
              >
                Auto-fill demo code (1234)
              </button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={otpInputRefs[index]}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-full h-12 text-center text-xl font-extrabold bg-[#162032] border border-slate-700 rounded-xl focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 text-white transition-colors"
                />
              ))}
            </div>
          </div>

          {/* Demo Mode Notice Banner */}
          <div className="p-3.5 bg-emerald-950/40 border border-emerald-500/30 rounded-xl flex items-start gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-xs text-emerald-300 font-semibold leading-relaxed sentence-case">
              Demo mode — OTP fixed to <strong>1234</strong>, instant one-click login enabled.
            </p>
          </div>

          {/* Error Message */}
          {errorMessage && (
            <div className="p-3 bg-rose-950/40 border border-rose-500/30 rounded-xl flex items-center gap-2 text-xs text-rose-300 font-bold">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
              <span className="sentence-case">{errorMessage}</span>
            </div>
          )}

          {/* Sign In Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-sm rounded-full shadow-lg shadow-emerald-500/25 transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 sentence-case"
          >
            <span>Sign in to dashboard</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
