import React, { useState } from 'react';
import { ShoppingBag, Shield, Clock, CheckCircle2, Star, Info, X, Package, TrendingUp, Users, DollarSign } from 'lucide-react';

// Mock Data
const mockProducts = [
  {
    id: '1',
    name: 'حساب فورتنايت - سكنات نادرة',
    description: 'حساب فورتنايت مع أكثر من 50 سكن نادر',
    price: '150.00',
    imageUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop',
    status: 'available'
  },
  {
    id: '2',
    name: 'شريحة نت STC - 100GB',
    description: 'شريحة إنترنت 100 جيجا صالحة لمدة شهر',
    price: '80.00',
    imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=300&fit=crop',
    status: 'available'
  },
  {
    id: '3',
    name: 'حساب Valorant - رانك دايموند',
    description: 'حساب فالورانت رانك دايموند مع سكنات',
    price: '200.00',
    imageUrl: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop',
    status: 'available'
  },
  {
    id: '4',
    name: 'شريحة نت موبايلي - 50GB',
    description: 'شريحة إنترنت 50 جيجا صالحة لمدة شهر',
    price: '50.00',
    imageUrl: 'https://images.unsplash.com/photo-1551817958-11e0f7bbea8c?w=400&h=300&fit=crop',
    status: 'available'
  },
  {
    id: '5',
    name: 'حساب PUBG - UC كثير',
    description: 'حساب ببجي مع UC ومستوى عالي',
    price: '120.00',
    imageUrl: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop',
    status: 'available'
  },
  {
    id: '6',
    name: 'حساب League of Legends',
    description: 'حساب ليج اوف ليجيندز - رانك بلاتينيوم',
    price: '180.00',
    imageUrl: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop',
    status: 'available'
  }
];

const mockReviews = [
  { id: '1', customerName: 'أحمد محمد', rating: 5, comment: 'خدمة ممتازة وسريعة! حصلت على الحساب خلال ساعات قليلة' },
  { id: '2', customerName: 'فاطمة علي', rating: 5, comment: 'المنتجات أصلية والأسعار مناسبة جداً' },
  { id: '3', customerName: 'خالد سعيد', rating: 5, comment: 'تعامل راقي ومحترم، أنصح بالشراء من هنا' },
  { id: '4', customerName: 'نورة عبدالله', rating: 5, comment: 'شريحة النت وصلت بسرعة والباقة كما وُعدت' },
  { id: '5', customerName: 'سعد الغامدي', rating: 5, comment: 'حساب الفورتنايت رائع وكل السكنات موجودة' },
  { id: '6', customerName: 'ريم القحطاني', rating: 5, comment: 'متجر موثوق وأسعار منافسة جداً' }
];

