import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import { ShoppingCart, Heart, User, Search, Menu, X, Star, Trash2, Plus, Minus, Sun, Moon } from 'lucide-react';
import HeroSlider from './components/HeroSlider';
import Login from './components/Login';
import Signup from './components/Signup';
import Account from './components/Account';

// Context for Cart and Wishlist
const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

// Product Data
const PRODUCTS = [
  {
    id: 1,
    name: "Oversized Graphic Tee",
    price: 1299 + 50000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop",
    category: "clothing",
    rating: 4.5,
    sizes: ["S", "M", "L", "XL"],
    colors: ["Black", "White", "Grey"]
  },
  {
    id: 2,
    name: "Chunky Sneakers",
    price: 3499 + 50000,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    category: "footwear",
    rating: 4.8,
    sizes: ["7", "8", "9", "10", "11"],
    colors: ["White", "Black"]
  },
  {
    id: 3,
    name: "Baggy Cargo Pants",
    price: 2199 + 50000,
    image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=500&h=500&fit=crop",
    category: "clothing",
    rating: 4.3,
    sizes: ["28", "30", "32", "34"],
    colors: ["Olive", "Black", "Beige"]
  },
  {
    id: 4,
    name: "Minimalist Backpack",
    price: 1899 + 50000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop",
    category: "accessories",
    rating: 4.6,
    sizes: ["OneSize"],
    colors: ["Black", "Navy", "Grey"]
  },
  {
    id: 5,
    name: "Y2K Butterfly Top",
    price: 899 + 50000,
    image: "https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500&h=500&fit=crop",
    category: "clothing",
    rating: 4.7,
    sizes: ["XS", "S", "M", "L"],
    colors: ["Pink", "Blue", "White"]
  },
  {
    id: 6,
    name: "Vintage Sunglasses",
    price: 799 + 50000,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop",
    category: "accessories",
    rating: 4.4,
    sizes: ["OneSize"],
    colors: ["Black", "Tortoise", "Clear"]
  },
  {
    id: 7,
    name: "Platform Boots",
    price: 4299 + 50000,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&h=500&fit=crop",
    category: "footwear",
    rating: 4.9,
    sizes: ["6", "7", "8", "9", "10"],
    colors: ["Black", "White"]
  },
  {
    id: 8,
    name: "Cropped Hoodie",
    price: 1599 + 50000,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop",
    category: "clothing",
    rating: 4.5,
    sizes: ["S", "M", "L"],
    colors: ["Grey", "Black", "Pink"]
  }
];

