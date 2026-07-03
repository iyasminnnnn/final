import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AnimatedPage from './animatedpage';
function Checkout({ onMakeOrder, t, lang }) {
  const navigate = useNavigate();
  const location = useLocation();

const item = location.state?.item;
const basketItems = location.state?.basketItems;

const products = item ? [item] : basketItems || [];
  const [cardName, setCardName] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const [error, setError] = useState("");

  if (!t) return null;

  const handlePay = (e) => {
    e.preventDefault();

    if (cardName.trim() === "") {
      setError(t.enterCardHolderName);
      return;
    }

    if (!/^\d{16}$/.test(cardNumber.replace(/\s/g, ""))) {
      setError(t.cardNumber16Digits);
      return;
    }

   if (!/^\d{2}\/\d{2}$/.test(expiry)) {
  setError(t.expiryMMYY);
  return;
}

const [month, year] = expiry.split("/");

if (Number(month) < 1 || Number(month) > 12 || Number(year)<26) {
  setError(t.invalidMonthYear);
  return;
}

    if (!/^\d{3}$/.test(cvv)) {
      setError(t.cvv3Digits);
      return;
    }

    setError("");

    onMakeOrder(products);

    navigate("/orders");
  };

 if (products.length === 0) {
  return (
    <div className="text-center mt-20 text-red-500">
      {t.noProductSelected}
    </div>
  );
}

  return (
    <AnimatedPage>
      <div className="max-w-xl mx-auto py-12 px-4">
        <div className="bg-white/80 dark:bg-[#2d2520]/80 backdrop-blur-sm rounded-2xl shadow-md border border-stone-200 dark:border-[#3e332c] p-8">
          <h1 className="text-3xl font-extrabold mb-6 dark:text-white text-stone-900">
            {t.checkout}
          </h1>

          <div className="space-y-4 mb-8 border-b border-stone-200 dark:border-stone-800 pb-6">
            {products.map(product => (
              <div key={product.id} className="flex gap-4 items-center bg-stone-50/50 dark:bg-[#1a1a1a]/30 p-3 rounded-xl border border-stone-100 dark:border-stone-850">
                <img
                  src={product.image}
                  alt={typeof product.title === "object" ? (product.title[lang] || product.title["en"]) : product.title}
                  className="w-20 h-20 rounded-xl object-cover border border-stone-150 dark:border-stone-800 shadow-sm"
                />

                <div className="flex-1">
                  <h2 className="font-bold text-base dark:text-white text-stone-900 line-clamp-1">
                    {typeof product.title === "object" ? (product.title[lang] || product.title["en"]) : product.title}
                  </h2>
                  <p className="text-xs text-stone-550 dark:text-stone-400 mt-0.5">
                    {t.quantityLabel}: {product.quantity}
                  </p>
                  <p className="font-extrabold text-base text-[#947051] dark:text-[#c49a74] mt-1">
                    ${(product.price * product.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}

            <div className="pt-4 font-extrabold text-lg dark:text-white text-stone-850 flex justify-between items-center">
              <span>{t.totalLabel}:</span>
              <span className="text-xl text-[#947051] dark:text-[#c49a74] font-black">
                ${products.reduce((sum, p) => sum + p.price * p.quantity, 0).toFixed(2)}
              </span>
            </div>
          </div>

          <form onSubmit={handlePay} className="space-y-5">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-stone-550 dark:text-stone-300">
                {t.cardHolder}
              </label>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="w-full mt-2 p-3 rounded-xl border border-stone-300 dark:border-stone-750 dark:bg-[#1a1a1a]/60 dark:text-white focus:border-[#947051] dark:focus:border-[#c49a74] focus:ring-1 focus:ring-[#947051] dark:focus:ring-[#c49a74] outline-none transition-all text-sm font-medium shadow-inner"
                placeholder="John Doe"
              />
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-stone-550 dark:text-stone-300">
                {t.cardNumber}
              </label>
              <input
                type="text"
                maxLength={16}
                value={cardNumber}
                onChange={(e) =>
                  setCardNumber(e.target.value.replace(/\D/g, ""))
                }
                className="w-full mt-2 p-3 rounded-xl border border-stone-300 dark:border-stone-750 dark:bg-[#1a1a1a]/60 dark:text-white focus:border-[#947051] dark:focus:border-[#c49a74] focus:ring-1 focus:ring-[#947051] dark:focus:ring-[#c49a74] outline-none transition-all text-sm font-medium shadow-inner"
                placeholder="1234123412341234"
              />
            </div>

            <div className="flex gap-4">
              <div className="flex-1">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-550 dark:text-stone-300">
                  {t.expiry}
                </label>
                <input
                  type="text"
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="w-full mt-2 p-3 rounded-xl border border-stone-300 dark:border-stone-750 dark:bg-[#1a1a1a]/60 dark:text-white focus:border-[#947051] dark:focus:border-[#c49a74] focus:ring-1 focus:ring-[#947051] dark:focus:ring-[#c49a74] outline-none transition-all text-sm font-medium shadow-inner"
                />
              </div>

              <div className="flex-1">
                <label className="text-xs font-bold uppercase tracking-wider text-stone-550 dark:text-stone-300">
                  {t.cvv}
                </label>
                <input
                  type="password"
                  maxLength={3}
                  value={cvv}
                  onChange={(e) =>
                    setCvv(e.target.value.replace(/\D/g, ""))
                  }
                  className="w-full mt-2 p-3 rounded-xl border border-stone-300 dark:border-stone-750 dark:bg-[#1a1a1a]/60 dark:text-white focus:border-[#947051] dark:focus:border-[#c49a74] focus:ring-1 focus:ring-[#947051] dark:focus:ring-[#c49a74] outline-none transition-all text-sm font-medium shadow-inner"
                />
              </div>
            </div>

            {error && (
              <div className="bg-red-50 dark:bg-red-950/20 border border-red-200/50 dark:border-red-900/30 text-red-650 dark:text-red-400 rounded-xl p-3 text-sm font-semibold">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full h-[52px] bg-stone-900 text-white hover:bg-black dark:bg-white dark:text-black dark:hover:bg-[#eaeaea] font-bold text-sm rounded-xl transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer uppercase tracking-wider mt-2"
            >
              {t.payNow}
            </button>
          </form>
        </div>
      </div>
    </AnimatedPage>
   
  );
}

export default Checkout;