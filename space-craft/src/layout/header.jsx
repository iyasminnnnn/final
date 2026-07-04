import React, { useState, useEffect, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../store/themeSlice';
import { IoSearchOutline } from "react-icons/io5";
import { IoMdHeartEmpty } from "react-icons/io";
import { VscAccount } from "react-icons/vsc";
import { LiaShoppingBagSolid } from "react-icons/lia";
import { FiLogIn, FiLogOut } from "react-icons/fi";
import { IoSunnyOutline } from "react-icons/io5";
import { MdOutlineNightlight } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { IoMdArrowDropdown, IoMdArrowDropright, IoMdArrowForward } from "react-icons/io";
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import { furnitureData } from '../components/furnitureData';
import { motion, AnimatePresence } from 'framer-motion';
import { IoClose } from 'react-icons/io5';

const toCamelCase = (str) => {
  return str
    .replace(/&/g, 'and')
    .replace(/-/g, '')
    .toLowerCase()
    .replace(/(?:^\w|[A-Z]|\b\w)/g, (word, index) =>
      index === 0 ? word.toLowerCase() : word.toUpperCase()
    ).replace(/\s+/g, '');
};

const getHeadingTranslationKey = (heading) => {
  const normalized = heading.toLowerCase();
  return normalized === "dining & serve" ? "diningServe" : normalized;
};

const catalogData = [
  {
    id: 'living',
    title: 'Living',
    sections: [
      { heading: 'Seating', items: ['Sofas', 'Armchairs', 'Poufs', 'Recliners', 'Modular Sofas'] },
      { heading: 'Tables', items: ['Coffee Tables', 'Side Tables', 'Console Tables', 'Nesting Tables'] },
      { heading: 'Storage', items: ['TV Stands', 'Bookshelves', 'Display Cabinets', 'Media Units'] },
    ]
  },
  {
    id: 'dining',
    title: 'Dining',
    sections: [
      { heading: 'Tables', items: ['Dining Tables', 'Extendable Tables', 'Bar Tables', 'Bistro Tables'] },
      { heading: 'Chairs', items: ['Dining Chairs', 'Bar Stools', 'Benches', 'Folding Chairs'] },
      { heading: 'Cabinets', items: ['Sideboards', 'Display Cabinets', 'Trolleys', 'Wine Racks'] },
    ]
  },
  {
    id: 'bedroom',
    title: 'Bedroom',
    sections: [
      { heading: 'Beds', items: ['Double Beds', 'Single Beds', 'Bunk Beds', 'Sofa Beds'] },
      { heading: 'Mattresses', items: ['Foam', 'Spring', 'Orthopedic', 'Mattress Toppers'] },
      { heading: 'Storage', items: ['Wardrobes', 'Chest of Drawers', 'Bedside Tables', 'Under-bed Storage'] },
    ]
  },
  {
    id: 'workspace',
    title: 'Workspace',
    sections: [
      { heading: 'Desks', items: ['Computer Desks', 'Standing Desks', 'Corner Desks', 'Writing Desks'] },
      { heading: 'Chairs', items: ['Office Chairs', 'Gaming Chairs', 'Ergonomic Chairs', 'Drafting Stools'] },
      { heading: 'Storage', items: ['Filing Cabinets', 'Drawer Units', 'Bookcases', 'Wall Shelves'] },
      { heading: 'Accessories', items: ['Desk Lamps', 'Cable Management', 'Monitor Stands', 'Desk Pads'] },
    ]
  },
  {
    id: 'kitchen',
    title: 'Kitchen',
    sections: [
      { heading: 'Furniture', items: ['Kitchen Islands', 'Pantry Cabinets'] },
      { heading: 'Organization', items: ['Spice Racks', 'Drawer Organizers', 'Dish Racks', 'Canisters'] },
      { heading: 'Dining & Serve', items: ['Dinnerware', 'Glassware', 'Cutlery', 'Table Linens'] },
    ]
  },
  {
    id: 'outdoor',
    title: 'Outdoor',
    sections: [
      { heading: 'Lounge', items: ['Outdoor Sofas', 'Sun Loungers', 'Hammocks', 'Patio Chairs'] },
      { heading: 'Dining', items: ['Outdoor Tables', 'Picnic Tables', 'Bistro Sets'] },
      { heading: 'Accessories', items: ['Parasols & Umbrellas', 'Outdoor Rugs', 'Planters', 'Outdoor Lighting'] },
    ]
  },
  {
    id: 'kids',
    title: 'Kids',
    sections: [
      { heading: 'Furniture', items: ['Cribs', 'Toddler Beds', 'Kids Desks', 'Play Tables'] },
      { heading: 'Storage', items: ['Toy Boxes', 'Low Bookshelves', 'Storage Baskets'] },
      { heading: 'Decor', items: ['Nightlights', 'Wall Decals', 'Play Mats', 'Kids Rugs'] },
    ]
  },
  {
    id: 'accessories',
    title: 'Accessories',
    sections: [
      { heading: 'Lighting', items: ['Table Lamps', 'Floor Lamps', 'Ceiling Lights', 'Wall Sconces'] },
      { heading: 'Decor', items: ['Vases', 'Mirrors', 'Wall Art', 'Clocks', 'Candles & Holders'] },
      { heading: 'Textiles', items: ['Rugs', 'Cushions', 'Curtains', 'Blankets', 'Throws'] },
    ]
  }
];

function Header({ user, lang, setLang, t, searchQuery, setUser, setSearchQuery, basket }) {
  const [IsDropdownActive, SetDropdownActive] = useState(false);
  const [IsSecondDropdownActive, SetSecondDropdownActive] = useState(false);
  const [activeCategory, setActiveCategory] = useState(catalogData[0].id);

  // Mobile menu states
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const isDarkMode = useSelector((state) => state.theme.isDarkMode);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getTranslatedField = (field, currentLang) => {
    if (!field) return "";
    if (typeof field === "object") {
      return field[currentLang] || field["en"] || "";
    }
    return field;
  };

  // Pick exactly 1 sofa from your furnitureData array on mount and persist it
  const featuredProduct = useMemo(() => {
    const allProducts = furnitureData.flat();
    const sofas = allProducts.filter((item) => {
      const cat = typeof item.category === 'object' ? item.category.en : item.category;
      return cat === "Sofas";
    });

    if (sofas.length === 0) return allProducts[0];
    return sofas[Math.floor(Math.random() * sofas.length)];
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      document.body.style.backgroundColor = "#1a1a1a";
      document.body.style.color = "#ffffff";
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      document.body.style.backgroundColor = "#F5DDC9";
      document.body.style.color = "#000000";
    }
  }, [isDarkMode]);

  const toggleMainMenu = () => {
    SetDropdownActive(!IsDropdownActive);
    if (!IsDropdownActive) setActiveCategory(catalogData[0].id);
  };

  const activeCategoryData = catalogData.find(cat => cat.id === activeCategory);

  const handleLogout = () => {
    setUser(null);
    navigate("/");
  };

  const handleFeaturedClick = () => {
    SetDropdownActive(false);
    navigate(`/product/${featuredProduct.id}`);
  };

  const basketCount = Object.values(basket || {}).reduce((acc, count) => acc + count, 0);

  return (
    <header
      className="sticky top-0 z-[90] w-full transition-colors duration-300 relative"
      style={{
        backgroundColor: isDarkMode ? "#1a1a1a" : "#F5DDC9",
        color: isDarkMode ? "#ffffff" : "#000000",
        borderBottom: isDarkMode ? "1px solid #3e332c" : "1px solid #e0cbb9"
      }}
    >
      {/* DESKTOP HEADER (hidden on screens < lg) */}
      <div className="hidden lg:grid grid-cols-4 items-center p-[20px] w-full">
        {/* Left Section: Menu & Search */}
        <div className='col-span-1 flex items-center gap-2'>
          <div
            className="flex items-center gap-2.5 cursor-pointer transition-transform hover:scale-102 hover:text-[#947051] dark:hover:text-[#c49a74]"
            onClick={toggleMainMenu}
          >
            <GiHamburgerMenu className='h-[26px] w-[26px]' />
            <span className="font-extrabold uppercase tracking-wider text-sm hidden sm:block">{t.catalog || "Catalog"}</span>
          </div>

          <form className='relative flex items-center gap-5 ml-4' onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`border w-full max-w-[280px] h-[40px] rounded-full pl-4 pr-10 ${isDarkMode
                ? "border-stone-700 bg-black/20 text-white focus:border-white focus:ring-1 focus:ring-white"
                : "border-[#d9bda7] bg-white/70 text-black focus:border-[#947051] focus:ring-1 focus:ring-[#947051]"
                } outline-none transition-all text-sm`}
              placeholder={t.searchPlaceholder || "Search..."}
            />
            <IoSearchOutline className='text-xl absolute right-3 opacity-60' />
          </form>
        </div>

        {/* Center Section */}
        <div className='col-span-2 flex justify-center'>
          <p style={{ fontFamily: '"Gasoek One", sans-serif', fontSize: "28px", letterSpacing: "1px" }} className="hover:scale-102 transition-transform select-none">SpaceCraft</p>
        </div>

        {/* Right Section */}
        <div className='col-span-1 flex justify-end gap-[24px] items-center '>
          <div className="relative flex items-center ">
            <p className='font-bold flex cursor-pointer items-center uppercase text-sm tracking-wide gap-1 hover:text-[#947051] dark:hover:text-[#c49a74] transition-colors' onClick={() => SetSecondDropdownActive(!IsSecondDropdownActive)}>
              {lang} <IoMdArrowDropdown className='w-5 h-5' />
            </p>
            <div
              className={`absolute top-[45px] right-0 w-32 border flex flex-col shadow-xl rounded-xl z-[70] overflow-hidden
              transition-all duration-300 ease-out origin-top
              ${IsSecondDropdownActive
                  ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
                }`}
              style={{
                backgroundColor: isDarkMode ? "#2d2520" : "#F5DDC9",
                color: isDarkMode ? "#ffffff" : "#000000",
                borderColor: isDarkMode ? "#3e332c" : "#e0cbb9"
              }}
            >
              <p
                className="p-3.5 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm font-semibold"
                onClick={() => {
                  setLang("en");
                  SetSecondDropdownActive(false);
                }}
              >
                English
              </p>

              <p
                className="p-3.5 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm font-semibold border-t border-black/5 dark:border-white/5"
                onClick={() => {
                  setLang("az");
                  SetSecondDropdownActive(false);
                }}
              >
                Azərbaycan
              </p>

              <p
                className="p-3.5 cursor-pointer hover:bg-black/10 dark:hover:bg-white/10 transition-colors text-sm font-semibold border-t border-black/5 dark:border-white/5"
                onClick={() => {
                  setLang("ru");
                  SetSecondDropdownActive(false);
                }}
              >
                Русский
              </p>
            </div>
          </div>

          <div
  className="cursor-pointer transition-transform p-1"
  onClick={() => dispatch(toggleTheme())}
>
  {isDarkMode ? (
    <motion.div
      key="sun"
      initial={{ rotate: 0 }}
      whileHover={{ rotate: 360 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="flex items-center justify-center"
    >
      <IoSunnyOutline className="text-2xl text-yellow-400" />
    </motion.div>
  ) : (
    <motion.div
      key="moon"
      initial={{ rotate: 0 }}
      whileHover={{ rotate: 40 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="flex items-center justify-center"
    >
      <MdOutlineNightlight className="text-2xl text-stone-800" />
    </motion.div>
  )}
</div>
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className="text-[#947051] dark:text-[#c49a74] text-xs font-bold border border-[#947051] dark:border-[#c49a74] px-3.5 py-2 rounded-xl hover:bg-[#947051] hover:text-white dark:hover:bg-[#c49a74] dark:hover:text-black transition-all font-sans uppercase tracking-wider"
            >
              {t.adminPanel}
            </Link>
          )}
          <Link to="/liked" className="hover:scale-110 transition-transform p-1 hover:text-red-500">
            <IoMdHeartEmpty className='text-2xl cursor-pointer' />
          </Link>

          <Link to={user ? "/account" : "/login"} className="hover:scale-110 transition-transform p-1 hover:text-[#947051] dark:hover:text-[#c49a74]">
            <VscAccount className='text-2xl cursor-pointer' />
          </Link>

          <Link to="/basket" className="relative hover:scale-110 transition-transform p-1 hover:text-[#947051] dark:hover:text-[#c49a74]">
            <LiaShoppingBagSolid className='text-2xl cursor-pointer' />
            {basketCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#947051] text-white rounded-full w-4.5 h-4.5 border border-white dark:border-[#1a1a1a] flex items-center justify-center text-[9px] font-bold shadow-sm">
                {basketCount}
              </span>
            )}
          </Link>

          {user && (
            <button
              onClick={handleLogout}
              className="hover:scale-110 transition-transform p-1 hover:text-red-500 cursor-pointer"
              aria-label={t.logout || "Log Out"}
            >
              <FiLogOut className="text-2xl" />
            </button>
          )}
        </div>
      </div>

      {/* MOBILE / TABLET HEADER (visible on screens < lg) */}
      <div className="lg:hidden flex items-center justify-between p-4 w-full">
        <div className="flex items-center">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="cursor-pointer p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <GiHamburgerMenu className="h-[28px] w-[28px]" />
          </button>
        </div>

        {/* Center Logo */}
        <Link to="/" className="flex justify-center text-center">
          <p style={{ fontFamily: '"Gasoek One", sans-serif', fontSize: "22px" }}>SpaceCraft</p>
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <Link to="/liked" className="hover:scale-110 transition-transform p-1">
            <IoMdHeartEmpty className="text-2xl cursor-pointer" />
          </Link>
          <Link to="/basket" className="relative hover:scale-110 transition-transform p-1">
            <LiaShoppingBagSolid className="text-2xl cursor-pointer" />
            {basketCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#947051] text-white rounded-full w-4.5 h-4.5 border border-white dark:border-[#1a1a1a] flex items-center justify-center text-[9px] font-bold shadow-sm">
                {basketCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* DESKTOP MEGA MENU DROPDOWN (hidden on mobile screens) */}
      <div className="hidden lg:block">
        <div
          className={`absolute top-full left-0 w-full flex min-h-[450px] border-t shadow-2xl z-50 overflow-hidden
          transition-all duration-300 ease-out origin-top
          ${IsDropdownActive
              ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
              : "opacity-0 scale-y-95 -translate-y-4 pointer-events-none"
            }`}
          style={{
            backgroundColor: isDarkMode ? "#2d2520" : "#F5DDC9",
            borderColor: isDarkMode ? "#3e332c" : "#e0cbb9",
            color: isDarkMode ? "#ffffff" : "#000000",
          }}
        >
          {/* Left Pane: Main Categories */}
          <div
            className="w-[300px] xl:w-[400px] border-r py-4 z-10 shrink-0"
            style={{
              borderColor: isDarkMode ? "#3e332c" : "#e0cbb9",
              backgroundColor: isDarkMode ? "#2d2520" : "#F5DDC9"
            }}
          >
            <ul className="flex flex-col w-full">
              {catalogData.map((category) => (
                <li
                  key={category.id}
                  onMouseEnter={() => setActiveCategory(category.id)}
                  className={`p-4 xl:p-5 cursor-pointer flex justify-between items-center transition-colors duration-200 text-lg ${activeCategory === category.id
                    ? (isDarkMode ? 'bg-white/10 text-[#c49a74] font-extrabold' : 'bg-white text-[#947051] font-extrabold')
                    : 'hover:bg-black/5 dark:hover:bg-white/5'
                    }`}
                >
                  <span>{t[category.id] || category.title}</span>
                  {activeCategory === category.id && (
                    <IoMdArrowDropright className="text-2xl" />
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Pane: Subcategories AND Featured Product */}
          <div
            className="flex-1 flex p-10 z-10 gap-8"
            style={{ backgroundColor: isDarkMode ? "#1a1a1a" : "#ffffff" }}
          >
            {/* Subcategories Grid */}
            <div className="flex-1 grid grid-cols-2 lg:grid-cols-3 gap-8">
              {activeCategoryData?.sections.map((section, idx) => (
                <div key={idx} className="flex flex-col">
                  <h3 className="font-extrabold mb-4 text-lg border-b pb-2 text-stone-850 dark:text-stone-300"
                    style={{ borderColor: isDarkMode ? "#3e332c" : "#d9bda7" }}
                  >
                    {t[getHeadingTranslationKey(section.heading)] || section.heading}
                  </h3>
                  <ul className="flex flex-col gap-3">
                    {section.items.map((item, itemIdx) => {
                      const translationKey = toCamelCase(item);

                      return (
                        <li
                          key={itemIdx}
                          className="text-sm cursor-pointer opacity-80 hover:opacity-100 hover:text-[#947051] dark:hover:text-[#c49a74] hover:translate-x-1.5 transition-all font-light"
                        >
                          <Link
                            to={`/?category=${encodeURIComponent(item)}`}
                            onClick={() => {
                              setSearchQuery("");
                              SetDropdownActive(false);
                            }}
                          >
                            {t[translationKey] || item}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Featured Product Section - Linked to Dynamic Database Items */}
            <div
              onClick={handleFeaturedClick}
              className="hidden xl:flex w-[300px] flex-col rounded-2xl overflow-hidden group cursor-pointer border shadow-sm transition-all duration-300 hover:shadow-md"
              style={{ borderColor: isDarkMode ? "#3e332c" : "#d9bda7" }}
            >
              <div className="relative h-[220px] w-full overflow-hidden bg-gray-200">
                <img
                  src={featuredProduct.image}
                  alt={getTranslatedField(featuredProduct.title, lang)}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105 dark:brightness-75"
                />
                <div className="absolute top-3 left-3 text-[#947051] border-[#947051]/30 dark:text-[#c49a74] dark:border-[#c49a74]/30 border text-[10px] uppercase tracking-widest font-extrabold px-2.5 py-1 rounded-full shadow-sm" style={{ backgroundColor: isDarkMode ? "#2d2520" : "#fafafa" }}>
                  {t.newArrival || "NEW ARRIVAL"}
                </div>
              </div>
              <div
                className="p-5 flex flex-col justify-between flex-1"
                style={{ backgroundColor: isDarkMode ? "#2d2520" : "#faf6f0" }}
              >
                <div>
                  <h4 className="font-extrabold text-base mb-1 line-clamp-1 text-stone-900 dark:text-white group-hover:text-[#947051] dark:group-hover:text-[#c49a74] transition-colors">
                    {getTranslatedField(featuredProduct.title, lang)}
                  </h4>
                  <p className="text-xs opacity-75 mb-4 line-clamp-2 leading-relaxed">
                    {getTranslatedField(featuredProduct.description, lang)}
                  </p>
                </div>
                <div className="flex justify-between items-center text-[#947051] dark:text-[#c49a74] text-sm font-extrabold group-hover:translate-x-1.5 transition-transform uppercase tracking-wider">
                  {t.shopNow || "Shop Now"} <IoMdArrowForward className="text-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE MENU DRAWER OVERLAY & DRAWER CONTAINER */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Dark Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm lg:hidden"
            />

            {/* Side Drawer panel */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[360px] z-[101] shadow-2xl flex flex-col lg:hidden overflow-y-auto"
              style={{
                backgroundColor: isDarkMode ? "#2d2520" : "#F5DDC9",
                color: isDarkMode ? "#ffffff" : "#000000"
              }}
            >
              {/* Drawer Header */}
              <div className="flex justify-between items-center p-4 border-b border-black/10 dark:border-white/10">
                <p style={{ fontFamily: '"Gasoek One", sans-serif', fontSize: "20px" }}>SpaceCraft</p>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-1 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg cursor-pointer"
                >
                  <IoClose className="text-2xl" />
                </button>
              </div>

              {/* Mobile Search */}
              <div className="p-4">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    navigate('/');
                  }}
                  className="relative flex items-center w-full"
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className={`border w-full h-[40px] rounded-full pl-4 pr-10 ${isDarkMode
                      ? "border-stone-700 bg-[#1a1a1a] text-white focus:border-white"
                      : "border-[#d9bda7] bg-white text-black focus:border-[#947051]"
                      } outline-none transition-all text-sm`}
                    placeholder={t.searchPlaceholder || "Search..."}
                  />
                  <button type="submit" className="absolute right-3 opacity-75 cursor-pointer">
                    <IoSearchOutline className="text-xl" />
                  </button>
                </form>
              </div>

              {/* Accordion Categories Title */}
              <div className="px-4 py-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  {t.catalog || "Catalog"}
                </h3>
              </div>

              {/* Accordion List */}
              <ul className="flex flex-col px-4 gap-1">
                {catalogData.map((category) => (
                  <li key={category.id} className="border-b border-black/5 dark:border-white/5 pb-1">
                    <button
                      onClick={() => setExpandedCategory(expandedCategory === category.id ? null : category.id)}
                      className="w-full flex justify-between items-center py-2 px-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg text-left font-semibold text-base transition-colors cursor-pointer"
                    >
                      <span>{t[category.id] || category.title}</span>
                      <span className="text-lg leading-none">{expandedCategory === category.id ? "−" : "+"}</span>
                    </button>

                    {/* Subcategories Accordion Content */}
                    <AnimatePresence>
                      {expandedCategory === category.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden pl-4 pr-2 py-2 space-y-4 bg-black/5 dark:bg-white/5 rounded-lg mt-1"
                        >
                          {category.sections.map((section, sIdx) => (
                            <div key={sIdx} className="space-y-1">
                              <h4 className="font-bold text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 border-b border-black/5 dark:border-white/5 pb-0.5">
                                {t[getHeadingTranslationKey(section.heading)] || section.heading}
                              </h4>
                              <ul className="space-y-1.5 pl-2 pt-1">
                                {section.items.map((item, itemIdx) => {
                                  const translationKey = toCamelCase(item);
                                  return (
                                    <li key={itemIdx}>
                                      <Link
                                        to={`/?category=${encodeURIComponent(item)}`}
                                        onClick={() => {
                                          setSearchQuery("");
                                          setIsMobileMenuOpen(false);
                                        }}
                                        className="block py-1 text-sm opacity-85 hover:opacity-100 hover:text-[#947051] dark:hover:text-[#c49a74] transition-colors"
                                      >
                                        {t[translationKey] || item}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>

              {/* Language Selector in Drawer */}
              <div className="px-4 pt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-2">
                  Language / Dil / Язык
                </h3>
                <div className="flex gap-2">
                  {['en', 'az', 'ru'].map((l) => (
                    <button
                      key={l}
                      onClick={() => {
                        setLang(l);
                      }}
                      className={`flex-1 py-2 text-xs font-bold rounded-lg border transition-colors uppercase cursor-pointer ${lang === l
                        ? 'bg-black text-white dark:bg-white dark:text-black border-transparent'
                        : 'bg-transparent border-gray-400 dark:border-stone-700 hover:bg-black/5 dark:hover:bg-white/5'
                        }`}
                    >
                      {l === 'en' ? 'EN' : l === 'az' ? 'AZ' : 'RU'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Theme Selector in Drawer */}
              <div className="flex items-center justify-between px-4 pt-6 pb-8">
                <span className="font-semibold text-sm">Theme / Mövzu / Тема</span>
                <button
                  onClick={() => dispatch(toggleTheme())}
                  className="p-2 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 rounded-lg border border-gray-400 dark:border-stone-700 flex items-center justify-center cursor-pointer transition-colors"
                  aria-label="Toggle Theme"
                >
                  {isDarkMode ? (
                    <IoSunnyOutline className="text-xl text-yellow-400 animate-pulse" />
                  ) : (
                    <MdOutlineNightlight className="text-xl" />
                  )}
                </button>
              </div>

              {/* Drawer Footer User Profile Panel */}
              <div className="mt-auto p-4 border-t border-black/15 dark:border-white/15 bg-black/5 dark:bg-white/5">
                {user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gray-300 dark:bg-stone-700 flex items-center justify-center overflow-hidden border dark:border-stone-600">
                        {user.profilePic ? (
                          <img src={user.profilePic} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                          <VscAccount className="text-xl" />
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-sm leading-none">{user.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate max-w-[200px]">{user.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center text-xs font-bold pt-1">
                      <Link
                        to="/account"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="p-2 border border-gray-400 dark:border-stone-700 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                      >
                        Account
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="p-2 border border-gray-400 dark:border-stone-700 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                      >
                        Orders
                      </Link>
                    </div>

                    {user.role === 'admin' && (
                      <Link
                        to="/admin"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-center p-2.5 bg-[#947051] hover:bg-[#7d5e44] text-white rounded-lg text-xs font-bold transition-colors shadow-sm font-sans"
                      >
                        Admin Panel
                      </Link>
                    )}

                    <button
                      onClick={() => {
                        handleLogout();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full p-2.5 border border-red-500/70 text-red-500 hover:bg-red-500 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                    >
                      Log Out
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex-1 text-center py-2.5 bg-black text-white dark:bg-white dark:text-black font-bold rounded-lg text-xs hover:opacity-90 transition-opacity"
                    >
                      Login
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex-1 text-center py-2.5 border border-black dark:border-white font-bold rounded-lg text-xs hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    >
                      Register
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;