'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Zap,
  ShieldCheck,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Info,
  Github,
  Chrome,
  Users
} from 'lucide-react';

const LetterRainAuth = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [email, setEmail] = useState('');
  const [isEmailValid, setIsEmailValid] = useState(false);
  const [debugVisible, setDebugVisible] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate login process
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);

      setTimeout(() => {
        // Redirect logic here
        console.log('Redirecting to dashboard...');
      }, 1000);
    }, 2000);
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmail(value);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    setIsEmailValid(emailRegex.test(value));
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle debug with Ctrl+D
      if (e.ctrlKey && e.key === 'd') {
        e.preventDefault();
        setDebugVisible(prev => !prev);
      }

      // Focus email with Alt+E
      if (e.altKey && e.key === 'e') {
        e.preventDefault();
        const emailInput = document.getElementById('email');
        if (emailInput) emailInput.focus();
      }

      // Focus password with Alt+P
      if (e.altKey && e.key === 'p') {
        e.preventDefault();
        const passwordInput = document.getElementById('password');
        if (passwordInput) passwordInput.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        .matrix-rain {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
          overflow: hidden;
        }
        
        .matrix-letter {
          position: absolute;
          color: rgba(255, 255, 255, 0.5);
          font-family: 'Inter', monospace;
          font-weight: 600;
          font-size: 14px;
          text-shadow: 0 0 10px rgba(255, 255, 255, 0.3);
          user-select: none;
          pointer-events: none;
          transition: color 0.3s ease;
        }
        
        .matrix-letter.physics-active {
          color: rgba(99, 102, 241, 0.9);
          text-shadow: 0 0 20px rgba(99, 102, 241, 0.8), 0 0 40px rgba(99, 102, 241, 0.4);
          animation: physicsGlow 2s ease-out forwards;
        }
        
        .matrix-letter.falling {
          animation: fall linear infinite;
          opacity: 0;
        }
        
        @keyframes fall {
          0% {
            transform: translateY(-100px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          90% {
            opacity: 1;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }
        
        @keyframes physicsGlow {
          0% {
            transform: scale(1);
            filter: brightness(1);
          }
          50% {
            transform: scale(1.1);
            filter: brightness(1.5);
          }
          100% {
            transform: scale(0.8);
            filter: brightness(0.7);
            opacity: 0.6;
          }
        }
        
        .login-container {
          position: relative;
          z-index: 10;
        }
        
        .login-container::before {
          content: '';
          position: absolute;
          inset: -20px;
          border: 2px solid transparent;
          border-radius: 24px;
          background: linear-gradient(45deg, rgba(99, 102, 241, 0.3), rgba(168, 85, 247, 0.3), rgba(236, 72, 153, 0.3)) border-box;
          mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
          mask-composite: exclude;
          opacity: 0;
          transition: opacity 0.3s ease;
          pointer-events: none;
        }
        
        .login-container.protected::before {
          opacity: 1;
          animation: shieldPulse 1s ease-out;
        }
        
        @keyframes shieldPulse {
          0% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 1; }
        }
        
        .fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .slide-up {
          animation: slideUp 0.6s ease-out forwards;
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .ripple {
          position: relative;
          overflow: hidden;
        }
        
        .ripple::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.2);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .ripple:active::after {
          width: 300px;
          height: 300px;
        }
        
        .floating {
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .glow {
          box-shadow: 0 0 20px rgba(99, 102, 241, 0.3), 0 0 40px rgba(99, 102, 241, 0.2);
        }
        
        .input-focus {
          transition: all 0.3s ease;
        }
        
        .input-focus:focus {
          transform: scale(1.02);
          box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.2), 0 8px 25px -5px rgba(0, 0, 0, 0.4);
        }
        
        .security-indicator {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 4px 8px;
          background: rgba(34, 197, 94, 0.15);
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 12px;
          font-size: 11px;
          font-weight: 500;
          color: rgb(34, 197, 94);
        }
        
        .physics-debug {
          position: fixed;
          top: 10px;
          left: 10px;
          background: rgba(0, 0, 0, 0.8);
          color: white;
          padding: 8px;
          border-radius: 6px;
          font-family: monospace;
          font-size: 12px;
          z-index: 1000;
        }
        
        .collision-spark {
          position: absolute;
          width: 4px;
          height: 4px;
          background: radial-gradient(circle, rgba(99, 102, 241, 1) 0%, transparent 70%);
          border-radius: 50%;
          pointer-events: none;
          animation: spark 0.6s ease-out forwards;
        }
        
        @keyframes spark {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(8);
            opacity: 0;
          }
        }
      `}</style>

      <div className="font-inter bg-gray-950 min-h-screen flex items-center justify-center antialiased relative">
        {/* Physics Debug Panel */}
        {debugVisible && (
          <div className="physics-debug">
            Active Bodies: <span id="body-count">0</span><br />
            Collisions: <span id="collision-count">0</span><br />
            FPS: <span id="fps">0</span>
          </div>
        )}

        {/* Matrix Rain Animation */}
        <MatrixRain />

        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-gray-800 via-gray-900 to-gray-950 opacity-40"></div>

        {/* Login Container */}
        <div className="login-container w-full max-w-md px-6" id="login-container">


          {/* Login Form */}
          <div className="bg-gray-800/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/10 p-6 slide-up relative overflow-hidden" style={{ animationDelay: '0.2s' }} id="login-box">

            {/* Logo Section */}
            <div className="text-center mb-8 fade-in floating">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-linear-to-br from-indigo-600 to-purple-600 rounded-2xl mb-4 shadow-xl glow relative overflow-hidden">
                <Zap className="w-8 h-8 text-white relative z-10" />
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-purple-600 opacity-20"></div>
              </div>
              <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Sign In</h1>
             
              <div className="flex items-center justify-center gap-2 mt-3">
                <div className="security-indicator">
                  <ShieldCheck className="w-3 h-3" />
                  <span>Protected Session</span>
                </div>
              </div>
            </div>

            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-linear-to-br from-indigo-600/10 via-transparent to-purple-600/10 pointer-events-none"></div>

            <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
              {/* Email Field */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-gray-200 flex items-center gap-2">
                  Email address
                  <span className="text-xs text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={email}
                    onChange={handleEmailChange}
                    className="input-focus w-full px-4 py-3 pl-12 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-700 focus:bg-gray-600 hover:border-white/10 text-white placeholder-gray-300"
                    placeholder="emma.chen@company.com"
                  />
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2">
                    <div
                      className={`w-2 h-2 bg-green-500 rounded-full transition-opacity duration-300 ${isEmailValid ? 'opacity-100' : 'opacity-0'
                        }`}
                    />
                  </div>
                </div>
              </div>

              {/* Password Field */}
              <div className="space-y-2">
                <label htmlFor="password" className="text-sm font-medium text-gray-200 flex items-center gap-2">
                  Password
                  <span className="text-xs text-red-400">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    required
                    className="input-focus w-full px-4 py-3 pl-12 pr-12 border border-white/10 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all duration-300 bg-gray-700 focus:bg-gray-600 hover:border-white/10 text-white placeholder-gray-300"
                    placeholder="••••••••"
                  />
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-300" />
                  <button
                    type="button"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-200 transition-colors p-1 rounded-md hover:bg-gray-600"
                    onClick={togglePasswordVisibility}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-indigo-600 border-white/10 bg-gray-700 rounded focus:ring-indigo-500 focus:ring-2 transition-all duration-200"
                  />
                  <span className="ml-2 text-sm text-gray-300">Remember me for 30 days</span>
                </label>
                <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300 font-medium transition-colors hover:underline">
                  Forgot password?
                </a>
              </div>

              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isSubmitting || isSuccess}
                className="ripple w-full bg-linear-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-xl font-medium hover:from-indigo-500 hover:to-purple-500 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Signing in...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <svg className="w-4 h-4 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    <span className="text-green-400">Success!</span>
                  </>
                ) : (
                  <>
                    <span>Sign in securely</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>


              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-3 bg-gray-800 text-gray-300 font-medium">Or continue with</span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                <button type="button" className="ripple flex items-center justify-center px-4 py-3 border border-white/10 rounded-xl hover:bg-gray-700 transition-all duration-200 hover:border-white/10 hover:-translate-y-0.5 hover:shadow-md group">
                  <Github className="w-5 h-5 text-gray-200 group-hover:text-white transition-colors" />
                  <span className="ml-2 text-sm font-medium text-gray-200 group-hover:text-white transition-colors">GitHub</span>
                </button>
                <button type="button" className="ripple flex items-center justify-center px-4 py-3 border border-white/10 rounded-xl hover:bg-gray-700 transition-all duration-200 hover:border-white/10 hover:-translate-y-0.5 hover:shadow-md group">
                  <Chrome className="w-5 h-5 text-gray-200 group-hover:text-indigo-400 transition-colors" />
                  <span className="ml-2 text-sm font-medium text-gray-200 group-hover:text-indigo-400 transition-colors">Google</span>
                </button>
              </div>
            </form>
          </div>

          {/* Sign Up Link */}
          <div className="text-center mt-6 fade-in" style={{ animationDelay: '0.4s' }}>
            <p className="text-sm text-gray-300">
              Don't have an account?
              <a href="#" className="text-indigo-400 font-medium hover:text-indigo-300 transition-colors hover:underline ml-1">
                Start your free trial
              </a>
            </p>
          </div>


        </div>
      </div>
    </>
  );
};

// Componente para Matrix Rain
const MatrixRain = () => {
  const matrixRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matrixRef.current) return;

    const matrixContainer = matrixRef.current;
    const characters = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ';

    const createMatrixLetter = () => {
      const letter = document.createElement('div');
      letter.className = 'matrix-letter';
      letter.textContent = characters[Math.floor(Math.random() * characters.length)];
      letter.style.left = Math.random() * window.innerWidth + 'px';
      letter.style.top = '-20px';

      matrixContainer.appendChild(letter);

      // Regular falling animation
      letter.classList.add('falling');
      letter.style.animationDuration = (Math.random() * 3 + 4) + 's';
      letter.style.animationDelay = Math.random() * 2 + 's';

      setTimeout(() => {
        if (letter.parentNode) {
          letter.remove();
        }
      }, 8000);
    };

    // Create letters at intervals
    const interval = setInterval(createMatrixLetter, 200);

    return () => {
      clearInterval(interval);
    };
  }, []);

  return <div className="matrix-rain" ref={matrixRef}></div>;
};

export default LetterRainAuth;