import React, { useState, useEffect, useMemo } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import Home from './pages/home';
import { furnitureData as initialFurnitureData } from "./components/furnitureData";
import Login from './pages/login';
import Register from './pages/register';
import Basket from './pages/basket';
import Account from './pages/account';
import Layout from "./layout/layout";
import Liked from "./pages/liked";
import ProductDetail from "./pages/productDetail";
import Orders from './pages/orders';
import Checkout from "./pages/checkout";
import { AnimatePresence } from 'framer-motion';
import { translations } from './components/translates';
import { Toaster } from 'react-hot-toast';
import { useSelector } from "react-redux";
import AdminDashboard from './dashboard/admin';
import ForgotPassword from './pages/forgotPassword';
import VerifyCode from './pages/verifyCode';
import ResetPassword from './pages/resetPassword';
import Contact from './pages/contact';
function App() {
  const ADMIN_EMAILS = ["admin@spacecraft.com"]; // add whichever emails should have access
  const location = useLocation();
  const isDark = useSelector((state) => state.theme.isDarkMode);
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      document.body.style.backgroundColor = "#1a1a1a";
      document.body.style.color = "#ffffff";
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      document.body.style.backgroundColor = "#F5DDC9";
      document.body.style.color = "#000000";
    }
  }, [isDark]);

  // Scroll to top on route change so page transitions are correctly visible at the top of the page
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  const [searchQuery, setSearchQuery] = useState("");
  const [lang, setLang] = useState(() => {
    return localStorage.getItem('spacecraft_lang') || 'en';
  });

  // --- Dynamic Products State synced with localStorage ---
 const [products, setProducts] = useState(() => {
  const saved = localStorage.getItem("spacecraft_products");
  return saved ? JSON.parse(saved) : initialFurnitureData.flat();
});

 // Only used for filtering, not display — display components read [lang] themselves
const toEnglish = (field) => {
  if (!field) return "";
  return typeof field === "object" ? (field.en || "") : field;
};

const translatedProducts = useMemo(() => {
  return products.map(product => ({
    ...product,
    // title, category, description stay as-is: { en, fr, ... } objects
    categoryEn: toEnglish(product.category),
    parentEn: toEnglish(product.parent),
  }));
}, [products]);

  const [allOrders, setAllOrders] = useState(() => {
    const saved = localStorage.getItem("spacecraft_orders");
    return saved ? JSON.parse(saved) : {};
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('spacecraft_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [allBaskets, setAllBaskets] = useState(() => {
    const saved = localStorage.getItem('spacecraft_baskets');
    return saved ? JSON.parse(saved) : {};
  });

  const [allFavorites, setAllFavorites] = useState(() => {
    const saved = localStorage.getItem('spacecraft_favorites');
    return saved ? JSON.parse(saved) : {};
  });

  const currentUserKey = user ? user.email : null;
  const currentBasket = currentUserKey ? (allBaskets[currentUserKey] || {}) : {};
  const currentFavorites = currentUserKey ? (allFavorites[currentUserKey] || {}) : {};
  const currentOrders = currentUserKey ? (allOrders[currentUserKey] || []) : {};

  // Sync products to localStorage
  useEffect(() => {
    localStorage.setItem("spacecraft_products", JSON.stringify(products));
  }, [products]);

  // --- Global Admin Functions ---
  const handleAddProduct = (newProduct) => {
    // Force ID string uniformity to prevent type collision bugs
    const standardizedProduct = {
      ...newProduct,
      id: String(newProduct.id)
    };
    setProducts(prev => [standardizedProduct, ...prev]);
    toast.success("Product added successfully!");
  };

  const handleDeleteProduct = (productId) => {
    setProducts(prev => {
      // Coerce comparison values to strings to successfully match regardless of type origin
      const updatedList = prev.filter(p => String(p.id) !== String(productId));
      return [...updatedList];
    });
    toast.success("Product removed from store.");
  };

  const handleMakeOrder = (items) => {
    if (!currentUserKey) return;
    const orderItems = Array.isArray(items) ? items : [items];

    const basketItems = Object.keys(currentBasket).map(id => {
      const product = translatedProducts.find(p => String(p.id) === String(id));
      return { ...product, quantity: currentBasket[id] };
    });

    if (basketItems.length === 0) return;

    const newOrder = {
      id: Date.now(),
      date: new Date().toLocaleString(),
      status: "Pending",
      image: orderItems[0]?.image || "",
      totalPrice: orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
      totalQuantity: orderItems.reduce((sum, item) => sum + item.quantity, 0),
      items: orderItems
    };

    setAllOrders(prev => ({
      ...prev,
      [currentUserKey]: [...(prev[currentUserKey] || []), newOrder]
    }));

    setAllBaskets(prev => {
      const userBasket = { ...prev[currentUserKey] };
      orderItems.forEach(item => { delete userBasket[item.id]; });
      return { ...prev, [currentUserKey]: userBasket };
    });
  };

  useEffect(() => { localStorage.setItem("spacecraft_orders", JSON.stringify(allOrders)); }, [allOrders]);
  useEffect(() => { localStorage.setItem('spacecraft_lang', lang); }, [lang]);
  const t = translations[lang] || translations['en'];

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('spacecraft_users');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => { localStorage.setItem('spacecraft_users', JSON.stringify(registeredUsers)); }, [registeredUsers]);
  useEffect(() => {
    if (user) { localStorage.setItem('spacecraft_current_user', JSON.stringify(user)); } 
    else { localStorage.removeItem('spacecraft_current_user'); }
  }, [user]);
  useEffect(() => { localStorage.setItem('spacecraft_baskets', JSON.stringify(allBaskets)); }, [allBaskets]);
  useEffect(() => { localStorage.setItem('spacecraft_favorites', JSON.stringify(allFavorites)); }, [allFavorites]);

  const handleUpdateQuantity = (productId, newQuantity) => {
    if (!currentUserKey) { toast.error(t.signInToManageBasket); return; }
    setAllBaskets(prev => {
      const userBasket = { ...prev[currentUserKey] };
      if (newQuantity <= 0) { delete userBasket[productId]; } 
      else { userBasket[productId] = newQuantity; }
      return { ...prev, [currentUserKey]: userBasket };
    });
  };

  const handleRemoveItem = (productId) => {
    if (!currentUserKey) return;
    setAllBaskets(prev => {
      const userBasket = { ...prev[currentUserKey] };
      delete userBasket[productId];
      return { ...prev, [currentUserKey]: userBasket };
    });
  };

  const handleToggleFavorite = (productId) => {
    if (!currentUserKey) { toast.error(t.mustBeLoggedIn); return; }
    setAllFavorites(prev => {
      const userFavorites = { ...prev[currentUserKey] };
      userFavorites[productId] = !userFavorites[productId];
      return { ...prev, [currentUserKey]: userFavorites };
    });
  };
