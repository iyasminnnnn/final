import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeftLong, FaPhone, FaEnvelope, FaLocationDot, FaClock } from 'react-icons/fa6';
import AnimatedPage from './animatedpage';

function Contact({ t }) {
  const [copied, setCopied] = useState('');

  const copy = (text, key) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(key);
      setTimeout(() => setCopied(''), 2000);
    });
  };

  if (!t) return null;

  return (
    <AnimatedPage>
      <div className="max-w-6xl xxl:max-w-[1400px] mx-auto px-4 py-10 md:py-14">

        {/* Back link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#947051] dark:text-[#c49a74] hover:text-[#6C533D] dark:hover:text-white transition-all mb-8 font-extrabold uppercase text-xs tracking-wider"
        >
          <FaArrowLeftLong className="text-lg" />
          {t.returnToHome}
        </Link>

        {/* Page title */}
        <h1 className="text-3xl md:text-4xl font-extrabold mb-2 dark:text-white text-stone-900">
          {t.contactUs}
        </h1>
        <p className="text-stone-500 dark:text-stone-400 mb-10 text-sm md:text-base">
          {t.contactDesc || "We'd love to hear from you. Visit us, call or drop us an email."}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* ── Left: contact info cards ── */}
          <div className="lg:col-span-2 flex flex-col gap-5">

            {/* Phone */}
            <div
              onClick={() => copy('+994 12 555 00 11', 'phone')}
              className="group flex items-start gap-4 p-5 bg-white/80 dark:bg-[#2d2520]/80 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm hover:shadow-md cursor-pointer transition-all duration-200 active:scale-[0.98]"
            >
              <div className="w-11 h-11 rounded-xl bg-[#947051]/10 dark:bg-[#c49a74]/10 flex items-center justify-center shrink-0">
                <FaPhone className="text-[#947051] dark:text-[#c49a74] text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#947051] dark:text-[#c49a74] mb-1">
                  {t.phoneLabel || 'Phone'}
                </p>
                <p className="font-extrabold text-stone-900 dark:text-white text-sm md:text-base">
                  +994 12 555 00 11
                </p>
                <p className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">
                  {copied === 'phone' ? '✓ Copied!' : t.clickToCopy || 'Click to copy'}
                </p>
              </div>
            </div>

            {/* Email */}
            <div
              onClick={() => copy('contact@spacecraft.store', 'email')}
              className="group flex items-start gap-4 p-5 bg-white/80 dark:bg-[#2d2520]/80 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm hover:shadow-md cursor-pointer transition-all duration-200 active:scale-[0.98]"
            >
              <div className="w-11 h-11 rounded-xl bg-[#947051]/10 dark:bg-[#c49a74]/10 flex items-center justify-center shrink-0">
                <FaEnvelope className="text-[#947051] dark:text-[#c49a74] text-lg" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[#947051] dark:text-[#c49a74] mb-1">
                  {t.emailLabel || 'Email'}
                </p>
                <p className="font-extrabold text-stone-900 dark:text-white text-sm md:text-base break-all">
                  contact@spacecraft.store
                </p>
                <p className="text-xs text-stone-400 dark:text-stone-500 mt-0.5">
                  {copied === 'email' ? '✓ Copied!' : t.clickToCopy || 'Click to copy'}
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-4 p-5 bg-white/80 dark:bg-[#2d2520]/80 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#947051]/10 dark:bg-[#c49a74]/10 flex items-center justify-center shrink-0">
                <FaLocationDot className="text-[#947051] dark:text-[#c49a74] text-lg" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#947051] dark:text-[#c49a74] mb-1">
                  {t.addressLabel || 'Address'}
                </p>
                <p className="font-bold text-stone-900 dark:text-white text-sm md:text-base">
                  SpaceCraft Furniture Store
                </p>
                <p className="text-sm text-stone-500 dark:text-stone-400 font-light mt-0.5">
                  28 May Street, Baku, Azerbaijan
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-4 p-5 bg-white/80 dark:bg-[#2d2520]/80 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm">
              <div className="w-11 h-11 rounded-xl bg-[#947051]/10 dark:bg-[#c49a74]/10 flex items-center justify-center shrink-0">
                <FaClock className="text-[#947051] dark:text-[#c49a74] text-lg" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#947051] dark:text-[#c49a74] mb-1">
                  {t.hoursLabel || 'Working Hours'}
                </p>
                <div className="text-sm text-stone-600 dark:text-stone-300 space-y-1 font-light">
                  <p><span className="font-semibold text-stone-800 dark:text-white">{t.monFri || 'Mon – Fri'}:</span> 09:00 – 19:00</p>
                  <p><span className="font-semibold text-stone-800 dark:text-white">{t.saturday || 'Saturday'}:</span> 10:00 – 17:00</p>
                  <p><span className="font-semibold text-stone-800 dark:text-white">{t.sunday || 'Sunday'}:</span> {t.closed || 'Closed'}</p>
                </div>
              </div>
            </div>

          </div>

          {/* ── Right: Google Map embed ── */}
          <div className="lg:col-span-3">
            <div className="w-full h-64 md:h-full min-h-[400px] rounded-2xl overflow-hidden border border-stone-200 dark:border-[#3e332c] shadow-sm">
              <iframe
                title="SpaceCraft Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3039.0!2d49.8671!3d40.4093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307d0f61ea8e97%3A0x8c0cde9d4a9d5e9!2s28%20May%20Street%2C%20Baku!5e0!3m2!1sen!2saz!4v1720000000000!5m2!1sen!2saz"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

        </div>
      </div>
    </AnimatedPage>
  );
}

export default Contact;
