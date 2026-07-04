import React, { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { motion, AnimatePresence } from 'framer-motion';
import home1 from "../images/home1.jpg";
import home2 from "../images/home2.png";
import home3 from "../images/home3.jpg";
import ProductList from '../components/productlist';
import AnimatedPage from './animatedpage';

function Home({ basket, onUpdateQuantity, favorites, onToggleFavorite, user, searchQuery, setSearchQuery, t, products, lang }) {
  const [isReadMore, setIsReadMore] = useState(false);
  const navigate = useNavigate();
  const productListRef = useRef(null);

  const scrollToProducts = () => {
    productListRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatedPage>
      <div className='flex flex-col w-full overflow-x-hidden !text-black dark:!text-white'>

        {/* Banner */}
        <div className="w-full h-[360px] xs:h-[420px] sm:h-[480px] md:h-[540px] lg:h-[600px] xl:h-[640px] xxl:h-[680px] overflow-hidden shadow-sm border-b border-stone-200/40 dark:border-stone-850/40">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            loop={true}
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={true}
            observer={true}
            observeParents={true}
            className="mySwiper w-full h-full"
          >
            <SwiperSlide className='w-full h-full relative'>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10 flex flex-col justify-center px-8 sm:px-16 md:px-24 text-left">
                <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-black max-w-xl leading-tight mb-4 select-none drop-shadow-md">
                  {t.slide1Title || "Elevate Your Living Space"}
                </h2>
                <p className="text-white/85 text-xs sm:text-base md:text-lg max-w-md mb-8 select-none font-medium drop-shadow-sm">
                  {t.slide1Text || "Explore our curated collection of luxury handcrafted furniture, designed to bring comfort and style."}
                </p>
                <button
                  onClick={() => {
                    navigate('/?category=Living%20Room%20Furniture');
                    setTimeout(scrollToProducts, 100);
                  }}
                  className="w-fit px-8 py-3.5 bg-white text-stone-900 hover:bg-[#947051] hover:text-white font-extrabold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider"
                >
                  {t.slide1Btn || "Shop Collection"}
                </button>
              </div>
              <img src={home1} alt="slide1" className='w-full h-full object-cover select-none pointer-events-none brightness-[0.85] dark:brightness-[0.7]' />
            </SwiperSlide>

            <SwiperSlide className='w-full h-full relative'>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10 flex flex-col justify-center px-8 sm:px-16 md:px-24 text-left">
                <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-black max-w-xl leading-tight mb-4 select-none drop-shadow-md">
                  {t.slide2Title || "Artisanal Luxury Comfort"}
                </h2>
                <p className="text-white/85 text-xs sm:text-base md:text-lg max-w-md mb-8 select-none font-medium drop-shadow-sm">
                  {t.slide2Text || "Every piece is handpicked and crafted by leading designers to offer timeless aesthetics and durability."}
                </p>
                <button
                  onClick={() => {
                    navigate('/?category=Bedroom%20Furniture');
                    setTimeout(scrollToProducts, 100);
                  }}
                  className="w-fit px-8 py-3.5 bg-white text-stone-900 hover:bg-[#947051] hover:text-white font-extrabold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider"
                >
                  {t.slide2Btn || "Shop Bedrooms"}
                </button>
              </div>
              <img src={home2} alt="slide2" className='w-full h-full object-cover select-none pointer-events-none brightness-[0.85] dark:brightness-[0.7]' />
            </SwiperSlide>

            <SwiperSlide className='w-full h-full relative'>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10 flex flex-col justify-center px-8 sm:px-16 md:px-24 text-left">
                <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-black max-w-xl leading-tight mb-4 select-none drop-shadow-md">
                  {t.slide3Title || "Modern Storage Solutions"}
                </h2>
                <p className="text-white/85 text-xs sm:text-base md:text-lg max-w-md mb-8 select-none font-medium drop-shadow-sm">
                  {t.slide3Text || "Organize your workspace and home with sleek, architectural cabinets, shelves, and side tables."}
                </p>
                <button
                  onClick={() => {
                    navigate('/?category=Storage%20And%20Organisation');
                    setTimeout(scrollToProducts, 100);
                  }}
                  className="w-fit px-8 py-3.5 bg-white text-stone-900 hover:bg-[#947051] hover:text-white font-extrabold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider"
                >
                  {t.slide3Btn || "Shop Organizers"}
                </button>
              </div>
              <img src={home3} alt="slide3" className='w-full h-full object-cover select-none pointer-events-none brightness-[0.85] dark:brightness-[0.7]' />
            </SwiperSlide>
          </Swiper>
        </div>

        {/* Content */}
        <div className='flex flex-col items-center px-4 sm:px-8 text-center py-10'>
          <div className='max-w-6xl text-sm xs:text-base md:text-lg leading-relaxed'>
            <p>
              {t.homeDescriptionIntro}
              {!isReadMore && <span>...</span>}
              {isReadMore && <span> {t.homeDescriptionRest}</span>}
            </p>
            <button
              onClick={() => setIsReadMore(!isReadMore)}
              className='font-bold ml-2 text-[#947051] hover:text-[#6C533D] text-[15px] focus:outline-none'
            >
              {isReadMore ? t.readLess : t.readMore}
            </button>
          </div>

          <AnimatePresence>
            {isReadMore && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="overflow-hidden"
              >
                <div className='w-full max-w-7xl xxl:max-w-[1600px] pt-10'>
                  <h3 className='text-center font-extrabold text-lg mb-6 uppercase'>
                    {t.shopByCategory}
                  </h3>
                  <div className='flex flex-wrap justify-center gap-3 sm:gap-4 pb-6'>
                    {['Living Furniture', 'Living Room Furniture', 'Storage and Organisation', 'Home Office', 'Shelves', 'Bedroom Furniture', 'Side Table', 'Stool'].map((cat) => (
                      <Link key={cat} to={`/?category=${encodeURIComponent(cat)}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                        {t[cat.replace(/\s+/g, '')] || cat}
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div ref={productListRef} className="scroll-mt-24">
          <ProductList
            basket={basket}
            onAddToBasket={onUpdateQuantity}
            favorites={favorites}
            onToggleFavorite={onToggleFavorite}
            user={user}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            t={t}
            products={products}
            lang={lang}
          />
        </div>
      </div>
    </AnimatedPage>
  );
}

export default Home;