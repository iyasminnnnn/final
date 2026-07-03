import React from 'react';
import { furnitureData } from '../components/furnitureData';
import { IoMdHeart } from "react-icons/io";
import { Link } from 'react-router-dom';
import { IoArrowBackOutline } from "react-icons/io5";
import AnimatedPage from './animatedpage';
function Liked({ favorites, onToggleFavorite, basket, onUpdateQuantity, user, products, lang, t }) {
  
  const rawItems = products || furnitureData.flat();
  const items = rawItems.map(p => ({
    ...p,
    title: typeof p.title === 'object' ? (p.title[lang] || p.title['en'] || '') : p.title,
    category: typeof p.category === 'object' ? (p.category[lang] || p.category['en'] || '') : p.category,
    description: typeof p.description === 'object' ? (p.description[lang] || p.description['en'] || '') : p.description,
  }));

  // Filter products using the scoped user's favorites configuration map
  const likedProducts = items.filter(product => favorites[product.id]);

  const handleAdd = (id) => {
    const currentQty = basket[id] || 0;
    onUpdateQuantity(id, currentQty + 1);
  };

  const handleRemove = (id) => {
    const currentQty = basket[id] || 0;
    onUpdateQuantity(id, currentQty - 1);
  };

  if (!t) return null;

  // --- EMPTY LIKED STATE ---
  if (likedProducts.length === 0) {
    return (
      <AnimatedPage>
         <div className="max-w-7xl xxl:max-w-[1600px] mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
        <h2 className="text-3xl font-bold mb-4 dark:text-white">{t.wishlistEmpty}</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8">{t.wishlistEmptyDesc}</p>
        <Link to="/">
          <button className="px-8 py-3 bg-black text-white dark:bg-white dark:text-black font-bold rounded-md hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
            {t.discoverProducts}
          </button>
        </Link>
      </div>
      </AnimatedPage>
  
        
    );
  }

  // --- POPULATED LIKED STATE ---
  return (
    <AnimatedPage>
    <div className="max-w-7xl xxl:max-w-[1600px] mx-auto px-4 py-8 md:py-12">
      <Link 
        to="/" 
        className="inline-flex items-center gap-2 text-gray-500 hover:text-black dark:text-gray-400 dark:hover:text-white transition-colors mb-6 font-medium"
      >
        <IoArrowBackOutline className="text-xl" /> {t.returnToHome}
      </Link>

      <h1 className="text-3xl md:text-4xl font-extrabold mb-8 dark:text-white">{t.savedItems}</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xxl:grid-cols-5 gap-[40px]">
        {likedProducts.map((product) => {
          const quantity = basket[product.id] || 0;
          
          return (
            <div 
              key={product.id} 
              className="premium-card bg-white dark:bg-[#2d2520] rounded-2xl overflow-hidden border border-stone-200/80 dark:border-[#3e332c]/80 flex flex-col justify-between hover:shadow-lg transition-all duration-300 relative group shadow-sm"
            >
              {/* Absolute Heart Icon */}
              <button 
                onClick={() => onToggleFavorite(product.id)}
                className="absolute top-3 right-3 z-10 p-2.5 bg-white/90 dark:bg-[#1a1a1a]/85 rounded-full hover:scale-110 active:scale-90 transition-transform backdrop-blur-sm shadow-sm cursor-pointer border border-stone-100 dark:border-stone-800"
              >
                <IoMdHeart className="text-xl text-red-500" />
              </button>

              <div>
                <div className="w-full h-[220px] bg-stone-50 dark:bg-[#1a1a1a] flex items-center justify-center overflow-hidden border-b border-stone-100 dark:border-stone-800">
                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 dark:brightness-75"
                  />
                </div>

                <div className="p-5">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#947051] dark:text-[#c49a74] block mb-1.5">
                    {product.category}
                  </span>
                  <h2 className="text-base font-bold text-stone-900 dark:text-white line-clamp-1 group-hover:text-[#947051] dark:group-hover:text-[#c49a74] transition-colors">
                    {product.title}
                  </h2>
                </div>
              </div>

              <div className="p-5 pt-0 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-lg font-extrabold text-[#947051] dark:text-[#c49a74]">
                    ${product.price}
                  </span>
                </div>

                {/* Dynamic Basket Button / Counter */}
                {quantity > 0 ? (
                  <div className="w-full h-[42px] bg-stone-50 dark:bg-[#3e332c]/60 rounded-xl flex items-center justify-between px-3 border border-[#947051]/70 dark:border-[#c49a74]/70 transition-all duration-300 shadow-md">
                    <button 
                      onClick={() => handleRemove(product.id)} 
                      className="w-8 h-full flex items-center justify-center font-bold text-xl text-[#947051] dark:text-[#c49a74] hover:text-stone-800 dark:hover:text-white transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-extrabold text-sm text-stone-800 dark:text-white select-none">
                      {quantity}
                    </span>
                    <button 
                      onClick={() => handleAdd(product.id)} 
                      className="w-8 h-full flex items-center justify-center font-bold text-xl text-stone-500 dark:text-stone-300 hover:text-[#947051] dark:hover:text-white transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => handleAdd(product.id)}
                    className="w-full h-[42px] bg-stone-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-[#eaeaea] font-bold text-sm rounded-xl transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer"
                  >
                    {t.addToBasket}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
      </AnimatedPage>
     
  );
}

export default Liked;