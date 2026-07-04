import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AnimatedPage from './animatedpage';
function ForgotPassword({ registeredUsers }) {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  const handleNext = (e) => {
    e.preventDefault();
    const userExists = registeredUsers.find(u => u.email === email);
    if (userExists) {
      localStorage.setItem('resetEmail', email); // Save email for next steps
      navigate('/verifyCode');
    } else {
      toast.error("Email not found.");
    }
  };

  return (
    <AnimatedPage>
          <div className="max-w-md mx-auto my-20 p-8 bg-white dark:bg-[#2d2520] rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 dark:text-white">Enter your email address</h2>
      <form onSubmit={handleNext}>
        <input type="email" required className="w-full p-3 mb-4 border rounded" 
               onChange={(e) => setEmail(e.target.value)} />
        <button type="submit" className="w-full py-3 bg-black text-white rounded">Submit</button>
      </form>
    </div>
    </AnimatedPage>
  
  );
}
export default ForgotPassword;