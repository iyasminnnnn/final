import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AnimatedPage from './animatedpage';
function VerifyCode() {
  const [code, setCode] = useState('');
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();
    if (code === "1234") { // Mock verification
      navigate('/resetPassword');
    } else {
      toast.error("Invalid verification code.");
    }
  };

  return (
    <AnimatedPage>
            <div className="max-w-md mx-auto my-20 p-8 bg-white dark:bg-[#2d2520] rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 dark:text-white">We'll send you a verification code</h2>
      <form onSubmit={handleVerify}>
        <input type="text" placeholder="Enter code" required className="w-full p-3 mb-4 border rounded" 
               onChange={(e) => setCode(e.target.value)} />
        <button type="submit" className="w-full py-3 bg-black text-white rounded">Verify</button>
      </form>
    </div>
    </AnimatedPage>

  );
}
export default VerifyCode;