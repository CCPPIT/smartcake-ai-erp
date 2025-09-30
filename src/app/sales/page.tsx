'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TrendingUp,
  Plus,
  Search,
  Filter,
  Users,
  Package,
  DollarSign,
  Percent,
  Calendar,
  Star,
  Target,
  Gift,
  ShoppingBag,
  Store,
  CreditCard,
  Zap,
  Sparkles
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

const salesData = [
  {
    id: 'WS001',
    type: 'جملة',
    customer: 'سوبر ماركت الأمل',
    amount: '₪2,450.00',
    items: 45,
    discount: '15%',
    status: 'مكتمل',
    date: '2024-07-15',
    gradient: 'gradient-tiktok',
    growth: '+23%'
  },
  {
    id: 'RT001',
    type: 'تجزئة',
    customer: 'أحمد محمود',
    amount: '₪125.50',
    items: 3,
    discount: '5%',
    status: 'قيد المعالجة',
    date: '2024-07-15',
    gradient: 'gradient-instagram',
    growth: '+18%'
  },
  {
    id: 'WS002',
    type: 'جملة',
    customer: 'مطعم الفردوس',
    amount: '₪1,890.00',
    items: 32,
    discount: '20%',
    status: 'مكتمل',
    date: '2024-07-14',
    gradient: 'gradient-cake',
    growth: '+35%'
  }
];

const promotionalOffers = [
  {
    id: 'PROMO001',
    title: 'عرض الصيف الذهبي',
    description: 'خصم 25% على كيك الفواكه',
    discount: '25%',
    validUntil: '2024-08-31',
    used: 234,
    limit: 500,
    gradient: 'gradient-sunset',
    seasonal: true
  },
  {
    id: 'PROMO002',
    title: 'عرض الجملة الخاص',
    description: 'خصم إضافي للطلبات أكثر من ₪1000',
    discount: '15%',
    validUntil: '2024-12-31',
    used: 89,
    limit: 200,
    gradient: 'gradient-purple',
    seasonal: false
  },
  {
    id: 'PROMO003',
    title: 'عرض رمضان الكريم',
    description: 'باقة حلويات رمضانية مميزة',
    discount: '30%',
    validUntil: '2024-04-09',
    used: 156,
    limit: 300,
    gradient: 'gradient-ocean',
    seasonal: true
  }
];

const seasonalRecommendations = [
  {
    season: 'الصيف',
    products: ['آيس كريم كيك', 'تشيز كيك الفواكه', 'كب كيك الليمون'],
    expectedGrowth: '+40%',
    icon: '☀️'
  },
  {
    season: 'العيد',
    products: ['معمول العيد', 'كعك العيد', 'حلويات تقليدية'],
    expectedGrowth: '+65%',
    icon: '🌙'
  },
  {
    season: 'الشتاء',
    products: ['كيك الشوكولاتة الساخن', 'كوكيز القرفة', 'تيراميسو'],
    expectedGrowth: '+25%',
    icon: '❄️'
  }
];