const mockOrders = [
  {
    id: '1',
    productName: 'حساب فورتنايت - سكنات نادرة',
    status: 'approved',
    createdAt: '2024-01-15',
    accountUsername: 'fortnite_user123',
    accountPassword: 'pass****123'
  },
  {
    id: '2',
    productName: 'شريحة نت STC - 100GB',
    status: 'pending',
    createdAt: '2024-01-20'
  }
];

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = () => {
    setIsAuthenticated(true);
    setCurrentPage('home');
    showToast('تم تسجيل الدخول بنجاح!');
  };

  const handleAdminLogin = (password) => {
    if (password === 'admin123') {
      setIsAdminMode(true);
      setShowAdminLogin(false);
      showToast('مرحباً بك في لوحة الإدارة');
    } else {
      showToast('كلمة المرور خاطئة');
    }
  };

  const handlePurchase = (product) => {
    setSelectedProduct(product);
    setShowPurchaseModal(true);
  };

  const submitPurchase = (data) => {
    showToast('تم إرسال طلبك بنجاح! سيتم مراجعته قريباً');
    setShowPurchaseModal(false);
  };

  // Header Component
  const Header = () => (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold">متجر المنتجات الرقمية</span>
          </div>
          
          <nav className="flex items-center gap-4">
            {isAuthenticated && !isAdminMode && (
              <>
                <button
                  onClick={() => setCurrentPage('home')}
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  الرئيسية
                </button>
                <button
                  onClick={() => setCurrentPage('orders')}
                  className="px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-colors"
                >
                  طلباتي
                </button>
              </>
            )}
            
            <button
              onClick={() => {
                if (isAdminMode) {
                  setIsAdminMode(false);
                  showToast('تم تسجيل الخروج من لوحة الإدارة');
                } else {
                  setShowAdminLogin(true);
                }
              }}
              className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 font-medium transition-colors"
            >
              {isAdminMode ? 'خروج من الإدارة' : 'الإدارة'}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );

  // Footer Component
  const Footer = () => (
    <footer className="bg-gray-900 text-white py-8 mt-auto">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-2">تواصل معنا عبر TikTok: <a href="https://www.tiktok.com/@for.sell633" className="text-blue-400 hover:underline">@for.sell633</a></p>
        <p className="text-gray-400 text-sm">© 2024 متجر المنتجات الرقمية. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );

  // Landing Page
  const LandingPage = () => (
    <div className="min-h-screen flex flex-col">
      <section className="relative min-h-[70vh] flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="container max-w-6xl mx-auto px-4 py-20">
          <div className="text-center space-y-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <ShoppingBag className="h-20 w-20 text-blue-600" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              متجر المنتجات الرقمية
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              احصل على أفضل حسابات الألعاب وشرائح الإنترنت بأسعار منافسة وخدمة احترافية
            </p>
            
            <button
              onClick={handleLogin}
              className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-lg font-bold transition-colors shadow-lg hover:shadow-xl"
            >
              <CheckCircle2 className="h-6 w-6" />
              تسجيل الدخول للشراء
            </button>

            <div className="flex flex-wrap items-center justify-center gap-6 pt-8">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="font-semibold">أكثر من 1000+ عميل راضٍ</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="font-semibold">دفع آمن 100%</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-orange-500" />
                <span className="font-semibold">تسليم سريع</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">لماذا تختارنا؟</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Shield, title: 'ضمان الجودة', desc: 'جميع المنتجات مضمونة وأصلية بنسبة 100%' },
              { icon: Clock, title: 'تسليم سريع', desc: 'نقوم بمعالجة الطلبات ومراجعتها خلال 24 ساعة' },
              { icon: CheckCircle2, title: 'دعم متواصل', desc: 'فريق دعم متاح على مدار الساعة عبر TikTok' }
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-shadow">
                <div className="mx-auto w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                  <item.icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  // Home Page (Products)
  const HomePage = () => (
    <div className="min-h-screen flex flex-col">
      <section className="bg-gradient-to-br from-blue-50 via-white to-purple-50 py-12">
        <div className="container max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            تصفح منتجاتنا المميزة
          </h1>
          <p className="text-xl text-gray-600">
            اختر من بين مجموعة واسعة من المنتجات الرقمية عالية الجودة
          </p>
        </div>
      </section>

      <section className="py-12 flex-1">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProducts.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1">
                <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{product.name}</h3>
                  <p className="text-gray-600 mb-4 text-sm">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-blue-600">{product.price} ر.س</span>
                    <button
                      onClick={() => handlePurchase(product)}
                      className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
                    >
                      اشتري الآن
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="h-8 w-8 fill-yellow-400 text-yellow-400" />
              <h2 className="text-4xl font-bold">آراء عملائنا</h2>
              <Star className="h-8 w-8 fill-yellow-400 text-yellow-400" />
            </div>
            <p className="text-lg text-gray-600">شاهد تجارب عملائنا الراضين</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockReviews.map(review => (
              <div key={review.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-2 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{review.comment}</p>
                <p className="font-bold text-gray-900">- {review.customerName}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );

  // My Orders Page
  const MyOrdersPage = () => (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">طلباتي</h1>
        
        <div className="space-y-4">
          {mockOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">{order.productName}</h3>
                  <p className="text-gray-600 text-sm">تاريخ الطلب: {order.createdAt}</p>
                </div>
                <span className={`px-4 py-2 rounded-lg font-medium ${
                  order.status === 'approved' ? 'bg-green-100 text-green-800' :
                  order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {order.status === 'approved' ? 'مقبول' : 
                   order.status === 'pending' ? 'قيد المراجعة' : 'مرفوض'}
                </span>
              </div>
              
              {order.status === 'approved' && (
                <div className="bg-blue-50 rounded-lg p-4 border-r-4 border-blue-600">
                  <p className="font-bold mb-2">بيانات الحساب:</p>
                  <p className="text-sm"><strong>اسم المستخدم:</strong> {order.accountUsername}</p>
                  <p className="text-sm"><strong>كلمة المرور:</strong> {order.accountPassword}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  // Admin Dashboard
  const AdminDashboard = () => (
    <div className="min-h-screen py-12 bg-gray-50">
      <div className="container max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">لوحة الإدارة</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Package, label: 'إجمالي الطلبات', value: '156', color: 'blue' },
            { icon: TrendingUp, label: 'الطلبات المعلقة', value: '23', color: 'yellow' },
            { icon: Users, label: 'العملاء', value: '1,024', color: 'green' },
            { icon: DollarSign, label: 'المبيعات', value: '45,230 ر.س', color: 'purple' }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className={`w-12 h-12 rounded-lg ${
                stat.color === 'blue' ? 'bg-blue-100' :
                stat.color === 'yellow' ? 'bg-yellow-100' :
                stat.color === 'green' ? 'bg-green-100' :
                'bg-purple-100'
              } flex items-center justify-center mb-4`}>
                <stat.icon className={`h-6 w-6 ${
                  stat.color === 'blue' ? 'text-blue-600' :
                  stat.color === 'yellow' ? 'text-yellow-600' :
                  stat.color === 'green' ? 'text-green-600' :
                  'text-purple-600'
                }`} />
              </div>
              <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">الطلبات الأخيرة</h2>
          <div className="space-y-4">
            {mockOrders.map(order => (
              <div key={order.id} className="border border-gray-200 rounded-lg p-4 flex items-center justify-between hover:bg-gray-50 transition-colors">
                <div>
                  <h3 className="font-bold">{order.productName}</h3>
                  <p className="text-sm text-gray-600">{order.createdAt}</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                    قبول
                  </button>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    رفض
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Purchase Modal
  const PurchaseModal = () => {
    const [email, setEmail] = useState('');
    const [code, setCode] = useState('');

    return showPurchaseModal ? (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl max-w-md w-full p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">إتمام الشراء</h2>
            <button onClick={() => setShowPurchaseModal(false)} className="hover:bg-gray-100 rounded-lg p-2 transition-colors">
              <X className="h-6 w-6" />
            </button>
          </div>

          {selectedProduct && (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-bold mb-1">{selectedProduct.name}</h3>
              <p className="text-2xl font-bold text-blue-600">{selectedProduct.price} ر.س</p>
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">البريد الإلكتروني</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="example@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">كود لايك كارد</label>
              <input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="أدخل كود لايك كارد"
              />
            </div>

            <button
              onClick={() => submitPurchase({ email, code })}
              className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-bold transition-colors"
            >
              إرسال الطلب
            </button>
          </div>
        </div>
      </div>
    ) : null;
  };

  // Admin Login Modal
  const AdminLoginModal = () => {
    const [password, setPassword] = useState('');

    return showAdminLogin ? (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-xl max-w-sm w-full p-6 shadow-2xl">
          <h2 className="text-2xl font-bold mb-4">تسجيل دخول الإدارة</h2>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
            placeholder="كلمة المرور"
          />
          <div className="flex gap-2">
            <button
              onClick={() => handleAdminLogin(password)}
              className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              دخول
            </button>
            <button
              onClick={() => setShowAdminLogin(false)}
              className="flex-1 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
            >
              إلغاء
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-4 text-center">كلمة المرور للتجربة: admin123</p>
        </div>
      </div>
    ) : null;
  };

  // Toast Notification
  const Toast = () => toast ? (
    <div className="fixed bottom-4 right-4 bg-gray-900 text-white px-6 py-3 rounded-lg shadow-lg z-50">
      {toast}
    </div>
  ) : null;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50" style={{ fontFamily: 'Cairo, Tajawal, sans-serif', direction: 'rtl' }}>
      {(isAuthenticated || isAdminMode) && <Header />}
      
      {!isAuthenticated && !isAdminMode && <LandingPage />}
      {isAuthenticated && !isAdminMode && currentPage === 'home' && <HomePage />}
      {isAuthenticated && !isAdminMode && currentPage === 'orders' && <MyOrdersPage />}
      {isAdminMode && <AdminDashboard />}
      
      {(isAuthenticated || isAdminMode) && <Footer />}
      
      <PurchaseModal />
      <AdminLoginModal />
      <Toast />
    </div>
  );
}

export default App;