import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaStore, FaTools } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../store/themeSlice";
import { IoSunnyOutline, IoLogOutOutline } from "react-icons/io5";
import { MdOutlineNightlight } from "react-icons/md";
import { IoMdArrowDropdown } from "react-icons/io";
import { motion } from "framer-motion";

function AdminNavbar({ user, setUser, lang, setLang, t }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const isDashboard = location.pathname === "/admin";
  const isDark = useSelector((state) => state.theme.isDarkMode);
  const dispatch = useDispatch();
  const [isLangDropdownActive, setIsLangDropdownActive] = useState(false);

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  if (!t) return null;

  return (
    <nav
      className="sticky top-0 z-50 border-b transition-colors duration-300"
      style={{
        backgroundColor: isDark ? "#1a1a1a" : "#F5DDC9",
        borderColor: isDark ? "#3e332c" : "#d9bda7",
        color: isDark ? "#fff" : "#000",
      }}
    >
      <div className="max-w-7xl xxl:max-w-[1600px] mx-auto h-20 px-4 xs:px-8 flex items-center justify-between">

        {/* Logo */}
        <div>
          <h1
            className="text-xl xs:text-2xl sm:text-3xl"
            style={{
              fontFamily: '"Gasoek One", sans-serif',
            }}
          >
            SpaceCraft
          </h1>

          <p className="text-[10px] xs:text-xs sm:text-sm opacity-60">
            {t.adminMode}
          </p>
        </div>

        {/* Navigation */}
        <div className="flex gap-2 xs:gap-3 sm:gap-4 items-center">

          {/* Storefront Button */}
          {!isHome && (
            <Link
              to="/"
              className={`flex items-center gap-2 p-3 xs:px-5 xs:py-3 rounded-xl font-semibold transition-all border shadow-sm cursor-pointer
                ${isDark
                  ? "bg-[#2d2520] border-[#3e332c] text-white hover:bg-[#3e332c] hover:border-[#947051]"
                  : "bg-white/80 border-[#d9bda7] text-stone-800 hover:bg-[#ebd5c4]/90 hover:border-[#947051] hover:text-black"
                }`}
            >
              <FaStore className="text-lg text-[#947051] dark:text-[#c49a74]" />
              <span className="hidden md:inline">{t.storefront}</span>
            </Link>
          )}

          {/* Dashboard Button */}
          {!isDashboard && (
            <Link
              to="/admin"
              className={`flex items-center gap-2 p-3 xs:px-5 xs:py-3 rounded-xl font-semibold transition-all border shadow-sm cursor-pointer
                ${isDark
                  ? "bg-[#2d2520] border-[#3e332c] text-white hover:bg-[#3e332c] hover:border-[#947051]"
                  : "bg-white/80 border-[#d9bda7] text-stone-800 hover:bg-[#ebd5c4]/90 hover:border-[#947051] hover:text-black"
                }`}
            >
              <FaTools className="text-lg text-[#947051] dark:text-[#c49a74]" />
              <span className="hidden md:inline">{t.dashboard}</span>
            </Link>
          )}

          {/* Theme Toggle Button */}
          <button
            onClick={() => dispatch(toggleTheme())}
            className={`flex items-center justify-center p-3 rounded-xl font-semibold transition-all border shadow-sm cursor-pointer
              ${isDark
                ? "bg-[#2d2520] border-[#3e332c] text-white hover:bg-[#3e332c] hover:border-[#947051]"
                : "bg-white/80 border-[#d9bda7] text-stone-800 hover:bg-[#ebd5c4]/90 hover:border-[#947051] hover:text-black"
              }`}
            aria-label="Toggle Theme"
          >
            {isDark ? (
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="flex items-center justify-center"
              >
                <IoSunnyOutline className="text-xl text-yellow-400" />
              </motion.div>
            ) : (
              <motion.div
                whileHover={{ rotate: 40 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="flex items-center justify-center"
              >
                <MdOutlineNightlight className="text-xl text-stone-700 hover:text-black" />
              </motion.div>
            )}
          </button>

          {/* Language Dropdown */}
          <div className="relative flex items-center">
            <button
              onClick={() => setIsLangDropdownActive(!isLangDropdownActive)}
              className={`flex items-center gap-1.5 px-3 py-3 xs:px-4 rounded-xl font-bold uppercase transition-all border shadow-sm cursor-pointer
                ${isDark
                  ? "bg-[#2d2520] border-[#3e332c] text-white hover:bg-[#3e332c] hover:border-[#947051]"
                  : "bg-white/80 border-[#d9bda7] text-stone-800 hover:bg-[#ebd5c4]/90 hover:border-[#947051] hover:text-black"
                }`}
            >
              {lang} <IoMdArrowDropdown className="w-4 h-4 xs:w-5 xs:h-5 opacity-70" />
            </button>
            <div
              className={`absolute top-[50px] right-0 w-32 border flex flex-col shadow-xl rounded-xl z-[70] overflow-hidden
              transition-all duration-300 ease-out origin-top
              ${
                isLangDropdownActive
                  ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
              }`}
              style={{
                backgroundColor: isDark ? "#2d2520" : "#F5DDC9",
                color: isDark ? "#ffffff" : "#000000",
                borderColor: isDark ? "#3e332c" : "#d9bda7",
              }}
            >
              <p
                className="p-3 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm font-semibold"
                onClick={() => {
                  setLang("en");
                  setIsLangDropdownActive(false);
                }}
              >
                English
              </p>
              <p
                className="p-3 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm font-semibold border-t border-black/5 dark:border-white/5"
                onClick={() => {
                  setLang("az");
                  setIsLangDropdownActive(false);
                }}
              >
                Azərbaycanca
              </p>
              <p
                className="p-3 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm font-semibold border-t border-black/5 dark:border-white/5"
                onClick={() => {
                  setLang("ru");
                  setIsLangDropdownActive(false);
                }}
              >
                Русский
              </p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className={`flex items-center justify-center p-3 rounded-xl font-semibold transition-all border shadow-sm cursor-pointer
              ${isDark
                ? "bg-[#2d2520] border-[#3e332c] text-white hover:bg-[#3e332c] hover:border-[#947051]"
                : "bg-white/80 border-[#d9bda7] text-stone-850 hover:bg-[#ebd5c4]/90 hover:border-[#947051] hover:text-black"
              }`}
            aria-label={t.logout}
          >
            <IoLogOutOutline className="text-xl text-red-500" />
          </button>

        </div>
      </div>
    </nav>
  );
}

export default AdminNavbar;