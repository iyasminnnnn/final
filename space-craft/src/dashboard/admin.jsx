import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaArrowLeftLong, FaTrashCan, FaPlus, FaXmark, FaStar, FaRegStar, FaComments, FaBoxOpen, FaEye } from "react-icons/fa6";
import AnimatedPage from '../pages/animatedpage';
import { AnimatePresence, motion } from 'framer-motion';
import { furnitureData } from '../components/furnitureData';
import { IoMdStar, IoMdStarOutline } from 'react-icons/io';
import toast from 'react-hot-toast';

/* ─── Mock comment helpers (mirrors productDetail logic) ─── */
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
  { rating: 5, text: (title, lang) => lang === 'az' ? `Mükəmməldir! Bu ${title} keyfiyyəti gözləntilərimi aşdı.` : lang === 'ru' ? `Абсолютно потрясающе! Качество этого ${title} превзошло мои ожидания.` : `Absolutely stunning! The quality of this ${title} exceeded my expectations.` },
  { rating: 5, text: (title, lang) => lang === 'az' ? `Bu alışdan çox məmnunam. ${title} dizaynı müasir və qəşəngdir.` : lang === 'ru' ? `Очень доволен этой покупкой. Дизайн этого ${title} современный и стильный.` : `Very pleased with this purchase. The styling of the ${title} is modern and sleek.` },
  { rating: 4, text: (title, lang) => lang === 'az' ? `Mükəmməl ${title}! Möhkəm və davamlıdır. Dizaynı zərifdir.` : lang === 'ru' ? `Отличный ${title}! Он кажется тяжелым и долговечным.` : `Great ${title}! It feels heavy and durable. The design is elegant.` },
  { rating: 4, text: (title, lang) => lang === 'az' ? `Evim üçün gözəl əlavədir. Bu ${title} tam şəkildəki kimidir.` : lang === 'ru' ? `Прекрасное дополнение к моему дому. Этот ${title} точно такой, как на картинке.` : `Beautiful addition to my home. This ${title} is exactly as pictured.` },
  { rating: 5, text: (title, lang) => lang === 'az' ? `Qiymətinə görə inanılmaz dəyər. Bu ${title} premium hissi onu hər qəpiyinə dəyər edir.` : lang === 'ru' ? `Невероятное соотношение цены и качества. Ощущение премиальности этого ${title} стоит каждого цента.` : `Incredible value for money. The premium feel of this ${title} makes it worth every cent.` },
  { rating: 3, text: (title, lang) => lang === 'az' ? `Bu ${title} dizaynı çox gözəldir, lakin kiçik bir cızıq gördüm.` : lang === 'ru' ? `Дизайн этого ${title} довольно приятный, но я заметил небольшую потертость.` : `The design of this ${title} is quite nice, but I noticed a tiny scuff. Still, a solid piece.` },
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
    const formattedDate = reviewDate.toLocaleDateString(lang === 'az' ? 'en' : lang, { year: 'numeric', month: 'long', day: 'numeric' });
    reviews.push({
      id: `mock-${productId}-${i}`,
      author: reviewer.name,
      rating: template.rating,
      date: formattedDate,
      avatarColor: reviewer.avatarColor,
      content: template.text(productTitle, lang),
      isMock: true,
    });
  }
  return reviews;
};

