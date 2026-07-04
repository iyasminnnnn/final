import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { IoMdHeartEmpty, IoMdHeart } from "react-icons/io";
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { motion } from "framer-motion";
import { getSecondaryCategories } from './secondaryCategoryMap';

const normalizeCategory = (cat) => {
  if (!cat) return "";
  let s = cat.trim().toLowerCase().replace(/\s+/g, "");

  // Specific mappings for known category mismatches
  if (s === "foam") return "foammatress";
  if (s === "spring") return "springmatress";
  if (s === "orthopedic") return "orthopedicmatress";
  if (s === "mattresstoppers" || s === "mattresstopper") return "matresstopper";
  if (s === "filingcabinets") return "fillingcabinets";
  if (s === "cablemanagement") return "cablemanagment";
  if (s === "parasols&umbrellas" || s === "parasolsandumbrellas") return "parasols&umbrellas";
  if (s === "nightlights") return "nightlights";
  if (s === "wallsconces") return "wallscones";
  if (s === "sunloungers" || s === "sunlongers") return "sunloungers";

  return s;
};

const matchCategory = (productCategory, selectedCategory) => {
  const normProduct = normalizeCategory(productCategory);
  const normSelected = normalizeCategory(selectedCategory);

  if (normSelected === "sunloungers") {
    return normProduct === "sunloungers" || normProduct === "sunlongers";
  }

  return normProduct === normSelected;
};

// Checks whether a product's derived secondary categories include the selected category
const matchesSecondaryCategory = (product, selectedCategory) => {
  const secondaryCats = getSecondaryCategories(product);
  return secondaryCats.some((sc) => normalizeCategory(sc) === normalizeCategory(selectedCategory));
};

