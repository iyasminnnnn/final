import React from 'react';
import { FaArrowLeftLong } from "react-icons/fa6";
import { Link } from 'react-router-dom';
import AnimatedPage from './animatedpage';
function Orders({ orders, t, lang }) {
  if (!t) return null;
  return (
    <AnimatedPage>
      <div className="max-w-5xl xxl:max-w-[1400px] mx-auto px-4 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#947051] dark:text-[#c49a74] hover:text-[#6C533D] dark:hover:text-white transition-all mb-6 font-extrabold uppercase text-xs tracking-wider cursor-pointer"
        >
          <FaArrowLeftLong className="text-lg" /> {t.returnToHome}
        </Link>
        
        <h1 className="text-3xl md:text-4xl font-extrabold mb-8 dark:text-white text-stone-900">
          {t.myOrders}
        </h1>

        {orders.length === 0 ? (
          <div className="bg-white/40 dark:bg-[#2d2520]/40 backdrop-blur-sm border border-stone-200 dark:border-[#3e332c] rounded-2xl p-8 text-center">
            <p className='text-stone-500 dark:text-stone-400 font-semibold'>{t.noOrdersYet}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div
                key={order.id}
                className="flex flex-col gap-5 p-5 sm:p-6 bg-white/80 dark:bg-[#2d2520]/80 backdrop-blur-sm rounded-2xl border border-stone-200 dark:border-stone-850 shadow-sm transition-all duration-300"
              >
                {/* Order header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 dark:border-[#3e332c] pb-4">
                  <h2 className="font-extrabold text-stone-900 dark:text-white text-lg">
                    {t.orderHash}{order.id}
                  </h2>
                  <div className="flex flex-wrap gap-x-6 gap-y-1 text-sm text-stone-550 dark:text-stone-400">
                    <p className="flex gap-1.5 items-center">
                      <span className="font-light">{t.status}:</span>
                      <span className="text-green-600 dark:text-green-400 font-bold uppercase tracking-wider text-xs">{t[order.status.toLowerCase()] || order.status}</span>
                    </p>
                    <p className="flex gap-1.5 items-center">
                      <span className="font-light">{t.items}:</span>
                      <span className="font-bold text-stone-800 dark:text-white">{order.totalQuantity}</span>
                    </p>
                    <p className="flex gap-1.5 items-center">
                      <span className="font-light">{t.total}:</span>
                      <span className="font-bold text-[#947051] dark:text-[#c49a74]">${order.totalPrice}</span>
                    </p>
                    <p className="flex gap-1.5 items-center">
                      <span className="font-light">{t.date}:</span>
                      <span className="font-bold text-stone-800 dark:text-white">{order.date}</span>
                    </p>
                  </div>
                </div>

                {/* Order items list */}
                <div className="flex flex-col gap-3">
                  {(order.items && order.items.length > 0 ? order.items : [{ image: order.image, title: t.orderHash + order.id, quantity: order.totalQuantity, price: order.totalPrice }]).map((item, idx) => (
                    <div key={item.id || idx} className="flex items-center gap-4 bg-stone-50/60 dark:bg-[#1a1a1a]/30 rounded-xl p-3 border border-stone-100 dark:border-stone-800">
                      <img
                        src={item.image}
                        alt={typeof item.title === 'object' ? (item.title[lang] || item.title['en'] || '') : (item.title || '')}
                        className="w-16 h-16 rounded-xl object-cover border border-stone-150 dark:border-stone-800 shadow-sm shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-stone-900 dark:text-white text-sm line-clamp-1">
                          {typeof item.title === 'object' ? (item.title[lang] || item.title['en'] || '') : (item.title || '')}
                        </p>
                        <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                          {t.quantityLabel}: {item.quantity}
                        </p>
                      </div>
                      <span className="font-extrabold text-[#947051] dark:text-[#c49a74] text-sm shrink-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AnimatedPage>
    
  );
}

export default Orders;