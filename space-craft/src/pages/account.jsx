import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { VscAccount } from "react-icons/vsc";
import toast from 'react-hot-toast';
import AnimatedPage from './animatedpage';
function Account({ user, setUser , orders, t, lang }) {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [profileImage, setProfileImage] = useState(user.profilePic || null);

  // Security check: If someone types /account in the URL but isn't logged in, kick them to login!
 useEffect(() => {
  if (!user) {
   toast.error(t.mustBeLoggedIn)
  } else {
    // Load from localStorage when the user is set
    const savedPic = localStorage.getItem(`profilePic_${user.email}`);
    if (savedPic) setProfileImage(savedPic);
  }
}, [user, navigate, t]);

  if (!user) return null; // Prevents flickering while redirecting

  const handleLogout = () => {
    setUser(null); // Clear the user state
    navigate('/'); // Send them back to the homepage
  };

  // Function to handle file selection
 const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Image = reader.result;
      setProfileImage(base64Image);
      // Save to localStorage using the user's email as a unique key
      localStorage.setItem(`profilePic_${user.email}`, base64Image);
    };
    reader.readAsDataURL(file);
  }
};
const recentOrders = [...orders].slice(-4).reverse();
  return (
    <AnimatedPage>
      <div className="max-w-4xl xxl:max-w-5xl mx-auto px-4 py-12 md:py-20">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8 dark:text-white text-stone-900">{t.myAccount}</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Left Sidebar: Navigation & Profile Info */}
          <div className="col-span-1">
            <div className="bg-white/80 dark:bg-[#2d2520]/85 backdrop-blur-sm p-6 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm flex flex-col items-center text-center">
              
              {/* Profile Image Section */}
              <div 
                className="w-24 h-24 rounded-full flex items-center justify-center mb-4 cursor-pointer overflow-hidden bg-stone-100 dark:bg-[#1a1a1a] relative group border border-stone-200 dark:border-stone-850 shadow-sm"
                onClick={() => fileInputRef.current.click()}
              >
                {profileImage ? (
                  <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <VscAccount className="text-5xl text-stone-500 dark:text-stone-400" />
                )}
                {/* Overlay hover effect */}
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-bold">
                  {t.editPhoto}
                </div>
              </div>
              
              {profileImage && (
                <button 
                  onClick={(e) => {
                    e.stopPropagation(); // Prevents triggering the file input click
                    setProfileImage(null);
                    localStorage.removeItem(`profilePic_${user.email}`);
                  }}
                  className="text-xs text-red-500 hover:text-red-650 hover:underline mb-4 font-semibold"
                >
                  {t.removePhoto}
                </button>
              )}
              {/* Hidden File Input */}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleImageChange} 
                accept="image/*" 
                className="hidden" 
              />

              <h2 className="text-xl font-bold dark:text-white text-stone-900">{user.name}</h2>
              <p className="text-stone-500 dark:text-stone-400 text-sm mb-6 font-light">{user.email}</p>
              
              <button 
                onClick={handleLogout}
                className="w-full py-2.5 border border-red-500/70 text-red-500 hover:bg-red-550 dark:border-red-400/40 dark:text-red-400 dark:hover:bg-red-500 dark:hover:text-white font-bold rounded-xl transition-all cursor-pointer text-sm"
              >
                {t.logout}
              </button>
            </div>
          </div>

          {/* Right Area: Main Content / Mock Orders */}
          <div className="col-span-1 md:col-span-2 space-y-8">
            
            <div className="bg-white/80 dark:bg-[#2d2520]/85 backdrop-blur-sm p-8 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm">
              <h3 className="text-xl font-extrabold mb-5 dark:text-white border-b border-stone-200 dark:border-[#3e332c] pb-4 uppercase tracking-wider text-stone-900">{t.accountDetails}</h3>
              <div className="space-y-4 text-sm">
                <div className="flex justify-between items-center border-b border-stone-100 dark:border-stone-850/50 pb-3">
                  <span className="text-stone-550 dark:text-stone-400 font-medium">{t.fullName}</span>
                  <span className="font-bold dark:text-white text-stone-850">{user.name}</span>
                </div>
                <div className="flex justify-between items-center border-b border-stone-100 dark:border-stone-850/50 pb-3">
                  <span className="text-stone-550 dark:text-stone-400 font-medium">{t.emailAdress}</span>
                  <span className="font-bold dark:text-white text-stone-850">{user.email}</span>
                </div>
                <div className="flex justify-between items-center pb-1">
                  <span className="text-stone-550 dark:text-stone-400 font-medium">{t.memberSince}</span>
                  <span className="font-bold dark:text-white text-stone-850">{user.memberSince}</span>
                </div>
              </div>
            </div>

            <div className="bg-white/80 dark:bg-[#2d2520]/85 backdrop-blur-sm p-8 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm">
              <h3 className="text-xl font-extrabold mb-5 dark:text-white border-b border-stone-200 dark:border-[#3e332c] pb-4 uppercase tracking-wider text-stone-900">
                {t.recentOrders}
              </h3>

              {recentOrders.length === 0 ? (
                <div className="py-8 flex flex-col items-center justify-center text-center">
                  <p className="text-stone-500 dark:text-stone-400 font-medium">
                    {t.noOrdersYet}
                  </p>
                </div>
              ) : (
                <div className="space-y-5">
                  {recentOrders.map(order => (
                    <div
                      key={order.id}
                      className="flex items-center gap-4 border-b border-stone-100 dark:border-[#3e332c] pb-5 last:border-b-0 last:pb-0"
                    >
                      <img
                        src={order.image}
                        alt=""
                        className="w-16 h-16 rounded-xl object-cover border border-stone-150 dark:border-stone-800 shadow-sm"
                      />

                      <div className="flex-1">
                        <h4 className="font-bold dark:text-white text-stone-900">
                          {t.orderHash}{order.id}
                        </h4>
                        <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                          {order.totalQuantity} {t.itemsCount}
                        </p>
                        <p className="text-xs text-stone-450 dark:text-stone-400 mt-1 font-light">
                          {order.date}
                        </p>
                      </div>

                      <div className="text-right">
                        <p className="font-extrabold dark:text-white text-[#947051] dark:text-[#c49a74]">
                          ${order.totalPrice}
                        </p>
                        <p className="text-green-600 dark:text-green-400 text-xs font-bold mt-1 uppercase tracking-wide">
                          {order.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </AnimatedPage>
   
  );
}

export default Account;