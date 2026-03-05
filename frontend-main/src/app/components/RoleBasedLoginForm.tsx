import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { api } from "../../services/api";


type Role = 'student' | 'faculty' | 'office' | 'admin';

interface RoleConfig {
  label: string;
  color: string;
  hoverColor: string;
  heading: string;
}

const roleConfigs: Record<Role, RoleConfig> = {
  student: {
    label: 'Student',
    color: '#2979FF',
    hoverColor: '#1565C0',
    heading: 'Student Login',
  },
  faculty: {
    label: 'Staff',
    color: '#00897B',
    hoverColor: '#00695C',
    heading: 'Staff Login',
  },
  office: {
    label: 'Office',
    color: '#EF6C00',
    hoverColor: '#E65100',
    heading: 'Office Login',
  },
  admin: {
    label: 'Admin',
    color: '#C62828',
    hoverColor: '#B71C1C',
    heading: 'Admin Login',
  },
};

export function RoleBasedLoginForm() {
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [errors, setErrors] = useState<{
    role?: string;
    email?: string;
    password?: string;
    credentials?: string;
  }>({});
  const [touched, setTouched] = useState<{
    email?: boolean;
    password?: boolean;
  }>({});

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validateForm = (): boolean => {
    const newErrors: typeof errors = {};

    if (!selectedRole) {
      newErrors.role = 'Please select a role';
    }

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ email: true, password: true });

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setErrors({});

    console.log("LOGIN DATA:", { email, password });

    try {
      const res = await api.post("/auth/login", { email, password });
      const { access_token, role } = res.data;

      localStorage.setItem("token", access_token);
      localStorage.setItem("role", role);

      // Redirect based on backend role (not selectedRole)
      if (role === "admin") navigate("/admin");
      else if (role === "faculty") navigate("/faculty");
      else if (role === "student") navigate("/student");
      else if (role === "office") navigate("/office");
      else navigate("/login");
    } catch (err: any) {
    setErrors({ credentials: err?.response?.data?.message || "Login failed" });
    } finally {
      setIsLoading(false);
    }
  };

  const handleEmailBlur = () => {
    setTouched({ ...touched, email: true });
    if (email && !validateEmail(email)) {
      setErrors({ ...errors, email: 'Please enter a valid email' });
    } else if (email) {
      const newErrors = { ...errors };
      delete newErrors.email;
      setErrors(newErrors);
    }
  };

  const handlePasswordBlur = () => {
    setTouched({ ...touched, password: true });
    if (password && password.length < 6) {
      setErrors({ ...errors, password: 'Password must be at least 6 characters' });
    } else if (password) {
      const newErrors = { ...errors };
      delete newErrors.password;
      setErrors(newErrors);
    }
  };

  const getInputBorderColor = (fieldName: 'email' | 'password'): string => {
    if (errors[fieldName] && touched[fieldName]) {
      return '#E53935'; // Error red
    }
    if (touched[fieldName] && !errors[fieldName]) {
      if (fieldName === 'email' && validateEmail(email)) {
        return '#43A047'; // Success green
      }
      if (fieldName === 'password' && password.length >= 6) {
        return '#43A047'; // Success green
      }
    }
    return '#E0E0E0'; // Default gray
  };

  const getFocusBorderColor = (): string => {
    return selectedRole ? roleConfigs[selectedRole].color : '#2979FF';
  };

  const isFormValid = selectedRole && email && password && !errors.email && !errors.password;

  return (
    <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#F5F7FA' }}>
      <div 
        className="w-full max-w-md p-8"
        style={{
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        }}
      >
        {/* Role Selection */}
        <div className="flex gap-2 mb-8">
          {(Object.keys(roleConfigs) as Role[]).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => {
                setSelectedRole(role);
                const newErrors = { ...errors };
                delete newErrors.role;
                setErrors(newErrors);
              }}
              className="flex-1 py-2.5 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: selectedRole === role ? roleConfigs[role].color : '#F5F5F5',
                color: selectedRole === role ? '#FFFFFF' : '#757575',
                fontWeight: selectedRole === role ? '600' : '500',
                border: `2px solid ${selectedRole === role ? roleConfigs[role].color : 'transparent'}`,
              }}
            >
              {roleConfigs[role].label}
            </button>
          ))}
        </div>

        {errors.role && (
          <div className="mb-4 p-3 rounded-lg" style={{ backgroundColor: '#FFEBEE', color: '#C62828' }}>
            <p className="text-sm">{errors.role}</p>
          </div>
        )}

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 
            className="text-3xl mb-2"
            style={{
              color: '#212121',
              fontWeight: '700',
            }}
          >
            {selectedRole ? roleConfigs[selectedRole].heading : 'College Management System'}
          </h1>
          <p style={{ color: '#757575' }}>
            {selectedRole ? `Sign in to your ${roleConfigs[selectedRole].label.toLowerCase()} account` : 'Please select a role to continue'}
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email Field */}
          <div>
            <label 
              htmlFor="email" 
              className="block mb-2 text-sm"
              style={{ color: '#424242', fontWeight: '500' }}
            >
              Email / Username
            </label>
            <input
              id="email"
              type="text"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (touched.email) {
                  const newErrors = { ...errors };
                  delete newErrors.email;
                  setErrors(newErrors);
                }
              }}
              onBlur={handleEmailBlur}
              className="w-full px-4 py-3 rounded-lg transition-all duration-200 outline-none"
              style={{
                border: `2px solid ${getInputBorderColor('email')}`,
                backgroundColor: '#FAFAFA',
              }}
              onFocus={(e) => {
                e.target.style.borderColor = getFocusBorderColor();
                e.target.style.backgroundColor = '#FFFFFF';
              }}
              onBlurCapture={(e) => {
                if (!touched.email) return;
                e.target.style.borderColor = getInputBorderColor('email');
                e.target.style.backgroundColor = '#FAFAFA';
              }}
              placeholder="Enter your email"
            />
            {errors.email && touched.email && (
              <p className="mt-1.5 text-sm" style={{ color: '#E53935' }}>
                {errors.email}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label 
              htmlFor="password" 
              className="block mb-2 text-sm"
              style={{ color: '#424242', fontWeight: '500' }}
            >
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (touched.password) {
                    const newErrors = { ...errors };
                    delete newErrors.password;
                    setErrors(newErrors);
                  }
                }}
                onBlur={handlePasswordBlur}
                className="w-full px-4 py-3 pr-12 rounded-lg transition-all duration-200 outline-none"
                style={{
                  border: `2px solid ${getInputBorderColor('password')}`,
                  backgroundColor: '#FAFAFA',
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = getFocusBorderColor();
                  e.target.style.backgroundColor = '#FFFFFF';
                }}
                onBlurCapture={(e) => {
                  if (!touched.password) return;
                  e.target.style.borderColor = getInputBorderColor('password');
                  e.target.style.backgroundColor = '#FAFAFA';
                }}
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
                style={{ color: '#757575' }}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && touched.password && (
              <p className="mt-1.5 text-sm" style={{ color: '#E53935' }}>
                {errors.password}
              </p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input
              id="remember"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded cursor-pointer"
              style={{
                accentColor: selectedRole ? roleConfigs[selectedRole].color : '#2979FF',
              }}
            />
            <label 
              htmlFor="remember" 
              className="ml-2 text-sm cursor-pointer select-none"
              style={{ color: '#616161' }}
            >
              Remember Me
            </label>
          </div>

          {/* Credentials Error */}
          {errors.credentials && (
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#FFEBEE' }}>
              <p className="text-sm" style={{ color: '#C62828' }}>
                {errors.credentials}
              </p>
            </div>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={!isFormValid || isLoading}
            className="w-full py-3.5 rounded-lg transition-all duration-200"
            style={{
              backgroundColor: isFormValid && selectedRole ? roleConfigs[selectedRole].color : '#BDBDBD',
              color: '#FFFFFF',
              fontWeight: '600',
              cursor: isFormValid && !isLoading ? 'pointer' : 'not-allowed',
              opacity: isFormValid ? 1 : 0.6,
            }}
            onMouseEnter={(e) => {
              if (isFormValid && selectedRole && !isLoading) {
                e.currentTarget.style.backgroundColor = roleConfigs[selectedRole].hoverColor;
              }
            }}
            onMouseLeave={(e) => {
              if (isFormValid && selectedRole) {
                e.currentTarget.style.backgroundColor = roleConfigs[selectedRole].color;
              }
            }}
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Footer */}
        <div className="mt-6 text-center">
          <a 
            href="#" 
            className="text-sm hover:underline"
            style={{ 
              color: selectedRole ? roleConfigs[selectedRole].color : '#2979FF',
            }}
          >
            Forgot Password?
          </a>
        </div>
      </div>
    </div>
  );
}
