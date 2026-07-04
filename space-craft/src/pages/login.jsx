import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import AnimatedPage from './animatedpage';
function Login({ setUser, registeredUsers , t}) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState("");
  const navigate = useNavigate();
  const [eye, setEye] = useState(false);
    const seepass=()=>{
    setEye(!eye);
  };
 const handleLogin = (e) => {
    e.preventDefault();

    const userFound = registeredUsers.find(u => u.email === email);

    if (!userFound) {
      toast.error("Email not found. Please sign up!");
      return;
    }

    if (userFound.password !== password) {
      toast.error("Incorrect password.");
      return;
    }

    setUser(userFound);
    toast.success("Welcome back!");

    // Check for admin role and navigate accordingly
    if (userFound.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/');
    }
  };

  return (
    <AnimatedPage>
      <div className="max-w-md mx-auto mt-20 px-4 mb-20">
      <div className="bg-white dark:bg-[#2d2520] p-8 rounded-xl border border-gray-200 dark:border-[#3e332c] shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-2 dark:text-white">{t.welcomeBack}</h1>
        <p className="text-center text-gray-500 dark:text-gray-400 mb-8">{t.pleaseSignInToYourAccount}</p>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold mb-2 dark:text-white">{t.emailAdress}</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#3e332c] bg-gray-50 dark:bg-[#1a1a1a] dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-bold mb-2 dark:text-white">{t.password}</label>
           <div className='flex items-center relative'>
                         <input 
                         type={eye? "text" : "password"} 
                         required
                         value={password}
                         onChange={(e) => {
             setPassword(e.target.value);
             setPasswordError("");
           }}
                         className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#3e332c] bg-gray-50 dark:bg-[#1a1a1a] dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors"
                         placeholder="••••••••" 
                       /> <FaEye  className='text-2xl absolute text-gray-400 flex  right-3 top-1/2 -translate-y-1/2' style={{display: eye ? "none" : "block" }} onClick={seepass}/>
                       <FaEyeSlash  className='text-2xl absolute text-gray-400 flex  right-3 top-1/2 -translate-y-1/2' style={{display: eye? "block" : "none"}} onClick={seepass}/>
                       </div>
          </div>

          <div className="flex justify-between items-center text-sm">
            <label className="flex items-center gap-2 cursor-pointer dark:text-gray-300">
              <input type="checkbox" className="rounded" />{t.rememberMe}
            </label>
            <Link to="/forgotPassword" className="font-bold hover:underline dark:text-white">
  {t.forgotPassword}?
</Link>
          </div>

          <button 
            type="submit"
            className="w-full py-4 bg-black text-white dark:bg-white dark:text-black font-bold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-md"
          >
            {t.signIn}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          {t.dontHaveAnAccount}?{' '}
          <Link to="/register" className="text-black dark:text-white font-bold hover:underline">
            {t.signUpHere}
          </Link>
        </p>
      </div>
    </div>
    </AnimatedPage>
    
  );
}

export default Login;