export default function SalesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState('المبيعات');
  const [salesType, setSalesType] = useState('الكل');

  const tabs = ['المبيعات', 'العروض الترويجية', 'التوصيات الموسمية', 'نقاط البيع'];

  const filteredSales = salesData.filter(sale =>
    salesType === 'الكل' || sale.type === salesType
  );

  return (
    <div className="min-h-screen mobile-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 gradient-tiktok rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-40 left-20 w-80 h-80 gradient-instagram rounded-full opacity-10 animate-float" style={{ animationDelay: '1.5s' }}></div>
      </div>

      {/* Mobile Sidebar */}
      <MobileSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      {/* Main Content */}
      <div className="relative z-10 pb-24 md:pb-8">
        {/* Header */}
        <motion.div
          className="p-6 pt-20 md:pt-6"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div className="rtl">
              <h1 className="text-3xl font-bold text-white arabic-font flex items-center">
                <TrendingUp className="w-8 h-8 mr-3 ml-0" />
                إدارة المبيعات المتقدمة
              </h1>
              <p className="text-white/80 mt-1 arabic-font">نظام شامل للمبيعات والعروض الترويجية</p>
            </div>
            <motion.button
              className="px-6 py-3 gradient-tiktok rounded-xl text-white font-bold flex items-center arabic-font"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <Plus className="w-5 h-5 ml-2" />
              بيع جديد
            </motion.button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'مبيعات اليوم', value: '₪4,265', icon: DollarSign, gradient: 'gradient-tiktok', change: '+18%' },
              { label: 'طلبات الجملة', value: '24', icon: Package, gradient: 'gradient-instagram', change: '+12%' },
              { label: 'طلبات التجزئة', value: '89', icon: ShoppingBag, gradient: 'gradient-cake', change: '+25%' },
              { label: 'عروض نشطة', value: '8', icon: Gift, gradient: 'gradient-sunset', change: '+5%' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${stat.gradient} rounded-xl p-4 text-center`}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center justify-center mb-2">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/80 text-xs arabic-font">{stat.label}</div>
                <div className="text-green-300 text-xs font-semibold mt-1">{stat.change}</div>
              </motion.div>
            ))}
          </div>

          {/* Tab Navigation */}
          <div className="flex overflow-x-auto gap-3 mb-6 pb-2">
            {tabs.map((tab) => (
              <motion.button
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all arabic-font ${
                  selectedTab === tab
                    ? 'gradient-main text-white shadow-lg'
                    : 'glass text-white/80 hover:text-white hover:bg-white/20'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {tab}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="px-6">
          <AnimatePresence mode="wait">
            {selectedTab === 'المبيعات' && (
              <motion.div
                key="sales"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* Sales Type Filter */}
                <div className="flex gap-3 mb-6">
                  {['الكل', 'جملة', 'تجزئة'].map((type) => (
                    <motion.button
                      key={type}
                      onClick={() => setSalesType(type)}
                      className={`px-4 py-2 rounded-full transition-all arabic-font ${
                        salesType === type
                          ? 'gradient-tiktok text-white'
                          : 'glass text-white/80 hover:text-white'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      {type}
                    </motion.button>
                  ))}
                </div>

                {/* Sales List */}
                <div className="space-y-4">
                  {filteredSales.map((sale, index) => (
                    <motion.div
                      key={sale.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                      whileHover={{ scale: 1.01, y: -2 }}
                    >
                      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
                        <div className="lg:col-span-2">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 ${sale.gradient} rounded-xl flex items-center justify-center`}>
                              {sale.type === 'جملة' ? <Store className="w-7 h-7 text-white" /> : <ShoppingBag className="w-7 h-7 text-white" />}
                            </div>
                            <div className="rtl">
                              <h3 className="text-white text-lg font-bold arabic-font">{sale.id}</h3>
                              <p className="text-white/80 arabic-font">{sale.customer}</p>
                              <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                sale.type === 'جملة' ? 'bg-blue-500/20 text-blue-400' : 'bg-green-500/20 text-green-400'
                              }`}>
                                {sale.type}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="text-center">
                          <div className="text-2xl font-bold text-white">{sale.amount}</div>
                          <div className="text-white/60 text-sm arabic-font">{sale.items} منتج</div>
                        </div>

                        <div className="text-center">
                          <div className="text-lg font-bold text-green-400">{sale.discount}</div>
                          <div className="text-white/60 text-sm arabic-font">خصم</div>
                        </div>

                        <div className="text-center">
                          <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                            sale.status === 'مكتمل' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {sale.status}
                          </div>
                          <div className="text-white/60 text-sm mt-1">{sale.date}</div>
                          <div className="text-green-400 text-sm font-semibold">{sale.growth}</div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {selectedTab === 'العروض الترويجية' && (
              <motion.div
                key="promos"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {promotionalOffers.map((offer, index) => (
                    <motion.div
                      key={offer.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className={`${offer.gradient} rounded-xl p-6 text-white relative overflow-hidden`}
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      {offer.seasonal && (
                        <div className="absolute top-3 right-3">
                          <Sparkles className="w-6 h-6 text-white/80" />
                        </div>
                      )}

                      <div className="mb-4">
                        <h3 className="text-xl font-bold arabic-font mb-2">{offer.title}</h3>
                        <p className="text-white/80 text-sm arabic-font">{offer.description}</p>
                      </div>

                      <div className="text-center mb-4">
                        <div className="text-4xl font-bold mb-1">{offer.discount}</div>
                        <div className="text-white/80 text-sm arabic-font">خصم</div>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="arabic-font">المستخدم</span>
                          <span>{offer.used}/{offer.limit}</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2">
                          <div
                            className="bg-white rounded-full h-2 transition-all duration-500"
                            style={{ width: `${(offer.used / offer.limit) * 100}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-white/80 text-xs arabic-font mb-2">صالح حتى: {offer.validUntil}</div>
                        <button className="w-full py-2 bg-white/20 rounded-lg text-white font-medium hover:bg-white/30 transition-all arabic-font">
                          تفعيل العرض
                        </button>
                      </div>
                    </motion.div>
                  ))}

                  {/* Add New Offer Card */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.3 }}
                    className="glass rounded-xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.02, y: -5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Plus className="w-12 h-12 text-white/60 mb-4" />
                    <h3 className="text-white text-lg font-bold arabic-font mb-2">عرض جديد</h3>
                    <p className="text-white/60 text-sm arabic-font">إنشاء عرض ترويجي جديد</p>
                  </motion.div>
                </div>
              </motion.div>
            )}

            {selectedTab === 'التوصيات الموسمية' && (
              <motion.div
                key="seasonal"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {seasonalRecommendations.map((rec, index) => (
                    <motion.div
                      key={rec.season}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                      whileHover={{ scale: 1.02, y: -5 }}
                    >
                      <div className="text-center mb-6">
                        <div className="text-6xl mb-3">{rec.icon}</div>
                        <h3 className="text-white text-xl font-bold arabic-font mb-2">{rec.season}</h3>
                        <div className="text-green-400 text-lg font-bold">{rec.expectedGrowth}</div>
                        <div className="text-white/60 text-sm arabic-font">نمو متوقع</div>
                      </div>

                      <div className="space-y-3">
                        <h4 className="text-white font-semibold arabic-font">المنتجات المقترحة:</h4>
                        {rec.products.map((product, i) => (
                          <div key={i} className="flex items-center gap-3 p-2 bg-white/10 rounded-lg">
                            <Target className="w-4 h-4 text-white/60" />
                            <span className="text-white text-sm arabic-font">{product}</span>
                          </div>
                        ))}
                      </div>

                      <button className="w-full mt-4 py-2 gradient-main rounded-lg text-white font-medium arabic-font">
                        تطبيق التوصيات
                      </button>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {selectedTab === 'نقاط البيع' && (
              <motion.div
                key="pos"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="gradient-tiktok rounded-xl p-6 text-white"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold arabic-font">نقطة بيع #1</h3>
                      <CreditCard className="w-6 h-6" />
                    </div>
                    <div className="text-2xl font-bold mb-2">₪1,245.50</div>
                    <div className="text-white/80 text-sm arabic-font mb-4">مبيعات اليوم</div>
                    <div className="text-green-300 text-sm font-semibold">+15% من أمس</div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="gradient-instagram rounded-xl p-6 text-white"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-bold arabic-font">نقطة بيع #2</h3>
                      <Store className="w-6 h-6" />
                    </div>
                    <div className="text-2xl font-bold mb-2">₪2,890.00</div>
                    <div className="text-white/80 text-sm arabic-font mb-4">مبيعات اليوم</div>
                    <div className="text-green-300 text-sm font-semibold">+22% من أمس</div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2 }}
                    className="glass rounded-xl p-6 text-white flex flex-col items-center justify-center text-center"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Zap className="w-12 h-12 text-white/60 mb-4" />
                    <h3 className="text-lg font-bold arabic-font mb-2">ربط نقطة بيع جديدة</h3>
                    <p className="text-white/60 text-sm arabic-font">تكامل مع أنظمة نقاط البيع</p>
                  </motion.div>
                </div>

                {/* POS Integration Features */}
                <div className="glass rounded-xl p-6">
                  <h3 className="text-xl font-bold text-white arabic-font mb-6">ميزات التكامل مع نقاط البيع</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      'مزامنة تلقائية للمبيعات',
                      'تحديث المخزون في الوقت الفعلي',
                      'تقارير موحدة لجميع النقاط',
                      'إدارة العروض من مكان واحد'
                    ].map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 bg-white/10 rounded-lg"
                      >
                        <Star className="w-5 h-5 text-yellow-400" />
                        <span className="text-white arabic-font">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