function App() {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') || 'light';
    } catch (e) {
      return 'light';
    }
  });
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('currentUser');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  }, [theme]);

  const addToCart = (product, size, color) => {
    const existingItem = cart.find(item => 
      item.id === product.id && item.size === size && item.color === color
    );
    
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id && item.size === size && item.color === color
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...product, size, color, quantity: 1 }]);
    }
  };

  const removeFromCart = (productId, size, color) => {
    setCart(cart.filter(item => 
      !(item.id === productId && item.size === size && item.color === color)
    ));
  };

  const updateQuantity = (productId, size, color, change) => {
    setCart(cart.map(item => {
      if (item.id === productId && item.size === size && item.color === color) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const toggleWishlist = (product) => {
    if (wishlist.find(item => item.id === product.id)) {
      setWishlist(wishlist.filter(item => item.id !== product.id));
    } else {
      setWishlist([...wishlist, product]);
    }
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  return (
    <ShopContext.Provider value={{ 
      cart, 
      wishlist, 
      addToCart, 
      removeFromCart, 
      updateQuantity,
      toggleWishlist,
      isInWishlist,
      searchQuery,
      setSearchQuery
    }}>
      <Router>
        <div className={theme === 'dark' ? 'dark' : ''}>
          <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 dark:bg-gradient-to-br dark:from-slate-900 dark:via-gray-900 dark:to-zinc-900 dark:text-gray-100">
            <Header theme={theme} toggleTheme={() => setTheme(t => t === 'dark' ? 'light' : 'dark')} user={user} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />              <Route path="/login" element={<Login onLogin={setUser} />} />
              <Route path="/signup" element={<Signup onSignup={setUser} />} />
              <Route path="/account" element={<Account user={user} onLogout={() => setUser(null)} />} />          </Routes>
          <Footer />
        </div>
      </div>
      </Router>
    </ShopContext.Provider>
  );
}

function Header({ theme, toggleTheme, user }) {
  const { cart, wishlist, searchQuery, setSearchQuery } = useShop();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate('/shop');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-purple-100 dark:border-slate-700">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/" className="text-3xl font-black bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 bg-clip-text text-transparent">
            eShop
          </Link>

          {/* Desktop Search */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for vibes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-2 pl-10 rounded-full border-2 border-purple-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-100 focus:border-purple-500 focus:outline-none"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>
          </form>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/shop" className="hover:text-purple-600 transition font-medium">
              Shop
            </Link>
            <Link to="/wishlist" className="relative hover:text-purple-600 transition">
              <Heart className="w-6 h-6" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" className="relative hover:text-purple-600 transition">
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>
            {user ? (
              <Link to="/account" className="hover:text-purple-600 transition">
                <User className="w-6 h-6" />
              </Link>
            ) : (
              <button onClick={() => navigate('/login')} className="hover:text-purple-600 transition">
                <User className="w-6 h-6" />
              </button>
            )}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-700 transition"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for vibes..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-4 py-2 pl-10 rounded-full border-2 border-purple-200 focus:border-purple-500 focus:outline-none"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
            </form>
            <nav className="flex flex-col gap-4">
              <Link to="/shop" className="hover:text-purple-600 transition font-medium">
                Shop
              </Link>
              <Link to="/wishlist" className="flex items-center gap-2 hover:text-purple-600 transition">
                <Heart className="w-5 h-5" />
                Wishlist ({wishlist.length})
              </Link>
              <Link to="/cart" className="flex items-center gap-2 hover:text-purple-600 transition">
                <ShoppingCart className="w-5 h-5" />
                Cart ({cart.length})
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

function Home() {
  const navigate = useNavigate();

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1400&h=800&fit=crop',
      title: 'Your Vibe, Your Style',
      subtitle: 'Curated fits for the main character energy ✨',
      ctaText: 'Shop Now',
      ctaLink: '/shop'
    },
    {
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1400&h=800&fit=crop',
      title: 'Step Into Statement Sneakers',
      subtitle: 'Chunky silhouettes, big energy',
      ctaText: 'Browse Footwear',
      ctaLink: '/shop'
    },
    {
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1400&h=800&fit=crop',
      title: 'Minimalist Bags & Accessories',
      subtitle: 'Functional pieces with a clean aesthetic',
      ctaText: 'Explore Accessories',
      ctaLink: '/shop'
    }
  ];

  return (
    <div>
      <HeroSlider slides={slides} />

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-black text-center mb-12">Shop by Vibe</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: 'Clothing', image: '/clothing.jpg', color: 'from-purple-400 to-pink-400' },
            { name: 'Footwear', image: '/footwear.jpg', color: 'from-pink-400 to-blue-400' },
            { name: 'Accessories', image: '/accessories.jpg', color: 'from-blue-400 to-purple-400' }
          ].map((category) => (
            <div 
              key={category.name}
              onClick={() => navigate('/shop')}
              className={`relative h-64 rounded-3xl bg-gradient-to-br ${category.color} p-8 cursor-pointer hover:scale-105 transition-transform shadow-xl overflow-hidden`}>
              <img src={category.image} alt={category.name} className="w-28 h-28 object-cover mb-4 rounded-lg mx-auto shadow-md" />
              <h3 className="text-3xl font-black text-white mt-2">{category.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-black text-center mb-12">Trending RN 🔥</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {PRODUCTS.slice(0, 4).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Shop() {
  const { searchQuery } = useShop();
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = PRODUCTS.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-5xl font-black mb-8 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
        All Products
      </h1>

      {/* Category Filter */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
          {['all', 'clothing', 'footwear', 'accessories'].map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition ${
              selectedCategory === category
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-white border-2 border-purple-200 hover:border-purple-400 dark:bg-slate-800 dark:border-slate-700 dark:hover:border-slate-600'
            }`}
          >
            {category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-16">
          <p className="text-2xl text-gray-500">No products found 😢</p>
        </div>
      )}
    </div>
  );
}

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useShop();

  return (
    <div className="group cursor-pointer bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all hover:scale-105">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          onClick={() => navigate(`/product/${product.id}`)}
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product);
          }}
          className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-slate-800/90 backdrop-blur rounded-full hover:bg-white dark:hover:bg-slate-700 transition"
        >
          <Heart
            className={`w-5 h-5 ${isInWishlist(product.id) ? 'fill-pink-500 text-pink-500' : 'text-gray-600 dark:text-gray-300'}`}
          />
        </button>
      </div>
      <div className="p-4" onClick={() => navigate(`/product/${product.id}`)}>
        <h3 className="font-bold text-lg mb-1 truncate">{product.name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm text-gray-600 dark:text-gray-300">{product.rating}</span>
        </div>
        <p className="text-xl font-black text-purple-600">₹{product.price}</p>
      </div>
    </div>
  );
}

function ProductDetail() {
  const { id } = useParams();
  const { addToCart, toggleWishlist, isInWishlist } = useShop();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === parseInt(id));

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  if (!product) {
    return <div className="text-center py-16">Product not found</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }
    addToCart(product, selectedSize, selectedColor);
    alert('Added to cart! 🛒');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 text-purple-600 hover:text-purple-800 font-medium"
      >
        ← Back
      </button>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Product Image */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-xl">
          <img
            src={product.image}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-black mb-4">{product.name}</h1>
          <div className="flex items-center gap-2 mb-6">
            <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
            <span className="text-lg font-medium">{product.rating} / 5</span>
          </div>
          <p className="text-3xl font-black text-purple-600 mb-8">₹{product.price}</p>

          {/* Size Selection */}
          <div className="mb-6">
            <h3 className="font-bold mb-3">Select Size</h3>
            <div className="flex gap-3 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-6 py-2 rounded-full font-medium transition ${
                    selectedSize === size
                      ? 'bg-purple-600 text-white'
                          : 'bg-white border-2 border-purple-200 hover:border-purple-400 dark:bg-slate-800 dark:border-slate-700 dark:hover:border-slate-600'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div className="mb-8">
            <h3 className="font-bold mb-3">Select Color</h3>
            <div className="flex gap-3 flex-wrap">
              {product.colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`px-6 py-2 rounded-full font-medium transition ${
                    selectedColor === color
                      ? 'bg-purple-600 text-white'
                          : 'bg-white border-2 border-purple-200 hover:border-purple-400 dark:bg-slate-800 dark:border-slate-700 dark:hover:border-slate-600'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 py-4 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-700 hover:scale-105 transition-transform shadow-md"
            >
              Add to Cart
            </button>
            <button
              onClick={() => toggleWishlist(product)}
              className={`p-4 rounded-full border-2 transition ${
                isInWishlist(product.id)
                  ? 'bg-pink-500 border-pink-500'
                  : 'bg-white border-purple-300 hover:border-purple-500'
              }`}
            >
              <Heart
                className={`w-6 h-6 ${isInWishlist(product.id) ? 'fill-white text-white' : 'text-purple-600'}`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Cart() {
  const { cart, removeFromCart, updateQuantity } = useShop();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <ShoppingCart className="w-24 h-24 mx-auto mb-4 text-gray-300" />
        <h2 className="text-3xl font-black mb-4">Your cart is empty</h2>
        <Link
          to="/shop"
          className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 hover:scale-105 transition-transform shadow-md"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-5xl font-black mb-8 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
        Shopping Cart
      </h1>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {cart.map((item, index) => (
            <div key={`${item.id}-${item.size}-${item.color}-${index}`} className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg flex gap-6">
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-xl"
              />
              <div className="flex-1">
                <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                  Size: {item.size} | Color: {item.color}
                </p>
                <p className="text-xl font-black text-purple-600">₹{item.price}</p>
              </div>
              <div className="flex flex-col justify-between items-end">
                <button
                  onClick={() => removeFromCart(item.id, item.size, item.color)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <div className="flex items-center gap-3 bg-gray-100 rounded-full px-3 py-1">
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.color, -1)}
                    className="hover:text-purple-600"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.size, item.color, 1)}
                    className="hover:text-purple-600"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-lg h-fit sticky top-24">
          <h2 className="text-2xl font-black mb-6">Order Summary</h2>
          <div className="space-y-3 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Subtotal</span>
              <span className="font-bold">₹{total}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-300">Shipping</span>
              <span className="font-bold text-green-600">FREE</span>
            </div>
            <div className="border-t pt-3 flex justify-between text-xl">
              <span className="font-black">Total</span>
              <span className="font-black text-purple-600">₹{total}</span>
            </div>
          </div>
          <button className="w-full py-4 bg-indigo-600 text-white rounded-lg font-semibold text-lg hover:bg-indigo-700 hover:scale-105 transition-transform shadow-md">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
}

function Wishlist() {
  const { wishlist, toggleWishlist } = useShop();
  const navigate = useNavigate();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <Heart className="w-24 h-24 mx-auto mb-4 text-gray-300" />
        <h2 className="text-3xl font-black mb-4">Your wishlist is empty</h2>
        <Link
          to="/shop"
          className="inline-block px-8 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 hover:scale-105 transition-transform shadow-md"
        >
          Discover Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-5xl font-black mb-8 bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
        My Wishlist
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gradient-to-r from-purple-900 to-pink-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-2xl font-black mb-4">eShop</h3>
            <p className="text-purple-200">Your vibe, your style ✨</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-purple-200">
              <li><Link to="/shop" className="hover:text-white transition">All Products</Link></li>
              <li><a href="#" className="hover:text-white transition">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition">Sale</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">About</h4>
            <ul className="space-y-2 text-purple-200">
              <li><a href="#" className="hover:text-white transition">Our Story</a></li>
              <li><a href="#" className="hover:text-white transition">Contact</a></li>
              <li><a href="#" className="hover:text-white transition">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <ul className="space-y-2 text-purple-200">
              <li><a href="#" className="hover:text-white transition">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition">TikTok</a></li>
              <li><a href="#" className="hover:text-white transition">Twitter</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-purple-700 mt-8 pt-8 text-center text-purple-200">
          <p>&copy; 2026 eShop. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default App;