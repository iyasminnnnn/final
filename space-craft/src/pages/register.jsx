import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import AnimatedPage from './animatedpage';
function Register({ setUser, registeredUsers, setRegisteredUsers, t }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");
  const [eye, setEye] = useState(false);
  const seepass = () => {
    setEye(!eye);
  };

  const handleRegister = (e) => {
    e.preventDefault();

    // Case-insensitive check to see if email already exists in our persistent list
    const emailExists = registeredUsers.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (emailExists) {
      toast.error("Email already exists! Please login instead.");
      return;
    }
    // Password validation
    const passwordRegex =
      /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>_\-+=~`[\]\\\/]).{8,}$/;

    if (!passwordRegex.test(password)) {
      setPasswordError(
        "Password must be at least 8 characters long and contain one uppercase letter, one number, and one special character."
      );
      return;
    }

    setPasswordError("");
    const newUser = {
      name,
      email,
      password,
      role: registeredUsers.length === 0 ? "admin" : "user",
      memberSince: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    };

    setRegisteredUsers([...registeredUsers, newUser]);
    setUser(newUser);
    toast.success("Account created!");
    navigate('/');
  };

  return (
    <AnimatedPage>
      <div className="max-w-md mx-auto mt-20 px-4 mb-20">
        <div className="bg-white dark:bg-[#2d2520] p-8 rounded-xl border border-gray-200 dark:border-[#3e332c] shadow-lg">
          <h1 className="text-3xl font-bold text-center mb-2 dark:text-white">{t.createAccount}</h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-8">{t.joinSpaceCraftRightNow}</p>

          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-bold mb-2 dark:text-white">{t.fullName}</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#3e332c] bg-gray-50 dark:bg-[#1a1a1a] dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors"
                placeholder="John Doe"
              />
            </div>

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
                  type={eye ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError("");
                  }}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-[#3e332c] bg-gray-50 dark:bg-[#1a1a1a] dark:text-white focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition-colors"
                  placeholder="••••••••"
                /> <FaEye className='text-2xl absolute text-gray-400 flex  right-3 top-1/2 -translate-y-1/2' style={{ display: eye ? "none" : "block" }} onClick={seepass} />
                <FaEyeSlash className='text-2xl absolute text-gray-400 flex  right-3 top-1/2 -translate-y-1/2' style={{ display: eye ? "block" : "none" }} onClick={seepass} />
              </div>

              {passwordError && (
                <div className="mt-2 rounded-lg bg-red-100 dark:bg-red-900/40 border border-red-300 dark:border-red-700 px-3 py-2 text-sm text-red-700 dark:text-red-300">
                  {passwordError}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-4 mt-4 bg-black text-white dark:bg-white dark:text-black font-bold rounded-lg hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors shadow-md"
            >
              {t.createAnAccount}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
            {t.alreadyHaveAnAccount}?{' '}
            <Link to="/login" className="text-black dark:text-white font-bold hover:underline">
              {t.signInHere}
            </Link>
          </p>
        </div>
      </div>
    </AnimatedPage>

  );
}

export default Register;