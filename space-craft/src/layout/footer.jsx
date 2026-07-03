import React from 'react'
import { FaFacebook } from "react-icons/fa";
import { FaTiktok } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaPinterest } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { useSelector } from "react-redux";
function Footer({ t }) {
    const isDark = useSelector((state) => state.theme.isDarkMode);
    if (!t) return null;
  return (
    <>    <div  className={`flex flex-col gap-10 py-12 transition-colors duration-300 border-t
      ${
        isDark
          ? "bg-[#1a1a1a] text-white border-stone-850"
          : "bg-[#F5DDC9] text-stone-900 border-[#e0cbb9]"
      }`}>
      <div className='flex flex-col gap-5'>
        <p className='text-center font-extrabold uppercase text-xs tracking-wider text-stone-500 dark:text-stone-400'>{t.ourSocialNetworks}</p>
        <div className='flex gap-6 justify-center text-2xl text-stone-700 dark:text-stone-300'>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[#1877F2] hover:scale-110 active:scale-95 transition-all">
            <FaFacebook />
          </a>
          <a href="https://tiktok.com" target="_blank" rel="noreferrer" className="hover:text-black dark:hover:text-stone-100 hover:scale-110 active:scale-95 transition-all">
            <FaTiktok />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-[#E4405F] hover:scale-110 active:scale-95 transition-all">
            <FaInstagram />
          </a>
          <a href="https://pinterest.com" target="_blank" rel="noreferrer" className="hover:text-[#BD081C] hover:scale-110 active:scale-95 transition-all">
            <FaPinterest />
          </a>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-[#CD201F] hover:scale-110 active:scale-95 transition-all">
            <FaYoutube />
          </a>
        </div>
      </div>
      <hr className={isDark ? 'border-stone-850 max-w-7xl xxl:max-w-[1600px] mx-auto w-full px-6 sm:px-12' : 'border-[#e0cbb9] max-w-7xl xxl:max-w-[1600px] mx-auto w-full px-6 sm:px-12'}/>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-8 px-6 sm:px-12 max-w-7xl xxl:max-w-[1600px] mx-auto w-full'>
        <div className="flex flex-col gap-4">
          <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.help}</p>
          <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.returnsInfo}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.deliveryInfo}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.contactUs}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.productRecall}</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.privacyAndLegal}</p>
          <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.privacyCookiePolicy}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.termsConditions}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.customerReviewsPolicy}</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.departments}</p>
          <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.living}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.dining}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.bedroom}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.workspace}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.kitchen}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.outdoor}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.kids}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.accessories}</li>
          </ul>
        </div>
        <div className="flex flex-col gap-4">
          <p className="font-extrabold uppercase text-xs tracking-wider text-[#947051] dark:text-[#c49a74]">{t.otherServices}</p>
          <ul className="flex flex-col gap-2.5 text-sm text-stone-600 dark:text-stone-300">
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.mediaPress}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.theCompany}</li>
            <li className="hover:text-[#947051] dark:hover:text-white hover:translate-x-1.5 cursor-pointer transition-all duration-200 font-light">{t.careers}</li>
          </ul>
        </div>
      </div>
      </div></>
  )
}

export default Footer