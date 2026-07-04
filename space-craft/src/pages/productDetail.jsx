import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { furnitureData } from '../components/furnitureData';
import { IoMdHeartEmpty, IoMdHeart, IoMdStar, IoMdStarOutline } from 'react-icons/io';
import toast from 'react-hot-toast';
import AnimatedPage from './animatedpage';

const MOCK_REVIEWERS = [
  { name: "Eleanor Vance", avatarColor: "bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-300" },
  { name: "Marcus Thorne", avatarColor: "bg-blue-100 text-blue-800 dark:bg-blue-950/30 dark:text-blue-300" },
  { name: "Sonia Kovalev", avatarColor: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-300" },
  { name: "Julian Patel", avatarColor: "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/30 dark:text-indigo-300" },
  { name: "Clara Zhang", avatarColor: "bg-rose-100 text-rose-800 dark:bg-rose-950/30 dark:text-rose-300" },
  { name: "Dominic Reyes", avatarColor: "bg-purple-100 text-purple-800 dark:bg-purple-950/30 dark:text-purple-300" },
  { name: "Fiona Gallagher", avatarColor: "bg-teal-100 text-teal-800 dark:bg-teal-950/30 dark:text-teal-300" },
  { name: "Arthur Dent", avatarColor: "bg-orange-100 text-orange-800 dark:bg-orange-950/30 dark:text-orange-300" }
];

const MOCK_COMMENTS_TEMPLATES = [
  {
    rating: 5,
    text: (title, lang) => {
      if (lang === 'az') return `Mükəmməldir! Bu ${title} keyfiyyəti gözləntilərimi aşdı. Ustalıq qüsursuzdur və premium estetikaya tam uyğundur.`;
      if (lang === 'ru') return `Абсолютно потрясающе! Качество этого ${title} превзошло мои ожидания. Мастерство безупречно и отлично соответствует премиальной эстетике.`;
      return `Absolutely stunning! The quality of this ${title} exceeded my expectations. The craftsmanship is flawless, and it matches the premium aesthetic perfectly.`;
    }
  },
  {
    rating: 5,
    text: (title, lang) => {
      if (lang === 'az') return `Bu alışdan çox məmnunam. Materiallar möhkəmdir və ${title} dizaynı müasir və qəşəngdir. Məkanıma gözəl yaraşır!`;
      if (lang === 'ru') return `Очень доволен этой покупкой. Материалы прочные, а дизайн этого ${title} современный и стильный. Прекрасно вписался в интерьер!`;
      return `Very pleased with this purchase. The materials feel solid, and the styling of the ${title} is modern and sleek. Fits beautifully in my space!`;
    }
  },
  {
    rating: 4,
    text: (title, lang) => {
      if (lang === 'az') return `Mükəmməl ${title}! Möhkəm və davamlıdır. Dizaynı zərifdir, baxmayaraq ki, quraşdırma təlimatları bir az daha aydın ola bilərdi. Ümumilikdə, çox tövsiyə olunur.`;
      if (lang === 'ru') return `Отличный ${title}! Он кажется тяжелым и долговечным. Дизайн элегантный, хотя инструкции по сборке могли бы быть немного понятнее. В целом, очень рекомендую.`;
      return `Great ${title}! It feels heavy and durable. The design is elegant, though the assembly instructions could have been slightly clearer. Overall, highly recommended.`;
    }
  },
  {
    rating: 4,
    text: (title, lang) => {
      if (lang === 'az') return `Evim üçün gözəl əlavədir. Bu ${title} tam şəkildəki kimidir. Çox rahat və şıkdır. Çatdırılma sürətli idi.`;
      if (lang === 'ru') return `Прекрасное дополнение к моему дому. Этот ${title} точно такой, как на картинке. Очень удобный и стильный. Доставка была быстрой.`;
      return `Beautiful addition to my home. This ${title} is exactly as pictured. Super comfortable and stylish. Delivery was fast and customer service was helpful.`;
    }
  },
  {
    rating: 5,
    text: (title, lang) => {
      if (lang === 'az') return `Qiymətinə görə inanılmaz dəyər. Başlanğıcda şübhə ilə yanaşırdım, lakin bu ${title} premium hissi onu hər qəpiyinə dəyər edir. Doğrudan da möhtəşəm dizayndır!`;
      if (lang === 'ru') return `Невероятное соотношение цены и качества. Сначала я сомневался, но ощущение премиальности этого ${title} стоит каждого цента. Действительно выдающийся дизайн!`;
      return `Incredible value for money. I was skeptical initially, but the premium feel of this ${title} makes it worth every cent. Truly outstanding design!`;
    }
  },
  {
    rating: 3,
    text: (title, lang) => {
      if (lang === 'az') return `Bu ${title} dizaynı çox gözəldir, lakin künclərin birində kiçik bir cızıq gördüm. Böyük problem deyil, amma qeyd etməyə dəyər. Yenə də yaxşı məhsuldur.`;
      if (lang === 'ru') return `Дизайн этого ${title} довольно приятный, но на одном из углов я заметил небольшую потертость. Не критично, но стоит отметить. Все же хорошая вещь.`;
      return `The design of this ${title} is quite nice, but I noticed a tiny scuff on one of the corners. Not a dealbreaker, but worth noting. Still, a solid piece.`;
    }
  }
];

const getMockComments = (productId, productTitle, lang) => {
  const idNum = parseInt(productId) || 0;
  const count = (idNum % 2 === 0) ? 3 : 2;
  const reviews = [];
  
  for (let i = 0; i < count; i++) {
    const reviewerIndex = (idNum * 3 + i) % MOCK_REVIEWERS.length;
    const templateIndex = (idNum * 7 + i * 2) % MOCK_COMMENTS_TEMPLATES.length;
    
    const reviewer = MOCK_REVIEWERS[reviewerIndex];
    const template = MOCK_COMMENTS_TEMPLATES[templateIndex];
    
    const dateOffset = (idNum * 5 + i * 15) % 120 + 5;
    const reviewDate = new Date();
    reviewDate.setDate(reviewDate.getDate() - dateOffset);
    const formattedDate = reviewDate.toLocaleDateString(lang, {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });

    reviews.push({
      id: `mock-${productId}-${i}`,
      author: reviewer.name,
      rating: template.rating,
      date: formattedDate,
      avatarColor: reviewer.avatarColor,
      content: template.text(productTitle, lang)
    });
  }
  
  return reviews;
};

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

  // Standalone localization helper using local parameter
  const getTranslation = React.useCallback((field) => {
    if (!field) return "";
    if (typeof field === 'object') {
      return field[lang] || field['en'] || "";
    }
    return field;
  }, [lang]);

  // Hook state definitions (must occur before early return)
  const productId = product ? String(product.id) : "";

  const dbItem = React.useMemo(() => {
    if (!productId) return null;
    return furnitureData.flat().find((p) => String(p.id) === String(productId));
  }, [productId]);

  const productTitle = product ? getTranslation(dbItem ? dbItem.title : product.title) : "";

  const mockComments = React.useMemo(() => {
    if (!productId) return [];
    return getMockComments(productId, productTitle, lang);
  }, [productId, productTitle, lang]);

  const [comments, setComments] = React.useState(() => {
    if (!productId) return [];
    const saved = localStorage.getItem('spacecraft_comments');
    const allSavedComments = saved ? JSON.parse(saved) : {};
    const productSaved = allSavedComments[productId] || [];
    return [...productSaved, ...mockComments];
  });

  React.useEffect(() => {
    if (!productId) return;
    const saved = localStorage.getItem('spacecraft_comments');
    const allSavedComments = saved ? JSON.parse(saved) : {};
    const productSaved = allSavedComments[productId] || [];
    setComments([...productSaved, ...mockComments]);
  }, [productId, mockComments]);

  const [newRating, setNewRating] = React.useState(5);
  const [hoverRating, setHoverRating] = React.useState(0);
  const [commentText, setCommentText] = React.useState("");
  const [guestName, setGuestName] = React.useState("");

  // Edit Review States
  const [editingCommentId, setEditingCommentId] = React.useState(null);
  const [editingText, setEditingText] = React.useState("");
  const [editingRating, setEditingRating] = React.useState(5);
  const [editingHoverRating, setEditingHoverRating] = React.useState(0);

  const handleAddComment = (text, rating, authorName) => {
    if (!productId) return;
    const newComment = {
      id: `user-${Date.now()}`,
      author: authorName,
      rating: rating,
      date: new Date().toLocaleDateString(lang, {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      avatarColor: 'bg-stone-250 text-stone-850 dark:bg-stone-800 dark:text-stone-300',
      content: text
    };

    const saved = localStorage.getItem('spacecraft_comments');
    const allSavedComments = saved ? JSON.parse(saved) : {};
    const productSaved = allSavedComments[productId] || [];
    const updatedProductSaved = [newComment, ...productSaved];
    
    allSavedComments[productId] = updatedProductSaved;
    localStorage.setItem('spacecraft_comments', JSON.stringify(allSavedComments));

    setComments([...updatedProductSaved, ...mockComments]);
    toast.success("Review submitted successfully!");
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    if (!user) {
      toast.error("You must be logged in to submit a review.");
      return;
    }
    if (!commentText.trim()) {
      toast.error("Please enter review text.");
      return;
    }
    handleAddComment(commentText, newRating, user.name);
    setCommentText("");
    setNewRating(5);
  };

  const handleDeleteComment = (commentId) => {
    if (!productId) return;
    const saved = localStorage.getItem('spacecraft_comments');
    const allSavedComments = saved ? JSON.parse(saved) : {};
    const productSaved = allSavedComments[productId] || [];
    const updatedProductSaved = productSaved.filter(c => c.id !== commentId);
    
    allSavedComments[productId] = updatedProductSaved;
    localStorage.setItem('spacecraft_comments', JSON.stringify(allSavedComments));

    setComments([...updatedProductSaved, ...mockComments]);
    toast.success("Review deleted successfully!");
  };

  const handleStartEdit = (comment) => {
    setEditingCommentId(comment.id);
    setEditingText(comment.content);
    setEditingRating(comment.rating);
  };

  const handleCancelEdit = () => {
    setEditingCommentId(null);
    setEditingText("");
    setEditingRating(5);
    setEditingHoverRating(0);
  };

  const handleSaveEdit = (commentId) => {
    if (!productId) return;
    if (!editingText.trim()) {
      toast.error("Please enter review text.");
      return;
    }

    const saved = localStorage.getItem('spacecraft_comments');
    const allSavedComments = saved ? JSON.parse(saved) : {};
    const productSaved = allSavedComments[productId] || [];
    const updatedProductSaved = productSaved.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          content: editingText,
          rating: editingRating,
          date: new Date().toLocaleDateString(lang, {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }) + ` (${t.editedComment || "Edited"})`
        };
      }
      return c;
    });

    allSavedComments[productId] = updatedProductSaved;
    localStorage.setItem('spacecraft_comments', JSON.stringify(allSavedComments));

    setComments([...updatedProductSaved, ...mockComments]);
    handleCancelEdit();
    toast.success("Review updated successfully!");
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= rating) {
        stars.push(<IoMdStar key={i} className="text-amber-500 text-lg" />);
      } else {
        stars.push(<IoMdStarOutline key={i} className="text-stone-300 dark:text-stone-600 text-lg" />);
      }
    }
    return stars;
  };

  const averageRating = React.useMemo(() => {
    if (comments.length === 0) return "0.0";
    const sum = comments.reduce((s, c) => s + c.rating, 0);
    return (sum / comments.length).toFixed(1);
  }, [comments]);

  const ratingDistribution = React.useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    comments.forEach(c => {
      if (counts[c.rating] !== undefined) {
        counts[c.rating]++;
      }
    });
    const dist = [];
    for (let i = 5; i >= 1; i--) {
      const count = counts[i];
      const pct = comments.length > 0 ? Math.round((count / comments.length) * 100) : 0;
      dist.push({ stars: i, count, pct });
    }
    return dist;
  }, [comments]);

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
            alt={getTranslation(dbItem ? dbItem.title : product.title)}
            className="w-full h-full max-h-[480px] object-contain rounded-xl transition-transform duration-500 hover:scale-105 dark:brightness-90"
          />
        </div>

        {/* Right Column - Product Info */}
        <div className="flex flex-col justify-between py-2">
          <div>
            {/* Category */}
            <span className="text-xs font-bold uppercase tracking-widest text-[#947051] dark:text-[#c49a74] mb-2 block">
              {getTranslation(dbItem ? dbItem.category : product.category)}
            </span>

            {/* Title */}
            <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight mb-4 text-stone-900 dark:text-white">
              {getTranslation(dbItem ? dbItem.title : product.title)}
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
                {getTranslation(dbItem ? dbItem.description : product.description)}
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

      {/* Reviews & Comments Section */}
      <div className="mt-16 border-t border-stone-200 dark:border-[#3e332c] pt-12">
        <h2 className="text-2xl font-black text-stone-900 dark:text-white mb-8 tracking-tight uppercase">
          {t.reviews || "Customer Reviews"} ({comments.length})
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column: Rating Summary & Review Form */}
          <div className="lg:col-span-1 space-y-8">
            {/* Rating Summary Card */}
            <div className="bg-white/40 dark:bg-[#2d2520]/40 backdrop-blur-sm p-6 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm flex flex-col md:flex-row lg:flex-col items-center gap-6 justify-between">
              <div className="text-center md:text-left lg:text-center shrink-0 w-full md:w-auto lg:w-full">
                <span className="text-6xl font-black text-stone-900 dark:text-white leading-none">
                  {averageRating}
                </span>
                <div className="flex justify-center md:justify-start lg:justify-center gap-0.5 my-2">
                  {renderStars(Math.round(parseFloat(averageRating)))}
                </div>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-bold uppercase tracking-wider">
                  {t.averageRating || "Average Rating"}
                </p>
                <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">
                  ({comments.length} {t.totalReviews || "reviews"})
                </p>
              </div>

              {/* Rating Bars */}
              <div className="w-full space-y-2.5">
                {ratingDistribution.map((item) => (
                  <div key={item.stars} className="flex items-center gap-3 text-xs">
                    <span className="w-12 text-stone-500 dark:text-stone-400 font-bold uppercase whitespace-nowrap">
                      {item.stars} ★
                    </span>
                    <div className="flex-1 h-2 bg-stone-200 dark:bg-stone-850 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full transition-all duration-500"
                        style={{ width: `${item.pct}%` }}
                      ></div>
                    </div>
                    <span className="w-8 text-right font-semibold text-stone-700 dark:text-stone-300">
                      {item.pct}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Write a Review Form */}
            <div className="bg-white/40 dark:bg-[#2d2520]/40 backdrop-blur-sm p-6 rounded-2xl border border-stone-200 dark:border-[#3e332c] shadow-sm">
              <h3 className="text-lg font-extrabold text-stone-900 dark:text-white mb-4 uppercase tracking-wide">
                {t.writeReview || "Write a Review"}
              </h3>
              
              <form onSubmit={handleSubmitReview} className="space-y-4">
                {/* Star selection */}
                <div>
                  <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase mb-2">
                    {t.ratingLabel || "Rating"}
                  </label>
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4, 5].map((starVal) => {
                      const isLit = starVal <= (hoverRating || newRating);
                      return (
                        <button
                          key={starVal}
                          type="button"
                          onClick={() => setNewRating(starVal)}
                          onMouseEnter={() => setHoverRating(starVal)}
                          onMouseLeave={() => setHoverRating(0)}
                          className="focus:outline-none transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                        >
                          {isLit ? (
                            <IoMdStar className="text-2xl text-amber-500" />
                          ) : (
                            <IoMdStarOutline className="text-2xl text-stone-400 dark:text-stone-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Login prompt / posting-as indicator */}
                {!user ? (
                  <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 text-xs">
                    <span className="text-amber-600 dark:text-amber-400 font-bold">⚠ {t.mustBeLoggedInToReview || "You must be logged in to submit a review."}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2.5 py-1 text-xs">
                    <span className="text-stone-400 dark:text-stone-500">Posting as:</span>
                    <span className="font-bold text-[#947051] dark:text-[#c49a74]">{user.name}</span>
                  </div>
                )}

                {/* Review text */}
                <div>
                  <label htmlFor="review-text-input" className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase mb-1.5">
                    {t.reviewLabel || "Review"}
                  </label>
                  <textarea
                    id="review-text-input"
                    rows="4"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder={t.reviewTextPlaceholder || "Share your experience..."}
                    className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-750 bg-stone-50 dark:bg-[#1a1a1a]/60 text-stone-900 dark:text-white focus:border-[#947051] dark:focus:border-[#c49a74] focus:ring-1 focus:ring-[#947051] outline-none transition-all text-sm font-medium resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#947051] hover:bg-[#7d5e44] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md cursor-pointer"
                >
                  {t.postReview || "Submit Review"}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Reviews List */}
          <div className="lg:col-span-2 space-y-4 max-h-[750px] overflow-y-auto pr-2">
            {comments.length === 0 ? (
              <div className="text-center py-12 bg-white/40 dark:bg-[#2d2520]/40 rounded-2xl border border-stone-200 dark:border-[#3e332c] text-stone-450 dark:text-stone-400">
                No reviews yet. Be the first to write a review!
              </div>
            ) : (
              comments.map((comment) => {
                const isEditing = editingCommentId === comment.id;
                const isUserComment = comment.id.startsWith('user-');

                return (
                  <div
                    key={comment.id}
                    className="bg-white/60 dark:bg-[#2d2520]/60 backdrop-blur-sm p-6 rounded-2xl border border-stone-200/80 dark:border-[#3e332c]/80 shadow-sm flex gap-4 transition-all duration-300 hover:shadow-md hover:bg-white dark:hover:bg-[#2d2520]"
                  >
                    {/* Initials Avatar */}
                    <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center font-bold text-sm shadow-sm ${comment.avatarColor || 'bg-stone-200 text-stone-850'}`}>
                      {comment.author.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                    </div>

                    {/* Comment Details */}
                    <div className="flex-1 space-y-1.5">
                      {isEditing ? (
                        /* Edit mode Form */
                        <div className="space-y-4 w-full">
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-bold text-stone-900 dark:text-white">{comment.author}</span>
                            {/* Star Selection in Edit Mode */}
                            <div className="flex gap-1">
                              {[1, 2, 3, 4, 5].map((starVal) => {
                                const isLit = starVal <= (editingHoverRating || editingRating);
                                return (
                                  <button
                                    key={starVal}
                                    type="button"
                                    onClick={() => setEditingRating(starVal)}
                                    onMouseEnter={() => setEditingHoverRating(starVal)}
                                    onMouseLeave={() => setEditingHoverRating(starVal)}
                                    className="focus:outline-none transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                                  >
                                    {isLit ? (
                                      <IoMdStar className="text-xl text-amber-500" />
                                    ) : (
                                      <IoMdStarOutline className="text-xl text-stone-400 dark:text-stone-600" />
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <textarea
                            rows="3"
                            value={editingText}
                            onChange={(e) => setEditingText(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-stone-300 dark:border-stone-750 bg-stone-50 dark:bg-[#1a1a1a]/60 text-stone-900 dark:text-white focus:border-[#947051] dark:focus:border-[#c49a74] focus:ring-1 focus:ring-[#947051] outline-none transition-all text-sm font-medium resize-none"
                          ></textarea>

                          <div className="flex justify-end gap-2 text-xs font-bold">
                            <button
                              type="button"
                              onClick={handleCancelEdit}
                              className="px-4 py-2 border border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                            >
                              {t.cancel || "Cancel"}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(comment.id)}
                              className="px-4 py-2 bg-[#947051] text-white rounded-lg hover:bg-[#7d5e44] transition-colors cursor-pointer"
                            >
                              {t.saveComment || "Save Changes"}
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Normal display mode */
                        <>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-extrabold text-sm text-stone-900 dark:text-white leading-tight">
                                {comment.author}
                              </h4>
                              {isUserComment && (
                                <span className="text-[10px] font-extrabold bg-[#947051]/10 text-[#947051] dark:bg-[#c49a74]/15 dark:text-[#c49a74] px-1.5 py-0.5 rounded uppercase tracking-wider">
                                  You
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-stone-450 dark:text-stone-500 font-medium">
                              {comment.date}
                            </span>
                          </div>

                          <div className="flex justify-between items-center w-full">
                            <div className="flex gap-0.5">
                              {renderStars(comment.rating)}
                            </div>

                            {/* Edit & Delete Action Buttons (visible only on user comments) */}
                            {isUserComment && (
                              <div className="flex gap-3 text-xs font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                                <button
                                  onClick={() => handleStartEdit(comment)}
                                  className="hover:text-[#947051] dark:hover:text-[#c49a74] transition-colors cursor-pointer"
                                >
                                  {t.editReview || "Edit"}
                                </button>
                                <button
                                  onClick={() => handleDeleteComment(comment.id)}
                                  className="hover:text-red-500 transition-colors cursor-pointer"
                                >
                                  {t.deleteReview || "Delete"}
                                </button>
                              </div>
                            )}
                          </div>

                          <p className="text-sm text-stone-650 dark:text-stone-300 leading-relaxed font-light mt-2 whitespace-pre-line">
                            {comment.content}
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div></AnimatedPage>
  );
}

export default ProductDetail;
