import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { furnitureData } from '../components/furnitureData';
import { IoMdHeartEmpty, IoMdHeart } from 'react-icons/io';
import toast from 'react-hot-toast';
import AnimatedPage from './animatedpage';
function ProductDetail({ basket, onUpdateQuantity, favorites, onToggleFavorite, user, t, products, lang }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const items = products || furnitureData.map(p => ({
    ...p,
    title: typeof p.title === 'object' ? (p.title['en'] || '') : p.title,
    category: typeof p.category === 'object' ? (p.category['en'] || '') : p.category,
    description: typeof p.description === 'object' ? (p.description['en'] || '') : p.description,
  }));

  const product = items.find((p) => String(p.id) === String(id));

  if (!product) {
    return (
    <AnimatedPage>
        <div className="max-w-7xl xxl:max-w-[1600px] mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h2>
        <button
          id="not-found-return-btn"
          onClick={() => navigate('/')}
          className="px-6 py-2 bg-black text-white dark:bg-white dark:text-black font-semibold rounded-md transition-colors"
        >
          {t.returnToProducts}
        </button>
      </div>
    </AnimatedPage>
    
    );
  }

  // Determine stock status (e.g., IDs divisible by 8 are out of stock)
  const inStock = product.id % 8 !== 0;
  const quantity = basket[product.id] || 0;
  const isFavorite = favorites[product.id] || false;
  const preorder = () => {
    if (!user) {
      toast.error("You must be logged in to preorder items.");
      return;
    }

    onUpdateQuantity(product.id, quantity + 1);
    toast.success("Item added to pre-order!");
  };
  const handleAdd = () => {
    if (!user) {
      toast.error("You must be logged in to add items.");
      return;
    }
    onUpdateQuantity(product.id, quantity + 1);
    toast.success("Added to basket!");
  };

  const handleRemove = () => {
    if (!user) return;
    onUpdateQuantity(product.id, quantity - 1);
  };
const getTranslation = (field) => {
  if (!field) return "";
  // If it's an object, get the value for the current 'lang', fallback to 'en'
  if (typeof field === 'object') {
    return field[lang] || field['en'] || "";
  }
  // If it's already a string, just return it
  return field;
};
  const toggleFavorite = () => {
    if (!user) {
      toast.error("You must be logged in to save items.");
      return;
    }
    onToggleFavorite(product.id);
  };

  return (
    <AnimatedPage><div className="max-w-6xl xxl:max-w-[1500px] mx-auto px-4 py-8 text-gray-900 dark:text-white">
      {/* Return to Products Bar */}
      <div className="mb-6 flex items-center justify-between border-b pb-4 border-stone-200 dark:border-[#3e332c]">
        <button
          id="return-to-products-btn"
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-sm font-extrabold text-[#947051] hover:text-[#6C533D] dark:text-[#c49a74] dark:hover:text-white transition-all group tracking-wide uppercase cursor-pointer"
        >
          <span className="text-lg transition-transform group-hover:-translate-x-1.5 duration-200">←</span>
          {t.returnToProducts}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mt-6">
        {/* Left Column - Product Image */}
        <div className="w-full bg-white/70 dark:bg-[#2d2520]/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-stone-200 dark:border-[#3e332c] flex items-center justify-center p-6 min-h-[300px] md:min-h-[450px] shadow-sm">
          <img
            src={product.image}
            alt={getTranslation(product.title)}
            className="w-full h-full max-h-[480px] object-contain rounded-xl transition-transform duration-500 hover:scale-105 dark:brightness-90"
          />
        </div>

        {/* Right Column - Product Info */}
        <div className="flex flex-col justify-between py-2">
          <div>
            {/* Category */}
            <span className="text-xs font-bold uppercase tracking-widest text-[#947051] dark:text-[#c49a74] mb-2 block">
              {getTranslation(product.category)}
            </span>

            {/* Title */}
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-stone-900 dark:text-white">
              {getTranslation(product.title)}
            </h1>

            {/* Price & Favorite Button */}
            <div className="flex items-center justify-between mb-6">
              <span className="text-3xl font-black text-[#947051] dark:text-[#c49a74]">
                ${getTranslation(product.price)}
              </span>
              <button
                id="toggle-favorite-detail-btn"
                onClick={toggleFavorite}
                className="p-3.5 bg-stone-100 hover:bg-[#ffebeb] dark:bg-[#2d2520] dark:hover:bg-red-950/20 rounded-full transition-all duration-300 hover:scale-110 active:scale-95 shadow-sm border border-stone-200/40 dark:border-stone-800 cursor-pointer"
              >
                {isFavorite ? (
                  <IoMdHeart className="text-2xl text-red-500" />
                ) : (
                  <IoMdHeartEmpty className="text-2xl text-stone-600 dark:text-white" />
                )}
              </button>
            </div>

            {/* Stock Level Badge */}
            <div className="mb-6 flex items-center gap-3">
              <span className="text-sm font-bold text-stone-500 dark:text-stone-400">{t.availability}:</span>
              {inStock ? (
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200/50 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/30">
                  <span className="w-2 h-2 rounded-full bg-green-500 dark:bg-green-400 animate-pulse"></span>
                  {t.inStock}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-red-50 text-red-600 border border-red-200/50 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30">
                  <span className="w-2 h-2 rounded-full bg-red-500 dark:bg-red-400"></span>
                  {t.outOfStock}
                </span>
              )}
            </div>

            {/* Description */}
            <div className="border-t border-stone-200 dark:border-[#3e332c] pt-6 mb-6">
              <h3 className="text-xs font-bold uppercase tracking-wider mb-2.5 text-stone-400">{t.description}</h3>
              <p className="text-sm md:text-base text-stone-600 dark:text-stone-300 leading-relaxed font-light">
                {getTranslation(product.description)}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="border-t border-stone-200 dark:border-[#3e332c] pt-6 mt-auto">
            {inStock ? (
              quantity > 0 ? (
                <div className="flex flex-col gap-3">
                  <div className="h-[48px] bg-stone-50 dark:bg-[#3e332c]/60 rounded-xl flex items-center justify-between px-4 border border-[#947051]/70 dark:border-[#c49a74]/70 transition-all duration-300 shadow-md">
                    <button
                      id="quantity-decrease-btn"
                      onClick={handleRemove}
                      className="w-12 h-full flex items-center justify-center font-bold text-xl text-stone-500 dark:text-stone-300 hover:text-[#947051] dark:hover:text-white transition-colors cursor-pointer"
                    >
                      -
                    </button>
                    <span className="font-black text-base text-stone-850 dark:text-white select-none">
                      {quantity}
                    </span>
                    <button
                      id="quantity-increase-btn"
                      onClick={handleAdd}
                      className="w-12 h-full flex items-center justify-center font-bold text-xl text-stone-500 dark:text-stone-300 hover:text-[#947051] dark:hover:text-white transition-colors cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                  <button
                    id="go-to-basket-btn"
                    onClick={() => navigate('/basket')}
                    className="w-full h-[48px] bg-[#947051] hover:bg-[#7d5e44] text-white font-bold text-sm rounded-xl transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer uppercase tracking-wider"
                  >
                    {t.goToBasket}
                  </button>
                </div>
              ) : (
                <button
                  id="add-to-basket-btn"
                  onClick={handleAdd}
                  className="w-full h-[48px] bg-stone-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-[#eaeaea] font-bold text-sm rounded-xl transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer uppercase tracking-wider"
                >
                  {t.addToBasket}
                </button>
              )
            ) : (
              <div className='flex gap-4'>
                <button
                  id="out-of-stock-btn"
                  disabled
                  className="w-full h-[48px] bg-stone-100 text-stone-400 dark:bg-stone-800 dark:text-stone-500 font-bold text-sm rounded-xl cursor-not-allowed border border-stone-200/40 dark:border-stone-700/40 uppercase tracking-wider"
                >
                  {t.temporarilyOutOfStock}
                </button>
                <button className='w-full h-[48px] bg-green-600 hover:bg-green-700 text-white font-bold text-sm rounded-xl transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer uppercase tracking-wider' id="pre-order-btn" onClick={preorder}>{t.preorder}</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div></AnimatedPage>
  );
}

export default ProductDetail;
