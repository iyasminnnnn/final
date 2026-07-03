import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './header';
import Footer from "./footer";
import AdminNavbar from './adminNavbar';
function Layout({ user, basket, lang, setLang, t, searchQuery, setSearchQuery, setUser }) { // Receive the user prop here
  const isAdmin = user?.role === 'admin';
  return (
    <>
      {isAdmin ? (
        <AdminNavbar user={user} setUser={setUser} lang={lang} setLang={setLang} t={t} /> // Create this new component
      ) : (
        <Header user={user} basket={basket} lang={lang} setLang={setLang} t={t} searchQuery={searchQuery}
          setSearchQuery={setSearchQuery} setUser={setUser} /> // Your existing header
      )}
      <main className="w-full">
        <Outlet />
      </main>
      <Footer t={t} />
    </>
  );
}

export default Layout;