function ProductList({ basket, onAddToBasket, favorites, onToggleFavorite, user, searchQuery, setSearchQuery, products, t, lang }) {
  const navigate = useNavigate();
  const [visibleProducts, setVisibleProducts] = useState(25);
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedCategory = searchParams.get('category');

  const getTranslation = (field) => {
    if (!field) return "";
    if (typeof field === "object") {
      return field[lang] || field["en"] || "";
    }
    return String(field);
  };

  const getCategoryTranslation = (categoryStr) => {
    if (!categoryStr) return "";

    const words = categoryStr
      .replace(/&/g, ' and ')
      .split(/[^a-zA-Z0-9]+/)
      .filter(Boolean);

    const buildCamel = (wordList) => wordList
      .map((word, index) => index === 0
        ? word.toLowerCase()
        : word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join('');

    const withAnd = buildCamel(words);
    const withoutAnd = buildCamel(words.filter((w) => w.toLowerCase() !== 'and'));

    return t[withAnd] || t[withoutAnd] || categoryStr;
  };

  // Reset page limit on search or category updates (Moved to top-level safely)
  useEffect(() => {
    setVisibleProducts(25);
  }, [searchQuery, selectedCategory]);

  const handleAdd = useCallback((id) => {
    if (!user) {
      toast.error("You must be logged in to add items.");
      return;
    }
    if (Number(id) % 8 === 0) {
      toast.error("This item is temporarily out of stock.");
      return;
    }

    const currentQty = basket[id] || 0;
    onAddToBasket(id, currentQty + 1);
    toast.success("Added to basket!");
  }, [user, basket, onAddToBasket]);

  const handleRemove = useCallback((id) => {
    if (!user) return;
    const currentQty = basket[id] || 0;
    if (currentQty <= 1) {
      onAddToBasket(id, 0);
    } else {
      onAddToBasket(id, currentQty - 1);
    }
    toast.success("Removed from basket!");
  }, [user, basket, onAddToBasket]);

  const toggleFavorite = useCallback((id) => {
    if (!user) {
      toast.error("You must be logged in to favorite items.");
      return;
    }
    onToggleFavorite(id);
  }, [user, onToggleFavorite]);

  if (!products) {
    return (
      <div className="text-center py-20 dark:text-white">
        {t?.loadingProducts || "Loading..."}
      </div>
    );
  }

  // Memoized filter — only recomputes when search/category/products/lang changes
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const query = searchQuery.trim().toLowerCase();

      // If searching, filter text strings directly across fields
      if (query) {
        const title = getTranslation(product.title).toLowerCase();
        const category = getTranslation(product.category).toLowerCase();
        const parent = getTranslation(product.parent).toLowerCase();

        return (
          title.includes(query) ||
          category.includes(query) ||
          parent.includes(query)
        );
      }

      // No active filter search text -> use structural matching system rules
      if (selectedCategory) {
        const matchesPrimary =
          matchCategory(getTranslation(product.categoryEn || product.category), selectedCategory) ||
          matchCategory(getTranslation(product.parentEn || product.parent), selectedCategory);

        const matchesSecondary = matchesSecondaryCategory(product, selectedCategory);

        return matchesPrimary || matchesSecondary;
      }

      return true;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, searchQuery, selectedCategory, lang]);

  return (
    <div className="max-w-7xl xxl:max-w-[1600px] mx-auto px-4 py-8">
      {/* Category header / Clear filter button */}
      {selectedCategory && searchQuery.trim() === "" && (
        <div className="mb-8 flex items-center justify-between bg-white/80 dark:bg-[#2d2520]/80 backdrop-blur-md border border-stone-200/80 dark:border-[#3e332c]/80 px-6 py-4 rounded-2xl shadow-sm transition-all duration-300">
          <div className="flex items-center gap-2">
            <span className="text-stone-500 dark:text-stone-400 text-sm font-medium"> {t.category}:</span>
            <span className="text-base font-extrabold text-[#947051] dark:text-[#c49a74] uppercase tracking-wide">{getCategoryTranslation(selectedCategory)}</span>
            <span className="text-xs text-stone-400 dark:text-stone-500 font-medium"> ({filteredProducts.length} {t.itemsFound})</span>
          </div>
          <button
            onClick={() => {
              setSearchParams({});
              if (setSearchQuery) setSearchQuery("");
              navigate('/');
            }}
            className="text-xs font-bold text-[#947051] hover:text-[#6C533D] dark:text-[#c49a74] dark:hover:text-white underline underline-offset-4 decoration-[#d9bda7] dark:decoration-[#3e332c] transition-colors cursor-pointer"
          >
            {t.showAll}
          </button>
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 dark:text-white bg-white/40 dark:bg-[#2d2520]/40 backdrop-blur-sm border border-stone-200/60 dark:border-[#3e332c]/60 rounded-2xl shadow-sm">
          <p className="text-lg opacity-80 font-semibold m-4">{t.noProductsFound}</p>
          <button
            onClick={() => {
              setSearchParams({});
              if (setSearchQuery) setSearchQuery("");
              navigate('/');
            }}
            className="px-6 py-3 bg-[#947051] text-white dark:bg-white dark:text-black font-bold rounded-xl transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md cursor-pointer text-sm"
          >
            {t.showAllProducts}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 xxl:grid-cols-5 px-4 xs:px-6 sm:px-8 gap-6 sm:gap-8 md:gap-10">
          {filteredProducts.slice(0, visibleProducts).map((product) => {
            const quantity = basket[product.id] || 0;
            const isFavorite = favorites[product.id] || false;

            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="premium-card bg-white dark:bg-[#2d2520] rounded-2xl overflow-hidden border border-stone-200/80 dark:border-[#3e332c]/80 flex flex-col justify-between relative group shadow-sm"
              >
                <button
                  onClick={() => toggleFavorite(product.id)}
                  className="absolute top-3 right-3 z-10 p-2.5 bg-white/90 dark:bg-[#1a1a1a]/85 rounded-full hover:scale-110 active:scale-90 transition-transform backdrop-blur-sm shadow-sm cursor-pointer border border-stone-100 dark:border-stone-800"
                >
                  {isFavorite ? (
                    <IoMdHeart className="text-xl text-red-500" />
                  ) : (
                    <IoMdHeartEmpty className="text-xl text-stone-600 dark:text-white hover:text-red-500 dark:hover:text-red-500 transition-colors" />
                  )}
                </button>

                <div>
                  <div className="w-full h-[220px] bg-stone-50 dark:bg-[#1a1a1a] flex items-center justify-center overflow-hidden border-b border-stone-100 dark:border-stone-800">
                    <img
                      src={product.image}
                      alt={getTranslation(product.title)}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 dark:brightness-75"
                    />
                  </div>

                  <div className="p-5">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#947051] dark:text-[#c49a74] block mb-1.5">
                      {getTranslation(product.category)}
                    </span>
                    <h2 className="text-base font-bold text-stone-900 dark:text-white line-clamp-1 group-hover:text-[#947051] dark:group-hover:text-[#c49a74] transition-colors">
                      {getTranslation(product.title)}
                    </h2>
                    <p className="text-xs text-stone-500 dark:text-stone-400 mt-1.5 line-clamp-2 leading-relaxed font-light">
                      {getTranslation(product.description)}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-lg font-extrabold text-[#947051] dark:text-[#c49a74]">
                      ${product.price}
                    </span>
                    <button
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="text-xs font-bold text-stone-700 dark:text-stone-300 hover:text-[#947051] dark:hover:text-[#c49a74] transition-colors underline underline-offset-4 decoration-stone-200 dark:decoration-stone-700 hover:decoration-[#947051] cursor-pointer"
                    >
                      {t.viewDetails}
                    </button>
                  </div>

                  {Number(product.id) % 8 === 0 ? (
                    <button
                      disabled
                      className="w-full h-[42px] bg-stone-100 text-stone-400 dark:bg-stone-800 dark:text-stone-500 font-bold text-sm rounded-xl cursor-not-allowed border border-stone-200/40 dark:border-stone-700/40"
                    >
                      {t?.outOfStock || "Out of Stock"}
                    </button>
                  ) : quantity > 0 ? (
                    <div className="w-full h-[42px] bg-stone-50 dark:bg-[#3e332c]/60 rounded-xl flex items-center justify-between px-3 border border-[#947051]/70 dark:border-[#c49a74]/70 transition-all duration-300 shadow-md">
                      <button
                        onClick={() => handleRemove(product.id)}
                        className="w-8 h-full flex items-center justify-center font-bold text-xl text-stone-500 dark:text-stone-300 hover:text-[#947051] dark:hover:text-white transition-colors cursor-pointer"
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
              </motion.div>
            );
          })}
        </div>
      )}

      {visibleProducts < filteredProducts.length && (
        <div className="flex justify-center mt-12">
          <button
            onClick={() => setVisibleProducts(prev => prev + 25)}
            className="px-8 py-3.5 bg-stone-900 hover:bg-black text-white dark:bg-white dark:text-black dark:hover:bg-[#eaeaea] font-bold rounded-xl transition-all duration-200 active:scale-95 shadow-sm hover:shadow-md cursor-pointer text-sm"
          >
            {t.showMore}
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductList;