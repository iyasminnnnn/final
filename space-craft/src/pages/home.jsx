import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import home1 from "../images/home1.jpg";
import home2 from "../images/home2.png";
import home3 from "../images/home3.jpg";
import ProductList from '../components/productlist';
import AnimatedPage from './animatedpage';

function Home({ basket, onUpdateQuantity, favorites, onToggleFavorite, user, searchQuery, setSearchQuery, t, products, lang }) {
  const [isReadMore, setIsReadMore] = React.useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatedPage>
      {/* Container set to w-full and overflow-x-hidden to prevent horizontal scroll */}
      <div className='flex flex-col w-full overflow-x-hidden !text-black dark:!text-white'>

        {/* Banner: Removed absolute positioning hacks, using standard w-full */}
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
            {/* Slide components remain identical, just ensuring they fit the parent */}
            <SwiperSlide className='w-full h-full relative'>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10 flex flex-col justify-center px-8 sm:px-16 md:px-24 text-left">
                <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-black max-w-xl leading-tight mb-4 select-none drop-shadow-md">
                  Elevate Your Living Space
                </h2>
                <p className="text-white/85 text-xs sm:text-base md:text-lg max-w-md mb-8 select-none font-medium drop-shadow-sm">
                  Explore our curated collection of luxury handcrafted furniture, designed to bring comfort and style.
                </p>
                <button
                  onClick={() => navigate('/?category=Living%20Room%20Furniture')}
                  className="w-fit px-8 py-3.5 bg-white text-stone-900 hover:bg-[#947051] hover:text-white font-extrabold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider"
                >
                  Shop Collection
                </button>
              </div>
              <img src={home1} alt="slide1" className='w-full h-full object-cover select-none pointer-events-none brightness-[0.85] dark:brightness-[0.7]' />
            </SwiperSlide>

            <SwiperSlide className='w-full h-full relative'>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10 flex flex-col justify-center px-8 sm:px-16 md:px-24 text-left">
                <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-black max-w-xl leading-tight mb-4 select-none drop-shadow-md">
                  Artisanal Luxury Comfort
                </h2>
                <p className="text-white/85 text-xs sm:text-base md:text-lg max-w-md mb-8 select-none font-medium drop-shadow-sm">
                  Every piece is handpicked and crafted by leading designers to offer timeless aesthetics and durability.
                </p>
                <button
                  onClick={() => navigate('/?category=Bedroom%20Furniture')}
                  className="w-fit px-8 py-3.5 bg-white text-stone-900 hover:bg-[#947051] hover:text-white font-extrabold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider"
                >
                  Shop Bedrooms
                </button>
              </div>
              <img src={home2} alt="slide2" className='w-full h-full object-cover select-none pointer-events-none brightness-[0.85] dark:brightness-[0.7]' />
            </SwiperSlide>

            <SwiperSlide className='w-full h-full relative'>
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/20 to-transparent z-10 flex flex-col justify-center px-8 sm:px-16 md:px-24 text-left">
                <h2 className="text-white text-3xl sm:text-5xl md:text-6xl font-black max-w-xl leading-tight mb-4 select-none drop-shadow-md">
                  Modern Storage Solutions
                </h2>
                <p className="text-white/85 text-xs sm:text-base md:text-lg max-w-md mb-8 select-none font-medium drop-shadow-sm">
                  Organize your workspace and home with sleek, architectural cabinets, shelves, and side tables.
                </p>
                <button
                  onClick={() => navigate('/?category=Storage%20And%20Organisation')}
                  className="w-fit px-8 py-3.5 bg-white text-stone-900 hover:bg-[#947051] hover:text-white font-extrabold text-xs sm:text-sm rounded-full transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 uppercase tracking-wider"
                >
                  Shop Organizers
                </button>
              </div>
              <img src={home3} alt="slide3" className='w-full h-full object-cover select-none pointer-events-none brightness-[0.85] dark:brightness-[0.7]' />
            </SwiperSlide>
          </Swiper>
        </div>

        {/* Content Wrapper: Added mx-auto and removed aggressive margins */}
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

          {isReadMore && (
            <div className='w-full max-w-7xl xxl:max-w-[1600px] pt-10'>
              <h3 className='text-center font-extrabold text-lg mb-6 uppercase'>
                {t.shopByCategory}
              </h3>
              <div className='flex flex-wrap justify-center gap-3 sm:gap-4 pb-6'>
                <Link to={`/?category=${encodeURIComponent('Living Furniture')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.livingFurniture}
                </Link>
                <Link to={`/?category=${encodeURIComponent('Living Room Furniture')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.livingRoomFurniture}
                </Link>
                <Link to={`/?category=${encodeURIComponent('Storage and Organisation')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.storageAndOrganisation}
                </Link>
                <Link to={`/?category=${encodeURIComponent('Home Office')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.homeOffice}
                </Link>
                <Link to={`/?category=${encodeURIComponent('Shelves')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.shelves}
                </Link>
                <Link to={`/?category=${encodeURIComponent('Bedroom Furniture')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.bedroomFurniture}
                </Link>
                <Link to={`/?category=${encodeURIComponent('Side Table')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.sideTable}
                </Link>
                <Link to={`/?category=${encodeURIComponent('Stool')}`} className="px-5 py-2.5 bg-white/70 dark:bg-[#2d2520]/75 border border-stone-200 dark:border-stone-800 hover:bg-[#947051] hover:text-white rounded-full transition-all text-xs font-semibold tracking-wider">
                  {t.stool}
                </Link>
              </div>
            </div>
          )}
        </div>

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
    </AnimatedPage>
  );
}

export default Home;