/* ─── Admin-only read-only Product Detail Modal ─── */
function AdminProductModal({ product, onClose, lang, t, getDisplayField, onDeleteComment }) {
  const isDark = useSelector((state) => state.theme.isDarkMode);

  const getTranslation = (field) => {
    if (!field) return "";
    if (typeof field === "object") return field[lang] || field["en"] || "";
    return String(field);
  };

  const dbItem = useMemo(() => {
    if (!product) return null;
    return furnitureData.flat().find((p) => String(p.id) === String(product.id));
  }, [product]);

  const productTitle = product ? getTranslation(dbItem ? dbItem.title : product.title) : "";
  const productId = product ? String(product.id) : "";

  const mockComments = useMemo(() => {
    if (!productId) return [];
    return getMockComments(productId, productTitle, lang);
  }, [productId, productTitle, lang]);

  const getVisibleComments = () => {
    if (!productId) return [];
    const saved = localStorage.getItem('spacecraft_comments');
    const all = saved ? JSON.parse(saved) : {};
    const hiddenRaw = localStorage.getItem('spacecraft_admin_hidden_reviews');
    const hidden = hiddenRaw ? JSON.parse(hiddenRaw) : [];
    const userComments = all[productId] || [];
    const visibleMocks = mockComments.filter(m => !hidden.includes(m.id));
    return [...userComments, ...visibleMocks];
  };

  const [comments, setComments] = useState(getVisibleComments);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  React.useEffect(() => {
    if (!productId) return;
    setComments(getVisibleComments());
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productId, mockComments]);

  const handleModalDeleteComment = (comment) => {
    if (confirmDeleteId === comment.id) {
      // Confirmed — actually delete
      if (comment.id.startsWith('mock-')) {
        // Hide mock review via admin-hidden list
        const hiddenRaw = localStorage.getItem('spacecraft_admin_hidden_reviews');
        const hidden = hiddenRaw ? JSON.parse(hiddenRaw) : [];
        if (!hidden.includes(comment.id)) hidden.push(comment.id);
        localStorage.setItem('spacecraft_admin_hidden_reviews', JSON.stringify(hidden));
      } else {
        // Remove user review from storage
        const saved = localStorage.getItem('spacecraft_comments');
        const all = saved ? JSON.parse(saved) : {};
        all[productId] = (all[productId] || []).filter(c => c.id !== comment.id);
        localStorage.setItem('spacecraft_comments', JSON.stringify(all));
      }
      setComments(prev => prev.filter(c => c.id !== comment.id));
      setConfirmDeleteId(null);
      if (onDeleteComment) onDeleteComment(comment);
      toast.success('Review removed.');
    } else {
      setConfirmDeleteId(comment.id);
    }
  };

  const averageRating = useMemo(() => {
    if (comments.length === 0) return "0.0";
    const sum = comments.reduce((s, c) => s + c.rating, 0);
    return (sum / comments.length).toFixed(1);
  }, [comments]);

  const ratingDistribution = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    comments.forEach(c => { if (counts[c.rating] !== undefined) counts[c.rating]++; });
    const dist = [];
    for (let i = 5; i >= 1; i--) {
      const count = counts[i];
      const pct = comments.length > 0 ? Math.round((count / comments.length) * 100) : 0;
      dist.push({ stars: i, count, pct });
    }
    return dist;
  }, [comments]);

  const renderStars = (rating) => {
    return [1, 2, 3, 4, 5].map(i =>
      i <= rating
        ? <IoMdStar key={i} className="text-amber-500 text-lg" />
        : <IoMdStarOutline key={i} className="text-stone-300 dark:text-stone-600 text-lg" />
    );
  };

  const inStock = product ? product.id % 8 !== 0 : true;

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/60 backdrop-blur-sm p-4 pt-8 pb-8"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className={`relative w-full max-w-5xl rounded-2xl shadow-2xl border overflow-hidden ${isDark ? 'bg-[#1a1a1a] border-stone-800 text-white' : 'bg-[#F5DDC9] border-stone-300 text-stone-900'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className={`flex items-center justify-between px-6 py-4 border-b ${isDark ? 'border-stone-800 bg-stone-900/60' : 'border-stone-300 bg-white/60'}`}>
          <div className="flex items-center gap-3">
            <FaEye className="text-[#947051]" />
            <span className="font-bold text-sm uppercase tracking-wider text-[#947051]">
              Admin Preview
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-stone-200 dark:hover:bg-stone-700 transition-colors cursor-pointer"
          >
            <FaXmark className="text-lg" />
          </button>
        </div>

        {/* Product Detail Content */}
        <div className="p-6 md:p-8">
          {/* Product Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Left: Image */}
            <div className={`w-full rounded-2xl overflow-hidden border flex items-center justify-center p-6 min-h-[280px] md:min-h-[380px] shadow-sm ${isDark ? 'bg-[#2d2520]/50 border-[#3e332c]' : 'bg-white/70 border-stone-200'}`}>
              <img
                src={product.image}
                alt={productTitle}
                className="w-full h-full max-h-[400px] object-contain rounded-xl transition-transform duration-500 hover:scale-105 dark:brightness-90"
              />
            </div>

            {/* Right: Info */}
            <div className="flex flex-col justify-between py-2">
              <div>
                {/* Category */}
                <span className="text-xs font-bold uppercase tracking-widest text-[#947051] dark:text-[#c49a74] mb-2 block">
                  {getTranslation(dbItem ? dbItem.category : product.category)}
                </span>

                {/* Title */}
                <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-4">
                  {productTitle}
                </h2>

                {/* Price */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl font-black text-[#947051] dark:text-[#c49a74]">
                    ${Number(product.price).toFixed(2)}
                  </span>
                  <span className="text-xs font-mono text-stone-400 dark:text-stone-500">
                    #{String(product.id).slice(-6)}
                  </span>
                </div>

                {/* Stock Status */}
                <div className="mb-6 flex items-center gap-3">
                  <span className="text-sm font-bold text-stone-500 dark:text-stone-400">{t.availability}:</span>
                  {inStock ? (
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-green-50 text-green-700 border border-green-200/50 dark:bg-green-950/20 dark:text-green-400 dark:border-green-900/30">
                      <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                      {t.inStock}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-red-50 text-red-600 border border-red-200/50 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30">
                      <span className="w-2 h-2 rounded-full bg-red-500"></span>
                      {t.outOfStock}
                    </span>
                  )}
                </div>

                {/* Description */}
                <div className={`border-t pt-6 mb-6 ${isDark ? 'border-[#3e332c]' : 'border-stone-200'}`}>
                  <h3 className="text-xs font-bold uppercase tracking-wider mb-2.5 text-stone-400">{t.description}</h3>
                  <p className="text-sm md:text-base text-stone-600 dark:text-stone-300 leading-relaxed font-light">
                    {getTranslation(dbItem ? dbItem.description : product.description)}
                  </p>
                </div>
              </div>

              {/* Admin notice — no actions */}
              <div className={`border-t pt-4 ${isDark ? 'border-[#3e332c]' : 'border-stone-200'}`}>
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700">
                  <FaEye className="text-stone-400 shrink-0" />
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                    Admin read-only preview — purchase actions are disabled.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section — read-only, no add form */}
          <div className={`mt-12 border-t pt-10 ${isDark ? 'border-[#3e332c]' : 'border-stone-200'}`}>
            <h3 className="text-xl font-black tracking-tight uppercase mb-8">
              {t.reviews || "Customer Reviews"} ({comments.length})
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              {/* Rating Summary */}
              <div className={`lg:col-span-1 p-6 rounded-2xl border shadow-sm flex flex-col items-center gap-6 ${isDark ? 'bg-[#2d2520]/40 border-[#3e332c]' : 'bg-white/40 border-stone-200'}`}>
                <div className="text-center w-full">
                  <span className="text-6xl font-black leading-none">{averageRating}</span>
                  <div className="flex justify-center gap-0.5 my-2">
                    {renderStars(Math.round(parseFloat(averageRating)))}
                  </div>
                  <p className="text-xs text-stone-500 dark:text-stone-400 font-bold uppercase tracking-wider">
                    {t.averageRating || "Average Rating"}
                  </p>
                  <p className="text-xs text-stone-400 dark:text-stone-500 mt-1">
                    ({comments.length} {t.totalReviews || "reviews"})
                  </p>
                </div>
                <div className="w-full space-y-2.5">
                  {ratingDistribution.map((item) => (
                    <div key={item.stars} className="flex items-center gap-3 text-xs">
                      <span className="w-12 text-stone-500 dark:text-stone-400 font-bold uppercase whitespace-nowrap">
                        {item.stars} ★
                      </span>
                      <div className="flex-1 h-2 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full transition-all duration-500" style={{ width: `${item.pct}%` }}></div>
                      </div>
                      <span className="w-8 text-right font-semibold text-stone-700 dark:text-stone-300">{item.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-2 space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {comments.length === 0 ? (
                  <div className={`text-center py-12 rounded-2xl border text-stone-400 ${isDark ? 'bg-[#2d2520]/40 border-[#3e332c]' : 'bg-white/40 border-stone-200'}`}>
                    No reviews yet for this product.
                  </div>
                ) : (
                  comments.map((comment) => {
                    const isPendingConfirm = confirmDeleteId === comment.id;
                    return (
                      <div
                        key={comment.id}
                        className={`p-5 rounded-2xl border flex gap-4 shadow-sm transition-all duration-200 ${isPendingConfirm ? 'border-red-400/60 bg-red-50/60 dark:bg-red-950/20 dark:border-red-800/60' : isDark ? 'bg-[#2d2520]/60 border-[#3e332c]/80' : 'bg-white/60 border-stone-200/80'}`}
                      >
                        <div className={`w-10 h-10 rounded-full shrink-0 flex items-center justify-center font-bold text-sm shadow-sm ${comment.avatarColor || 'bg-stone-200 text-stone-800'}`}>
                          {comment.author.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                        </div>
                        <div className="flex-1 space-y-1.5">
                          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                            <div>
                              <h4 className="font-extrabold text-sm leading-tight">{comment.author}</h4>
                              <span className="text-xs text-stone-500 dark:text-stone-500 font-medium">{comment.date}</span>
                            </div>
                            {isPendingConfirm ? (
                              <div className="flex items-center gap-2 shrink-0">
                                <span className="text-xs font-bold text-red-600 dark:text-red-400">Confirm delete?</span>
                                <button
                                  onClick={() => handleModalDeleteComment(comment)}
                                  className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                                >
                                  Yes
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-3 py-1 border border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-400 text-xs font-bold rounded-lg cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleModalDeleteComment(comment)}
                                className="text-red-400 hover:text-red-600 dark:hover:text-red-400 p-1.5 transition-colors cursor-pointer rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20 shrink-0"
                                title="Delete review"
                              >
                                <FaTrashCan className="text-sm" />
                              </button>
                            )}
                          </div>
                          <div className="flex gap-0.5">{renderStars(comment.rating)}</div>
                          <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-light mt-2 whitespace-pre-line">
                            {comment.content}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Main Admin Dashboard ─── */
function AdminDashboard({ products, onAddProduct, onDeleteProduct, lang, t, registeredUsers = [], setRegisteredUsers, currentUser, setCurrentUser }) {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDarkMode);

  if (!t) return null;

  const getTranslation = (field) => {
    if (!field) return "";
    if (typeof field === "object") return field[lang] || field["en"] || "";
    return field;
  };

  const getDisplayField = (product, fieldName) => {
    const flatDb = furnitureData.flat();
    const dbItem = flatDb.find(p => String(p.id) === String(product.id));
    if (dbItem && dbItem[fieldName]) return getTranslation(dbItem[fieldName]);
    return getTranslation(product[fieldName]);
  };

  // ── Tab state ──
  const [activeTab, setActiveTab] = useState('products'); // 'products' | 'comments' | 'users'

  // ── User management state ──
  const [confirmDeleteUserId, setConfirmDeleteUserId] = useState(null);

  const handleDeleteUser = (userEmail) => {
    if (confirmDeleteUserId === userEmail) {
      // Wipe all user data from localStorage
      const allBaskets = JSON.parse(localStorage.getItem('spacecraft_baskets') || '{}');
      const allFavorites = JSON.parse(localStorage.getItem('spacecraft_favorites') || '{}');
      const allOrders = JSON.parse(localStorage.getItem('spacecraft_orders') || '{}');
      const allComments = JSON.parse(localStorage.getItem('spacecraft_comments') || '{}');

      delete allBaskets[userEmail];
      delete allFavorites[userEmail];
      delete allOrders[userEmail];

      // Remove user comments from all products
      Object.keys(allComments).forEach(productId => {
        allComments[productId] = allComments[productId].filter(
          c => !c.id.startsWith('user-') || c.authorEmail !== userEmail
        );
      });

      localStorage.setItem('spacecraft_baskets', JSON.stringify(allBaskets));
      localStorage.setItem('spacecraft_favorites', JSON.stringify(allFavorites));
      localStorage.setItem('spacecraft_orders', JSON.stringify(allOrders));
      localStorage.setItem('spacecraft_comments', JSON.stringify(allComments));

      setRegisteredUsers(prev => prev.filter(u => u.email !== userEmail));

      // If the deleted user is currently logged in, sign them out
      if (currentUser && currentUser.email === userEmail) {
        setCurrentUser(null);
        toast.success('User deleted and signed out.');
      } else {
        toast.success('User account deleted.');
      }
      setConfirmDeleteUserId(null);
    } else {
      setConfirmDeleteUserId(userEmail);
    }
  };

  // ── Product detail modal ──
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ── Add product form ──
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !category || !image) return;
    onAddProduct({ id: Date.now(), title, price: parseFloat(price), category, image, description });
    setTitle(''); setPrice(''); setCategory(''); setImage(''); setDescription('');
    setShowForm(false);
  };

  // ── All comments aggregation (respects admin-hidden mock IDs) ──
  const allComments = useMemo(() => {
    const saved = localStorage.getItem('spacecraft_comments');
    const allSaved = saved ? JSON.parse(saved) : {};
    const hiddenRaw = localStorage.getItem('spacecraft_admin_hidden_reviews');
    const hidden = hiddenRaw ? JSON.parse(hiddenRaw) : [];
    const result = [];

    products.forEach(product => {
      const productId = String(product.id);
      const productTitle = getDisplayField(product, 'title');

      // User comments
      const userComments = (allSaved[productId] || []).map(c => ({
        ...c,
        productId,
        productTitle,
        productImage: product.image,
        isUser: true,
        isMock: false,
      }));

      // Mock comments (filter out admin-hidden ones)
      const mockComments = getMockComments(productId, productTitle, lang)
        .filter(m => !hidden.includes(m.id))
        .map(c => ({
          ...c,
          productId,
          productTitle,
          productImage: product.image,
          isUser: false,
          isMock: true,
        }));

      result.push(...userComments, ...mockComments);
    });

    // Sort user comments first, then mock
    return result.sort((a, b) => {
      if (a.isUser && !b.isUser) return -1;
      if (!a.isUser && b.isUser) return 1;
      return 0;
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, lang]);

  const [commentList, setCommentList] = useState(allComments);

  // Refresh comment list when tab is opened
  React.useEffect(() => {
    setCommentList(allComments);
  }, [allComments, activeTab]);

  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const handleDeleteComment = (comment) => {
    if (confirmDeleteId === comment.id) {
      // Confirmed — proceed with deletion
      if (comment.isMock || comment.id.startsWith('mock-')) {
        // Persist mock hide via admin-hidden list
        const hiddenRaw = localStorage.getItem('spacecraft_admin_hidden_reviews');
        const hidden = hiddenRaw ? JSON.parse(hiddenRaw) : [];
        if (!hidden.includes(comment.id)) hidden.push(comment.id);
        localStorage.setItem('spacecraft_admin_hidden_reviews', JSON.stringify(hidden));
      } else {
        // Remove user review from storage
        const saved = localStorage.getItem('spacecraft_comments');
        const all = saved ? JSON.parse(saved) : {};
        all[comment.productId] = (all[comment.productId] || []).filter(c => c.id !== comment.id);
        localStorage.setItem('spacecraft_comments', JSON.stringify(all));
      }
      setCommentList(prev => prev.filter(c => c.id !== comment.id));
      setConfirmDeleteId(null);
      toast.success('Review removed.');
    } else {
      setConfirmDeleteId(comment.id);
    }
  };

  const renderStars = (rating) =>
    [1, 2, 3, 4, 5].map(i =>
      i <= rating
        ? <IoMdStar key={i} className="text-amber-500 text-sm" />
        : <IoMdStarOutline key={i} className="text-stone-300 dark:text-stone-600 text-sm" />
    );

  return (
    <AnimatedPage>
      {/* Product detail modal */}
      <AnimatePresence>
        {selectedProduct && (
          <AdminProductModal
            key="product-modal"
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            lang={lang}
            t={t}
            getDisplayField={getDisplayField}
            onDeleteComment={(deletedComment) => {
              setCommentList(prev => prev.filter(c => c.id !== deletedComment.id));
            }}
          />
        )}
      </AnimatePresence>

      <div className={`min-h-screen w-full transition-colors duration-300 ${isDark ? 'dark bg-[#1a1a1a]' : 'bg-[#F5DDC9]'}`}>
        <div className="max-w-7xl xxl:max-w-[1600px] mx-auto p-4 sm:p-6 lg:p-8 text-black dark:text-white">

          {/* Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold">{t.adminPanel}</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm sm:text-base">{t.adminPanelDesc}</p>
            </div>
            <div className="flex items-center gap-3 w-full sm:w-auto">
              {activeTab === 'products' && (
                <button
                  onClick={() => setShowForm(!showForm)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#947051] text-white hover:bg-[#6C533D] transition-colors font-medium cursor-pointer"
                >
                  <FaPlus /> {t.addProduct}
                </button>
              )}
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-stone-700 rounded-lg text-gray-500 hover:text-black dark:text-stone-400 dark:hover:text-white transition-colors font-medium bg-gray-50 dark:bg-stone-800"
              >
                <FaArrowLeftLong /> {t.liveStore}
              </Link>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap gap-1 mb-8 bg-gray-100 dark:bg-stone-900 p-1 rounded-xl border border-gray-200 dark:border-stone-800 w-full sm:w-fit">
            <button
              onClick={() => setActiveTab('products')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-bold text-sm transition-all duration-200 cursor-pointer flex-1 sm:flex-none justify-center sm:justify-start ${
                activeTab === 'products'
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
              }`}
            >
              <FaBoxOpen />
              <span className="hidden xs:inline">{t.totalProducts || "Products"}</span>
              <span className="xs:hidden">({products.length})</span>
              <span className="hidden xs:inline">({products.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('comments')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-bold text-sm transition-all duration-200 cursor-pointer flex-1 sm:flex-none justify-center sm:justify-start ${
                activeTab === 'comments'
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
              }`}
            >
              <FaComments />
              <span className="hidden xs:inline">{t.reviews || "Comments"}</span>
              <span className="xs:hidden">({commentList.length})</span>
              <span className="hidden xs:inline">({commentList.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-bold text-sm transition-all duration-200 cursor-pointer flex-1 sm:flex-none justify-center sm:justify-start ${
                activeTab === 'users'
                  ? 'bg-white dark:bg-stone-700 text-stone-900 dark:text-white shadow-sm'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200'
              }`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20"><path d="M9 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0zM2 6a3 3 0 1 1 6 0 3 3 0 0 1-6 0zM10 13c-2.67 0-8 1.34-8 4v1h16v-1c0-2.66-5.33-4-8-4zM3 13c-.55 0-1.08.05-1.59.14C.56 13.6 0 14.27 0 15v1h4v-1c0-.98.39-1.87 1.01-2.54C4.35 13.17 3.69 13 3 13z"/></svg>
              {t.adminUsers || "Users"} ({registeredUsers.length})
            </button>
          </div>

          {/* ═══ PRODUCTS TAB ═══ */}
          {activeTab === 'products' && (
            <>
              {/* Add Product Form */}
              <AnimatePresence>
                {showForm && (
                  <motion.form
                    initial={{ opacity: 0, height: 0, y: -20 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    onSubmit={handleSubmit}
                    className="mb-8 p-6 rounded-xl border border-gray-200 dark:border-stone-800 bg-gray-50 dark:bg-stone-900 grid grid-cols-1 md:grid-cols-2 gap-4 overflow-hidden"
                  >
                    <div className="col-span-1 md:col-span-2"><h2 className="text-xl font-bold">{t.addNewCatalogItem}</h2></div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">{t.productTitle}</label>
                      <input type="text" required value={title} onChange={e => setTitle(e.target.value)} className="w-full p-2.5 rounded-lg border dark:border-stone-700 dark:bg-stone-800 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">{t.priceDollars}</label>
                      <input type="number" step="0.01" required value={price} onChange={e => setPrice(e.target.value)} className="w-full p-2.5 rounded-lg border dark:border-stone-700 dark:bg-stone-800 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">{t.category}</label>
                      <input type="text" required value={category} onChange={e => setCategory(e.target.value)} className="w-full p-2.5 rounded-lg border dark:border-stone-700 dark:bg-stone-800 text-sm" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">{t.imageUrl}</label>
                      <input type="url" required value={image} onChange={e => setImage(e.target.value)} className="w-full p-2.5 rounded-lg border dark:border-stone-700 dark:bg-stone-800 text-sm" />
                    </div>
                    <div className="col-span-1 md:col-span-2">
                      <label className="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-1">{t.description}</label>
                      <textarea rows="2" value={description} onChange={e => setDescription(e.target.value)} className="w-full p-2.5 rounded-lg border dark:border-stone-700 dark:bg-stone-800 text-sm"></textarea>
                    </div>
                    <div className="col-span-1 md:col-span-2 flex justify-end gap-2">
                      <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2 border rounded-lg text-sm cursor-pointer">{t.cancel}</button>
                      <button type="submit" className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-medium text-sm cursor-pointer">{t.saveEntry}</button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>

              {/* Metrics Cards */}
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800 transition-colors">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.totalProducts}</span>
                  <p className="text-2xl font-bold mt-2">{products.length}</p>
                </div>
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800 transition-colors">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.uniqueCategories}</span>
                  <p className="text-2xl font-bold mt-2">{new Set(products.map(p => getTranslation(p.category))).size}</p>
                </div>
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800 transition-colors col-span-1 xs:col-span-2 md:col-span-1">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.averageCatalogPrice}</span>
                  <p className="text-2xl font-bold mt-2">
                    ${products.length ? (products.reduce((acc, p) => acc + p.price, 0) / products.length).toFixed(2) : '0.00'}
                  </p>
                </div>
              </div>

              {/* Desktop Table */}
              <div className="hidden md:block w-full overflow-x-auto bg-white dark:bg-stone-900 rounded-xl border border-gray-200 dark:border-stone-800 shadow-sm transition-colors">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-neutral-300 dark:bg-stone-950 border-b border-gray-400 dark:border-stone-800 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-stone-400 transition-colors">
                      <th className="p-4 w-16">{t.id}</th>
                      <th className="p-4">{t.productDetails}</th>
                      <th className="p-4">{t.category}</th>
                      <th className="p-4 text-right">{t.price}</th>
                      <th className="p-4 text-center w-28">{t.actions}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-stone-800 text-sm">
                    {products.map((product) => (
                      <tr
                        key={product.id}
                        className="hover:bg-[#947051]/5 dark:hover:bg-stone-800/40 transition-colors cursor-pointer group"
                        onClick={() => setSelectedProduct(product)}
                      >
                        <td className="p-4 font-mono font-medium text-gray-400 dark:text-stone-500">
                          #{String(product.id).slice(-6)}
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-4">
                            <img src={product.image} alt={getDisplayField(product, 'title')} className="w-12 h-12 rounded-lg object-cover bg-gray-100 dark:bg-stone-800 border dark:border-stone-700" />
                            <div>
                              <span className="font-bold block group-hover:text-[#947051] dark:group-hover:text-[#c49a74] transition-colors">
                                {getDisplayField(product, 'title')}
                              </span>
                              {product.description && <span className="text-xs text-gray-400 dark:text-stone-400 block line-clamp-1 max-w-md">{getDisplayField(product, 'description')}</span>}
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 capitalize">
                            {getDisplayField(product, 'category') || t.uncategorized}
                          </span>
                        </td>
                        <td className="p-4 text-right font-bold text-base">${Number(product.price).toFixed(2)}</td>
                        <td className="p-4 text-center" onClick={(e) => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
                              className="text-[#947051] hover:text-[#6C533D] dark:text-[#c49a74] dark:hover:text-white p-2 transition-colors cursor-pointer"
                              title="View Details"
                            >
                              <FaEye className="text-base" />
                            </button>
                            <button
                              onClick={(e) => { e.stopPropagation(); onDeleteProduct(product.id); }}
                              className="text-red-500 hover:text-red-700 p-2 dark:hover:text-red-400 transition-colors cursor-pointer"
                              title={t.deleteProduct}
                            >
                              <FaTrashCan className="text-base" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List */}
              <div className="md:hidden space-y-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-gray-200 dark:border-stone-800 flex flex-col gap-3 shadow-sm transition-colors cursor-pointer active:scale-[0.99]"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <div className="flex gap-4">
                      <img src={product.image} alt={getDisplayField(product, 'title')} className="w-16 h-16 rounded-lg object-cover bg-gray-100 dark:bg-stone-800 border dark:border-stone-700 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="font-mono text-xs text-gray-400 dark:text-stone-500 block">#{String(product.id).slice(-6)}</span>
                        <span className="font-bold block text-sm truncate">{getDisplayField(product, 'title')}</span>
                        <span className="inline-block mt-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 capitalize">
                          {getDisplayField(product, 'category') || t.uncategorized}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between border-t border-gray-100 dark:border-stone-800 pt-3 mt-1">
                      <span className="font-bold text-base">${Number(product.price).toFixed(2)}</span>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); setSelectedProduct(product); }}
                          className="text-[#947051] dark:text-[#c49a74] p-2 transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold border border-[#947051]/20 dark:border-[#c49a74]/20 rounded-lg px-3 py-1.5"
                        >
                          <FaEye className="text-sm" /> View
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); onDeleteProduct(product.id); }}
                          className="text-red-500 hover:text-red-700 p-2 dark:hover:text-red-400 transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold border border-red-100 dark:border-red-950/40 rounded-lg px-3 py-1.5"
                        >
                          <FaTrashCan className="text-sm" /> {t.delete}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* ═══ COMMENTS TAB ═══ */}
          {activeTab === 'comments' && (
            <div>
              {/* Comments metrics */}
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.totalReviewsAdmin || "Total Reviews"}</span>
                  <p className="text-2xl font-bold mt-2">{commentList.length}</p>
                </div>
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.userReviews || "User Reviews"}</span>
                  <p className="text-2xl font-bold mt-2">{commentList.filter(c => c.isUser).length}</p>
                </div>
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800 col-span-1 xs:col-span-2 md:col-span-1">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.averageRatingAdmin || "Average Rating"}</span>
                  <p className="text-2xl font-bold mt-2">
                    {commentList.length > 0
                      ? (commentList.reduce((s, c) => s + c.rating, 0) / commentList.length).toFixed(1)
                      : '—'
                    } ★
                  </p>
                </div>
              </div>

              {commentList.length === 0 ? (
                <div className="text-center py-20 bg-white/40 dark:bg-stone-900/40 rounded-2xl border border-gray-200 dark:border-stone-800 text-stone-400">
                  <FaComments className="text-5xl mx-auto mb-4 opacity-30" />
                  <p className="text-lg font-semibold opacity-60">{t.noReviewsYet || "No reviews yet."}</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {commentList.map((comment) => (
                    <motion.div
                      key={`${comment.productId}-${comment.id}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`rounded-xl border p-5 flex gap-4 shadow-sm transition-all duration-200 ${
                          confirmDeleteId === comment.id
                            ? 'border-red-400/60 bg-red-50/60 dark:bg-red-950/20 dark:border-red-800/60'
                            : 'bg-white dark:bg-stone-900 border-gray-200 dark:border-stone-800 hover:shadow-md'
                        }`}
                    >
                      {/* Product thumbnail */}
                      <img
                        src={comment.productImage}
                        alt={comment.productTitle}
                        className="w-14 h-14 rounded-lg object-cover bg-gray-100 dark:bg-stone-800 border dark:border-stone-700 shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
                        onClick={() => {
                          const prod = products.find(p => String(p.id) === String(comment.productId));
                          if (prod) setSelectedProduct(prod);
                        }}
                        title="View product"
                      />

                      {/* Comment body */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-2">
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-extrabold text-sm">{comment.author}</span>
                            </div>
                            <button
                              className="text-xs text-[#947051] dark:text-[#c49a74] font-semibold mt-0.5 hover:underline cursor-pointer truncate max-w-xs block text-left"
                              onClick={() => {
                                const prod = products.find(p => String(p.id) === String(comment.productId));
                                if (prod) setSelectedProduct(prod);
                              }}
                            >
                              {comment.productTitle}
                            </button>
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-xs text-stone-400 dark:text-stone-500 font-medium">{comment.date}</span>
                            {confirmDeleteId === comment.id ? (
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] font-bold text-red-500">{t.confirmSure || "Sure?"}</span>
                                <button
                                  onClick={() => handleDeleteComment(comment)}
                                  className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold rounded-lg cursor-pointer transition-colors"
                                >
                                  {t.confirmYes || "Yes"}
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteId(null)}
                                  className="px-2.5 py-1 border border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-400 text-[11px] font-bold rounded-lg cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                                >
                                  {t.confirmNo || "No"}
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleDeleteComment(comment)}
                                className="text-red-400 hover:text-red-600 dark:hover:text-red-400 p-1.5 transition-colors cursor-pointer rounded-lg hover:bg-red-50 dark:hover:bg-red-950/20"
                                title="Delete review"
                              >
                                <FaTrashCan className="text-sm" />
                              </button>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-0.5 mb-2">{renderStars(comment.rating)}</div>
                        <p className="text-sm text-stone-600 dark:text-stone-300 leading-relaxed font-light line-clamp-3">
                          {comment.content}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ═══ USERS TAB ═══ */}
          {activeTab === 'users' && (
            <div>
              {/* Users metrics */}
              <div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.totalUsers || "Total Users"}</span>
                  <p className="text-2xl font-bold mt-2">{registeredUsers.length}</p>
                </div>
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.adminCount || "Admins"}</span>
                  <p className="text-2xl font-bold mt-2">{registeredUsers.filter(u => u.role === 'admin').length}</p>
                </div>
                <div className="bg-gray-50 dark:bg-stone-900 p-6 rounded-xl border border-gray-200 dark:border-stone-800 col-span-1 xs:col-span-2 md:col-span-1">
                  <span className="text-sm text-gray-500 dark:text-stone-400 font-medium">{t.regularUsers || "Regular Users"}</span>
                  <p className="text-2xl font-bold mt-2">{registeredUsers.filter(u => u.role !== 'admin').length}</p>
                </div>
              </div>

              {registeredUsers.length === 0 ? (
                <div className="text-center py-20 bg-white/40 dark:bg-stone-900/40 rounded-2xl border border-gray-200 dark:border-stone-800 text-stone-400">
                  <p className="text-lg font-semibold opacity-60">{t.noUsersYet || "No registered users yet."}</p>
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden md:block w-full overflow-x-auto bg-white dark:bg-stone-900 rounded-xl border border-gray-200 dark:border-stone-800 shadow-sm">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-neutral-300 dark:bg-stone-950 border-b border-gray-400 dark:border-stone-800 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-stone-400">
                          <th className="p-4">{t.userCol || "User"}</th>
                          <th className="p-4">{t.emailCol || "Email"}</th>
                          <th className="p-4">{t.roleCol || "Role"}</th>
                          <th className="p-4">{t.memberSinceCol || "Member Since"}</th>
                          <th className="p-4 text-center w-28">{t.actionsCol || "Actions"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 dark:divide-stone-800 text-sm">
                        {registeredUsers.map((u) => {
                          const isSelf = currentUser && currentUser.email === u.email;
                          const isConfirming = confirmDeleteUserId === u.email;
                          return (
                            <tr
                              key={u.email}
                              className={`transition-colors ${
                                isConfirming
                                  ? 'bg-red-50/60 dark:bg-red-950/20'
                                  : 'hover:bg-gray-50/50 dark:hover:bg-stone-800/40'
                              }`}
                            >
                              <td className="p-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 rounded-full bg-[#947051]/10 dark:bg-[#c49a74]/10 text-[#947051] dark:text-[#c49a74] flex items-center justify-center font-extrabold text-sm shrink-0">
                                    {u.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                                  </div>
                                  <div>
                                    <span className="font-bold block">{u.name}</span>
                                    {isSelf && <span className="text-[10px] font-extrabold text-[#947051] dark:text-[#c49a74] uppercase tracking-wider">You</span>}
                                  </div>
                                </div>
                              </td>
                              <td className="p-4 text-stone-500 dark:text-stone-400 font-medium">{u.email}</td>
                              <td className="p-4">
                                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${
                                  u.role === 'admin'
                                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/30 dark:text-amber-400'
                                    : 'bg-stone-100 text-stone-600 dark:bg-stone-800 dark:text-stone-300'
                                }`}>
                                  {u.role === 'admin' ? '👑 Admin' : '👤 User'}
                                </span>
                              </td>
                              <td className="p-4 text-stone-500 dark:text-stone-400 text-sm">{u.memberSince || '—'}</td>
                              <td className="p-4 text-center">
                                {isSelf ? (
                                  <span className="text-xs text-stone-400 dark:text-stone-600 italic">{t.cannotDeleteSelf || "Cannot delete self"}</span>
                                ) : isConfirming ? (
                                  <div className="flex items-center justify-center gap-2">
                                    <span className="text-xs font-bold text-red-500">{t.confirmSure || "Sure?"}</span>
                                    <button
                                      onClick={() => handleDeleteUser(u.email)}
                                      className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
                                    >{t.confirmYes || "Yes"}</button>
                                    <button
                                      onClick={() => setConfirmDeleteUserId(null)}
                                      className="px-3 py-1 border border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-400 text-xs font-bold rounded-lg cursor-pointer hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
                                    >{t.confirmNo || "No"}</button>
                                  </div>
                                ) : (
                                  <button
                                    onClick={() => handleDeleteUser(u.email)}
                                    className="text-red-500 hover:text-red-700 dark:hover:text-red-400 p-2 transition-colors cursor-pointer"
                                    title="Delete user"
                                  >
                                    <FaTrashCan className="text-base" />
                                  </button>
                                )}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card List */}
                  <div className="md:hidden space-y-4">
                    {registeredUsers.map((u) => {
                      const isSelf = currentUser && currentUser.email === u.email;
                      const isConfirming = confirmDeleteUserId === u.email;
                      return (
                        <div
                          key={u.email}
                          className={`p-4 rounded-xl border flex flex-col gap-3 shadow-sm transition-colors ${
                            isConfirming
                              ? 'border-red-400/60 bg-red-50/60 dark:bg-red-950/20 dark:border-red-800/60'
                              : 'bg-white dark:bg-stone-900 border-gray-200 dark:border-stone-800'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-[#947051]/10 dark:bg-[#c49a74]/10 text-[#947051] dark:text-[#c49a74] flex items-center justify-center font-extrabold text-sm shrink-0">
                              {u.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold text-sm">{u.name}</span>
                                {isSelf && <span className="text-[10px] font-extrabold text-[#947051] dark:text-[#c49a74] uppercase">You</span>}
                                <span className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                                  u.role === 'admin' ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400' : 'bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400'
                                }`}>{u.role}</span>
                              </div>
                              <span className="text-xs text-stone-500 dark:text-stone-400 truncate block">{u.email}</span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between border-t border-gray-100 dark:border-stone-800 pt-3">
                            <span className="text-xs text-stone-400 dark:text-stone-500">{u.memberSince || '—'}</span>
                            {isSelf ? (
                              <span className="text-xs text-stone-400 italic">{t.cannotDeleteSelf || "Cannot delete self"}</span>
                            ) : isConfirming ? (
                              <div className="flex items-center gap-2">
                                <span className="text-xs font-bold text-red-500">{t.confirmSure || "Sure?"}</span>
                                <button onClick={() => handleDeleteUser(u.email)} className="px-3 py-1.5 bg-red-600 text-white text-xs font-bold rounded-lg cursor-pointer">{t.confirmYes || "Yes"}</button>
                                <button onClick={() => setConfirmDeleteUserId(null)} className="px-3 py-1.5 border border-stone-300 dark:border-stone-600 text-stone-600 dark:text-stone-400 text-xs font-bold rounded-lg cursor-pointer">{t.confirmNo || "No"}</button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleDeleteUser(u.email)}
                                className="text-red-500 hover:text-red-700 flex items-center gap-1.5 text-xs font-bold border border-red-100 dark:border-red-950/40 rounded-lg px-3 py-1.5 cursor-pointer transition-colors"
                              >
                                <FaTrashCan className="text-sm" /> {t.delete || "Delete"}
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          )}

        </div>
      </div>
    </AnimatedPage>
  );
}

export default AdminDashboard;