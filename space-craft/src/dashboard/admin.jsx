import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaArrowLeftLong, FaTrashCan, FaPlus } from "react-icons/fa6";
import AnimatedPage from '../pages/animatedpage';
import { toggleTheme } from '../store/themeSlice'; 
import { AnimatePresence, motion } from 'framer-motion';

function AdminDashboard({ products, onAddProduct, onDeleteProduct, lang, t }) {
  const dispatch = useDispatch();
  const isDark = useSelector((state) => state.theme.isDarkMode);

  if (!t) return null;

  const getTranslation = (field) => {
    if (!field) return "";
    if (typeof field === "object") {
      return field[lang] || field["en"] || "";
    }
    return field;
  };

  // Form states for creating a product
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !price || !category || !image) return;

    const newProduct = {
      id: Date.now(), // Generate unique ID
      title,
      price: parseFloat(price),
      category,
      image,
      description
    };

    onAddProduct(newProduct);
    
    // Reset Form
    setTitle('');
    setPrice('');
    setCategory('');
    setImage('');
    setDescription('');
    setShowForm(false);
  };

  return (
    <AnimatedPage>
      <div className={`min-h-screen w-full transition-colors duration-300 ${isDark ? 'dark bg-[#1a1a1a]' : 'bg-[#F5DDC9]'}`}>
        <div className="max-w-7xl xxl:max-w-[1600px] mx-auto p-8 text-black dark:text-white">
          
          {/* Navigation & Controls Top Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
            <div>
              <h1 className="text-3xl font-bold">{t.adminPanel}</h1>
              <p className="text-gray-500 dark:text-gray-400 mt-1">{t.adminPanelDesc}</p>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setShowForm(!showForm)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#947051] text-white hover:bg-[#6C533D] transition-colors font-medium cursor-pointer"
              >
                <FaPlus /> {t.addProduct}
              </button>

           
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 dark:border-stone-700 rounded-lg text-gray-500 hover:text-black dark:text-stone-400 dark:hover:text-white transition-colors font-medium bg-gray-50 dark:bg-stone-800"
              >
                <FaArrowLeftLong /> {t.liveStore}
              </Link>
            </div>
          </div>

          {/* Add Product Inline Slide Form */}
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

          {/* Inventory Summary Metrics Cards */}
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

          {/* Inventory Presentation: Card List on Mobile, Table on Desktop */}

          {/* Desktop Table View */}
          <div className="hidden md:block w-full overflow-x-auto bg-white dark:bg-stone-900 rounded-xl border border-gray-200 dark:border-stone-800 shadow-sm transition-colors">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-300 dark:bg-stone-950 border-b border-gray-400 dark:border-stone-800 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-stone-400 transition-colors">
                  <th className="p-4 w-16">{t.id}</th>
                  <th className="p-4">{t.productDetails}</th>
                  <th className="p-4">{t.category}</th>
                  <th className="p-4 text-right">{t.price}</th>
                  <th className="p-4 text-center w-20">{t.actions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-stone-800 text-sm">
                {products.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50/50 dark:hover:bg-stone-800/40 transition-colors">
                    <td className="p-4 font-mono font-medium text-gray-400 dark:text-stone-500">
                      #{String(product.id).slice(-6)}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-4">
                        <img src={product.image} alt={getTranslation(product.title)} className="w-12 h-12 rounded-lg object-cover bg-gray-100 dark:bg-stone-800 border dark:border-stone-700" />
                        <div>
                          <span className="font-bold block">{getTranslation(product.title)}</span>
                          {product.description && <span className="text-xs text-gray-400 dark:text-stone-400 block line-clamp-1 max-w-md">{getTranslation(product.description)}</span>}
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 capitalize">
                        {getTranslation(product.category) || t.uncategorized}
                      </span>
                    </td>
                    <td className="p-4 text-right font-bold text-base">${Number(product.price).toFixed(2)}</td>
                    <td className="p-4 text-center">
                      <button 
                        onClick={() => onDeleteProduct(product.id)}
                        className="text-red-500 hover:text-red-700 p-2 dark:hover:text-red-400 transition-colors cursor-pointer"
                        title={t.deleteProduct}
                      >
                        <FaTrashCan className="text-lg" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card List View */}
          <div className="md:hidden space-y-4">
            {products.map((product) => (
              <div 
                key={product.id} 
                className="bg-white dark:bg-stone-900 p-4 rounded-xl border border-gray-200 dark:border-stone-800 flex flex-col gap-3 shadow-sm transition-colors"
              >
                <div className="flex gap-4">
                  <img 
                    src={product.image} 
                    alt={getTranslation(product.title)} 
                    className="w-16 h-16 rounded-lg object-cover bg-gray-100 dark:bg-stone-800 border dark:border-stone-700 shrink-0" 
                  />
                  <div className="flex-1 min-w-0">
                    <span className="font-mono text-xs text-gray-400 dark:text-stone-500 block">
                      #{String(product.id).slice(-6)}
                    </span>
                    <span className="font-bold block text-sm truncate">
                      {getTranslation(product.title)}
                    </span>
                    <span className="inline-block mt-1 px-2.5 py-0.5 text-xs font-semibold rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 capitalize">
                      {getTranslation(product.category) || t.uncategorized}
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-between border-t border-gray-100 dark:border-stone-800 pt-3 mt-1">
                  <span className="font-bold text-base">${Number(product.price).toFixed(2)}</span>
                  <button 
                    onClick={() => onDeleteProduct(product.id)}
                    className="text-red-500 hover:text-red-700 p-2 dark:hover:text-red-400 transition-colors cursor-pointer flex items-center gap-1 text-xs font-bold border border-red-100 dark:border-red-950/40 rounded-lg px-3 py-1.5"
                    title={t.deleteProduct}
                  >
                    <FaTrashCan className="text-sm" /> {t.delete}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </AnimatedPage>
  );
}

export default AdminDashboard;