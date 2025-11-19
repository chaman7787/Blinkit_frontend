import React, { useState } from 'react';
import { Link, useNavigate  } from 'react-router-dom'; // Only if using React Router
import toast from 'react-hot-toast';
import axios from 'axios';
export default function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

   const handleSubmit = async (e) => {
    e.preventDefault();

    // if (formData.password !== formData.confirmPassword) {
    //   toast.error('Password and Confirm Password must be the same');
    //   return;
    // }

    try {
      const res = await axios.post('http://localhost:5002/api/user/login', formData);
      if (res.data.message) {
        toast.success('User Login Successfully');
        localStorage.setItem('accessToken',res.data.data.accesstoken);
        localStorage.setItem('refreshToken',res.data.data.refreshToken);
        setFormData({ email: '', password: ''}); 
        navigate('/');
      } else {
        toast.error('Unable to Login');
      }
    } catch (err) {
      console.log(err);
      toast.error('Server error');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-100 via-white to-green-50 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-6 sm:p-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-green-600 mb-6">
          Welcome Back
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full mt-1 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            />
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <div className="relative">
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                className="w-full mt-1 px-4 py-2 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-400 pr-10"
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-sm text-gray-500 cursor-pointer select-none"
              >
                {showPassword ? 'Hide' : 'Show'}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition duration-200 text-sm sm:text-base"
          >
            Login
          </button>
        </form>
          <div className="text-right mt-1">
    <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">
      Forgot Password?
    </Link>
  </div>

        {/* Register Redirect Link */}
        <p className="mt-4 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link to="/register" className="text-green-600 hover:underline font-medium">
            Register
          </Link>
        </p>
        
      </div>
      
    </div>
  );
}