function ProtectedAdminRoute({ user, children }) {
  const [redirect, setRedirect] = useState(null);

 useEffect(() => {
  if (!user) {
    toast.error("Please sign in to access this page.", { id: "admin-guard" });
    setRedirect("/login");
  } else if (user.role !== "admin") {
    toast.error("You don't have access to this page.", { id: "admin-guard" });
    setRedirect("/");
  } else {
    setRedirect(null);
  }
}, [user]);

  if (!user || user.role !== "admin") {
    return redirect ? <Navigate to={redirect} replace /> : null;
  }

  return children;
}
  return (
    <>
      <Toaster   position="top-center"
  reverseOrder={false}
  toastOptions={{
    duration: 3000,
    style: {
      background: '#2d2520',
      color: '#fff',
      border: '1px solid #3e332c',
      borderRadius: '10px',
      padding: '12px 16px',
      fontSize: '14px',
      fontWeight: 600,
    },
    success: {
     style:{
      backgroundColor:(isDark ? "#003300" : "#009900"),
      color: "white"
     }
    },
    error: {
      style:{
      backgroundColor:(isDark ? "#660000" : "#CC0000"),
      color: "white"
     }
    },
  }} />
      <AnimatePresence mode="wait">
        {/* Change your opening Routes tag to look exactly like this: */}
<Routes location={location} key={location.pathname + products.length}>
  <Route element={<Layout user={user} setUser={setUser} basket={currentBasket} lang={lang} setLang={setLang} t={t} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />}>
    <Route 
      path="/" 
      element={
        <Home 
          user={user} 
          basket={currentBasket} 
          onUpdateQuantity={handleUpdateQuantity} 
          favorites={currentFavorites} 
          onToggleFavorite={handleToggleFavorite} 
          t={t} 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery}
          products={translatedProducts}
          lang={lang}
        />}
    />
    <Route path="/checkout" element={<Checkout onMakeOrder={handleMakeOrder} t={t} lang={lang} />} />
    <Route path="/account" element={<Account user={user} setUser={setUser} orders={currentOrders} t={t} lang={lang} />} />
    <Route path="/basket" element={<Basket user={user} basket={currentBasket} onUpdateQuantity={handleUpdateQuantity} onRemoveItem={handleRemoveItem} t={t} onMakeOrder={handleMakeOrder} products={translatedProducts} lang={lang} />} />
    <Route path="/orders" element={<Orders user={user} orders={currentOrders} t={t} lang={lang} />} />
    <Route path="/contact" element={<Contact t={t} />} />
    <Route path="/liked" element={<Liked user={user} favorites={currentFavorites} basket={currentBasket} onUpdateQuantity={handleUpdateQuantity} t={t} products={translatedProducts} lang={lang} />} />
    <Route path="/product/:id" element={<ProductDetail user={user} basket={currentBasket} onUpdateQuantity={handleUpdateQuantity} favorites={currentFavorites} onToggleFavorite={handleToggleFavorite} t={t} products={translatedProducts} lang={lang} />} />
 <Route path="/forgotPassword" element={
  <ForgotPassword registeredUsers={registeredUsers} /> 
} />

<Route path="/verifyCode" element={<VerifyCode />} />

<Route path="/resetPassword" element={
  <ResetPassword 
    registeredUsers={registeredUsers} 
    setRegisteredUsers={setRegisteredUsers} 
  />
} />
    <Route
  path="/admin"
  element={
    <ProtectedAdminRoute user={user}>
      <AdminDashboard
              lang={lang} t={t}
              products={products}
              onAddProduct={handleAddProduct}
              onDeleteProduct={handleDeleteProduct}
              registeredUsers={registeredUsers}
              setRegisteredUsers={setRegisteredUsers}
              currentUser={user}
              setCurrentUser={setUser}
            />
    </ProtectedAdminRoute>
  }
/>
  <Route path="/login" element={<Login setUser={setUser} registeredUsers={registeredUsers} t={t}  />} />
  <Route path="/register" element={<Register setUser={setUser} registeredUsers={registeredUsers} setRegisteredUsers={setRegisteredUsers} t={t} />} />
  </Route>


</Routes>
      </AnimatePresence>
    </>
  );
}

export default App;