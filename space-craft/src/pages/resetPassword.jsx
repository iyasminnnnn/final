import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaEye, FaEyeSlash } from "react-icons/fa";
import AnimatedPage from './animatedpage';
function ResetPassword({ registeredUsers, setRegisteredUsers }) {
  const [pass, setPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');
  
  // Independent visibility states
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  
  const navigate = useNavigate();

  const validatePassword = (password) => {
    // 8+ chars, 1 capital, 1 lower, 1 digit, 1 special (@$!%*?&)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  };

  const handleConfirm = (e) => {
    e.preventDefault();
    
    if (pass !== confirmPass) {
      setError("Passwords do not match!");
      return;
    }
    
    if (!validatePassword(pass)) {
      setError("Password must be at least 8 characters long, include a capital letter, a lowercase letter, a digit, and a special character (@$!%*?&).");
      return;
    }

    const email = localStorage.getItem('resetEmail');
    setRegisteredUsers(prev => prev.map(u => u.email === email ? {...u, password: pass} : u));
    
    localStorage.removeItem('resetEmail');
    toast.success("Password updated successfully!");
    navigate('/login');
  };

  return (
    <AnimatedPage>
        <div className="max-w-md mx-auto my-20 p-8 bg-white dark:bg-[#2d2520] rounded-xl border border-gray-200 dark:border-[#3e332c] shadow-lg">
      <h2 className="text-2xl font-bold mb-6 dark:text-white">Change Password</h2>
      
      <form onSubmit={handleConfirm}>
        {/* New Password Input */}
        <div className="relative mb-4">
          <input 
            type={showPass ? "text" : "password"} 
            placeholder="New Password" 
            required 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#3e332c] bg-gray-50 dark:bg-[#1a1a1a] dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors" 
            onChange={(e) => { setPass(e.target.value); setError(''); }} 
          />
          <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {showPass ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
          </button>
        </div>

        {/* Re-type Password Input */}
        <div className="relative mb-4">
          <input 
            type={showConfirmPass ? "text" : "password"} 
            placeholder="Re-type Password" 
            required 
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#3e332c] bg-gray-50 dark:bg-[#1a1a1a] dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors" 
            onChange={(e) => { setConfirmPass(e.target.value); setError(''); }} 
          />
          <button type="button" onClick={() => setShowConfirmPass(!showConfirmPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {showConfirmPass ? <FaEyeSlash size={20} /> : <FaEye size={20} />}
          </button>
        </div>

        {/* Validation Error Message */}
        {error && (
          <div className="text-red-600 dark:text-red-400 text-sm mb-4 p-3 bg-red-100 dark:bg-red-900/40 border border-red-200 dark:border-red-800 rounded-lg">
            {error}
          </div>
        )}

        <button type="submit" className="w-full py-3 bg-black text-white dark:bg-white dark:text-black font-bold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
          Confirm
        </button>
      </form>
    </div>
    </AnimatedPage>
    
  );
}

export default ResetPassword;