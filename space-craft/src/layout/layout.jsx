import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import Header from './header';
import Footer from "./footer";
import AdminNavbar from './adminNavbar';
import { MdContactSupport } from 'react-icons/md';

function Layout({ user, basket, lang, setLang, t, searchQuery, setSearchQuery, setUser }) {
  const isAdmin = user?.role === 'admin';
  return (
    <>
      {isAdmin ? (
        <AdminNavbar user={user} setUser={setUser} lang={lang} setLang={setLang} t={t} />
      ) : (
        <Header user={user} basket={basket} lang={lang} setLang={setLang} t={t} searchQuery={searchQuery}
          setSearchQuery={setSearchQuery} setUser={setUser} />
      )}
      <main className="w-full">
        <Outlet />
      </main>
      <Footer t={t} />

      {/* Fixed floating Contact Us button */}
      <Link
        to="/contact"
        title={t?.contactUs || 'Contact Us'}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#947051] hover:bg-[#6C533D] text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group overflow-hidden"
        style={{ height: '52px' }}
      >
        {/* Icon — always visible */}
        <span className="flex items-center justify-center w-[52px] h-[52px] shrink-0">
          <MdContactSupport className="text-2xl" />
        </span>
        {/* Label — slides in on hover */}
        <span className="max-w-0 group-hover:max-w-[140px] overflow-hidden whitespace-nowrap transition-all duration-300 ease-in-out text-sm font-bold pr-0 group-hover:pr-4">
          {t?.contactUs || 'Contact Us'}
        </span>
      </Link>
    </>
  );
}

export default Layout;