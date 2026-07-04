import React from 'react'
import { FaFacebook, FaTiktok, FaInstagram, FaPinterest, FaYoutube } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useSelector } from "react-redux";

function Footer({ t }) {
  const isDark = useSelector((state) => state.theme.isDarkMode);
  if (!t) return null;

  const linkClass = "hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light";

  return (
    <>
      <div className={`flex flex-col gap-10 py-12 transition-colors duration-300 border-t
        ${isDark ? "bg-[#1a1a1a] text-white border-stone-850" : "bg-[#F5DDC9] text-stone-900 border-[#e0cbb9]"}`}>

        {/* Social icons */}
        <div className='flex flex-col gap-5'>
          <p className='text-center font-extrabold uppercase text-xs tracking-wider text-stone-500 dark:text-stone-400'>{t.ourSocialNetworks}</p>
          <div className='flex gap-6 justify-center text-2xl text-stone-700 dark:text-stone-300'>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#1877F2] hover:scale-110 active:scale-95 transition-all">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#E4405F] hover:scale-110 active:scale-95 transition-all">
              <FaInstagram />
            </a>
            <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-[#64B2EE] hover:scale-110 active:scale-95 transition-all">
              <FaTiktok />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#BD081C] hover:scale-110 active:scale-95 transition-all">
              <FaPinterest />
            </a>
          </div>
        </div>

        <hr className={isDark ? 'border-stone-850 max-w-7xl xxl:max-w-[1600px] mx-auto w-full px-6 sm:px-12' : 'border-[#e0cbb9] max-w-7xl xxl:max-w-[1600px] mx-auto w-full px-6 sm:px-12'} />

        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 px-6 sm:px-12 max-w-7xl xxl:max-w-[1600px] mx-auto w-full'>

          {/* Help */}
          <div className="flex flex-col gap-4">
            <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.help}</p>
            <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
              <li><Link to="/contact" className={linkClass}>{t.returnsInfo}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.deliveryInfo}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.contactUs}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.productRecall}</Link></li>
            </ul>
          </div>

          {/* Privacy & Legal */}
          <div className="flex flex-col gap-4">
            <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.privacyAndLegal}</p>
            <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
              <li><Link to="/contact" className={linkClass}>{t.privacyCookiePolicy}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.termsConditions}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.customerReviewsPolicy}</Link></li>
            </ul>
          </div>

          {/* Departments */}
          <div className="flex flex-col gap-4">
            <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.departments}</p>
            <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
              <li><Link to="/" className={linkClass}>{t.living}</Link></li>
              <li><Link to="/" className={linkClass}>{t.dining}</Link></li>
              <li><Link to="/" className={linkClass}>{t.bedroom}</Link></li>
              <li><Link to="/" className={linkClass}>{t.workspace}</Link></li>
              <li><Link to="/" className={linkClass}>{t.kitchen}</Link></li>
              <li><Link to="/" className={linkClass}>{t.outdoor}</Link></li>
              <li><Link to="/" className={linkClass}>{t.kids}</Link></li>
              <li><Link to="/" className={linkClass}>{t.accessories}</Link></li>
            </ul>
          </div>

          {/* Other Services */}
          <div className="flex flex-col gap-4">
            <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.otherServices}</p>
            <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
              <li><Link to="/contact" className={linkClass}>{t.mediaPress}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.theCompany}</Link></li>
              <li><Link to="/contact" className={linkClass}>{t.careers}</Link></li>
            </ul>
          </div>

        </div>
      </div>
    </>
  )
}

export default Footer