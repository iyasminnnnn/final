import React from 'react';
import { furnitureData } from '../components/furnitureData';
import { IoTrashOutline, IoArrowBackOutline } from "react-icons/io5";
import { Link } from 'react-router-dom';
import { useEffect } from 'react';
import { MdBorderColor } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import AnimatedPage from './animatedpage';
function Basket({ basket, onUpdateQuantity, onRemoveItem, user, onMakeOrder, products, lang, t }) {
  const navigate = useNavigate();
  const proceed = () => {
    navigate("/checkout", {
      state: { basketItems }
    });
  };
  const makeOrder = (item) => {
    navigate("/checkout", {
      state: { item }
    });
  };
  // 2. Route Guard: Force unauthorized users out
  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null; // Prevents visual flash while redirecting
  if (!t) return null;

  const rawItems = products || furnitureData.flat();
  const items = rawItems.map(p => ({
    ...p,
    title: typeof p.title === 'object' ? (p.title[lang] || p.title['en'] || '') : p.title,
    category: typeof p.category === 'object' ? (p.category[lang] || p.category['en'] || '') : p.category,
    description: typeof p.description === 'object' ? (p.description[lang] || p.description['en'] || '') : p.description,
  }));

  // Convert the basket object { id: quantity } into full product details
  const basketItems = Object.keys(basket).map((id) => {
    const product = items.find((p) => String(p.id) === String(id));
    return { ...product, quantity: basket[id] };
  }).filter(item => item.id);
  // Calculate totals
  const subtotal = basketItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 50 : 0; // Flat shipping rate example
  const total = subtotal + shipping;

  // --- EMPTY BASKET STATE ---
  if (basketItems.length === 0) {
    return (
      <AnimatedPage>
        <div className="max-w-7xl xxl:max-w-[1600px] mx-auto px-4 py-20 flex flex-col items-center justify-center text-center">
          <h2 className="text-3xl font-bold mb-4 dark:text-white">{t.basketEmpty}</h2>
          <p className="text-gray-500 dark:text-gray-400 mb-8">{t.basketEmptyDesc}</p>

          <Link to="/">
            <button className="px-8 py-3 bg-black text-white dark:bg-white dark:text-black font-bold rounded-md hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors">
              {t.continueShopping}
            </button>
          </Link>
        </div>
      </AnimatedPage>


    );
  }

  // --- POPULATED BASKET STATE ---
  return (
    <AnimatedPage>
      <div className="max-w-7xl xxl:max-w-[1600px] mx-auto px-4 py-8 md:py-12">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#947051] dark:text-[#c49a74] hover:text-[#6C533D] dark:hover:text-white transition-all mb-6 font-extrabold uppercase text-xs tracking-wider cursor-pointer"
        >
          <IoArrowBackOutline className="text-xl" /> {t.returnToHome}
        </Link>

        <h1 className="text-3xl md:text-4xl font-extrabold mb-8 dark:text-white">{t.shoppingBasket}</h1>

        <div className="flex flex-col lg:flex-row gap-10">

          {/* Left Side: Product List */}
          <div className="flex-1 space-y-6">
            {basketItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-6 p-5 sm:p-6 bg-white dark:bg-[#2d2520] rounded-2xl border border-stone-200/85 dark:border-[#3e332c]/85 shadow-sm transition-all duration-300"
              >
                {/* Product Image */}
                <div className="w-full sm:w-32 h-32 bg-stone-50 dark:bg-[#1a1a1a] rounded-xl overflow-hidden shrink-0 border border-stone-100 dark:border-stone-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover dark:brightness-75"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 w-full flex flex-col justify-between h-full">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#947051] dark:text-[#c49a74] block mb-1">
                        {item.category}
                      </span>
                      <h3 className="text-lg font-bold text-stone-900 dark:text-white line-clamp-1">
                        {item.title}
                      </h3>
                    </div>

                    {/* --- UPDATED PRICE DISPLAY --- */}
                    <div className="text-right">
                      <span className="text-lg font-extrabold text-[#947051] dark:text-[#c49a74] block">
                        {/* Multiplies the unit price by the quantity */}
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                      {/* Only show the "each" label if they have more than 1 of this item */}
                      {item.quantity > 1 && (
                        <span className="text-xs text-stone-500 dark:text-stone-400">
                          ${item.price.toFixed(2)} {t.each}
                        </span>
                      )}
                    </div>
                    {/* ----------------------------- */}

                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
                    {/* Quantity Counter */}
                    <div className="h-[42px] bg-stone-50 dark:bg-[#1a1a1a]/60 rounded-xl flex items-center justify-between px-2 w-28 xs:w-32 border border-[#947051]/70 dark:border-[#c49a74]/70 transition-all duration-300 shadow-md">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-full flex items-center justify-center font-bold text-xl text-stone-550 dark:text-stone-300 hover:text-[#947051] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        -
                      </button>
                      <span className="font-extrabold text-sm text-stone-850 dark:text-white select-none">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-full flex items-center justify-center font-bold text-xl text-stone-550 dark:text-stone-300 hover:text-[#947051] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        +
                      </button>
                    </div>

                    {/* Make Order button */}
                    <button 
                      onClick={() => makeOrder(item)}
                      className="flex items-center gap-2 bg-green-50/50 hover:bg-green-100/60 dark:bg-green-950/20 dark:hover:bg-green-900/30 rounded-xl px-4 h-[42px] border border-green-200/40 dark:border-green-900/30 text-green-705 dark:text-green-400 font-bold transition-all cursor-pointer active:scale-97"
                    >
                      <MdBorderColor className="text-lg text-green-600 dark:text-green-400" />
                      <span className="text-xs xs:text-sm">{t.makeAnOrder}</span>
                    </button>

                    {/* Remove Button */}
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="flex items-center gap-2 text-xs xs:text-sm font-bold text-red-600 hover:text-red-700 hover:bg-red-50/30 dark:hover:bg-red-950/10 border border-stone-200 dark:border-[#3e332c] dark:bg-[#1a1a1a] px-4 h-[42px] rounded-xl cursor-pointer transition-all active:scale-97"
                    >
                      <IoTrashOutline className="text-lg" />
                      <span>{t.remove}</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Order Summary */}
          <div className="w-full lg:w-[400px] shrink-0">
            <div className="bg-white/80 dark:bg-[#2d2520]/80 backdrop-blur-sm p-8 rounded-2xl border border-stone-200/80 dark:border-[#3e332c]/80 shadow-sm sticky top-[100px] transition-all duration-300">
              <h2 className="text-xl font-extrabold mb-6 dark:text-white border-b border-stone-200 dark:border-[#3e332c] pb-4 uppercase tracking-wider">
                {t.orderSummary}
              </h2>

              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-stone-600 dark:text-stone-300">
                  <span>{t.subtotal} ({basketItems.reduce((acc, item) => acc + item.quantity, 0)} {t.itemsCount})</span>
                  <span className="font-extrabold text-stone-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-600 dark:text-stone-300">
                  <span>{t.shipping}</span>
                  <span className="font-extrabold text-stone-900 dark:text-white">${shipping.toFixed(2)}</span>
                </div>
              </div>

              <div className="border-t border-stone-200 dark:border-[#3e332c] pt-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-base font-extrabold dark:text-white">{t.total}</span>
                  <span className="text-2xl font-black text-[#947051] dark:text-[#c49a74]">${total.toFixed(2)}</span>
                </div>
              </div>

              <button className="w-full h-[52px] bg-stone-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-[#eaeaea] font-bold text-sm rounded-xl transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer uppercase tracking-wider" onClick={proceed}>
                {t.proceedToCheckout}
              </button>
            </div>
          </div>

        </div>
      </div>
    </AnimatedPage>
  );
}

export default Basket;