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
                className="flex flex-col sm:flex-row items-start sm:items-center gap-6 p-5 sm:p-6 bg-white/80 dark:bg-[#2d2520]/80 backdrop-blur-sm rounded-2xl border border-stone-200 dark:border-stone-850 shadow-sm transition-all duration-300"
              >
                <img
                  src={order.image}
                  alt="Order item"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl object-cover border border-stone-155 dark:border-stone-800 shadow-sm shrink-0"
                />

                <div className="flex-1 space-y-1">
                  <h2 className="font-extrabold text-stone-900 dark:text-white text-lg">
                    {t.orderHash}{order.id}
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm text-stone-550 dark:text-stone-400">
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
              </div>
            ))}
          </div>
        )}
      </div>
    </AnimatedPage>
    
  );
}

export default Orders;