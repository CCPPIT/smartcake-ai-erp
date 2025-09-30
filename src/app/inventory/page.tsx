'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package,
  Plus,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle,
  Clock,
  TrendingDown,
  TrendingUp,
  Truck,
  Factory,
  Wheat,
  Droplets,
  Egg,
  Milk,
  Zap,
  Link,
  Bell
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

const rawMaterials = [
  {
    id: 'RM001',
    name: 'دقيق القمح الفاخر',
    category: 'دقيق',
    currentStock: 150,
    minStock: 200,
    maxStock: 500,
    unit: 'كيلو',
    cost: '₪3.50',
    supplier: 'مطاحن الشرق',
    status: 'منخفض',
    icon: Wheat,
    gradient: 'gradient-tiktok',
    lastOrder: '2024-07-10',
    expiryDate: '2024-12-15'
  },
  {
    id: 'RM002',
    name: 'زبدة طبيعية فرنسية',
    category: 'دهون',
    currentStock: 45,
    minStock: 30,
    maxStock: 100,
    unit: 'كيلو',
    cost: '₪12.00',
    supplier: 'مصنع الألبان',
    status: 'طبيعي',
    icon: Milk,
    gradient: 'gradient-instagram',
    lastOrder: '2024-07-12',
    expiryDate: '2024-08-20'
  },
  {
    id: 'RM003',
    name: 'بيض طازج عضوي',
    category: 'بيض',
    currentStock: 120,
    minStock: 100,
    maxStock: 300,
    unit: 'حبة',
    cost: '₪0.75',
    supplier: 'مزرعة الفجر',
    status: 'طبيعي',
    icon: Egg,
    gradient: 'gradient-cake',
    lastOrder: '2024-07-14',
    expiryDate: '2024-07-25'
  },
  {
    id: 'RM004',
    name: 'شوكولاتة بلجيكية',
    category: 'نكهات',
    currentStock: 8,
    minStock: 15,
    maxStock: 50,
    unit: 'كيلو',
    cost: '₪25.00',
    supplier: 'شركة الشوكولاتة الذهبية',
    status: 'نقص حاد',
    icon: Package,
    gradient: 'gradient-sunset',
    lastOrder: '2024-07-08',
    expiryDate: '2024-11-30'
  }
];

const finishedProducts = [
  {
    id: 'FP001',
    name: 'كيك الشوكولاتة الفاخر',
    currentStock: 24,
    minStock: 20,
    maxStock: 100,
    unit: 'قطعة',
    price: '₪45.00',
    productionTime: '45 دقيقة',
    status: 'طبيعي',
    gradient: 'gradient-purple',
    demand: 'عالي',
    shelf: 'A-12'
  },
  {
    id: 'FP002',
    name: 'كب كيك الفانيليا',
    currentStock: 8,
    minStock: 15,
    maxStock: 80,
    unit: 'علبة (12 قطعة)',
    price: '₪28.00',
    productionTime: '30 دقيقة',
    status: 'منخفض',
    gradient: 'gradient-ocean',
    demand: 'متوسط',
    shelf: 'B-05'
  }
];

const lowStockAlerts = [
  {
    id: 'ALERT001',
    item: 'شوكولاتة بلجيكية',
    currentStock: 8,
    minStock: 15,
    urgency: 'عاجل',
    affectedProducts: ['كيك الشوكولاتة', 'براونيز'],
    estimatedDays: 2,
    icon: AlertTriangle,
    color: 'text-red-400'
  },
  {
    id: 'ALERT002',
    item: 'دقيق القمح الفاخر',
    currentStock: 150,
    minStock: 200,
    urgency: 'متوسط',
    affectedProducts: ['جميع المنتجات'],
    estimatedDays: 5,
    icon: Clock,
    color: 'text-yellow-400'
  },
  {
    id: 'ALERT003',
    item: 'كب كيك الفانيليا',
    currentStock: 8,
    minStock: 15,
    urgency: 'متوسط',
    affectedProducts: ['طلبات التجزئة'],
    estimatedDays: 3,
    icon: Package,
    color: 'text-orange-400'
  }
];

const orderProductionLinks = [
  {
    orderId: '#1247',
    customer: 'مطعم الملكة',
    products: [
      { name: 'كيك شوكولاتة', quantity: 3, status: 'قيد الإنتاج' },
      { name: 'كب كيك فانيليا', quantity: 12, status: 'في الانتظار' }
    ],
    estimatedCompletion: '2024-07-15 14:00',
    priority: 'عالية',
    gradient: 'gradient-tiktok'
  },
  {
    orderId: '#1248',
    customer: 'حفل زفاف أحمد',
    products: [
      { name: 'تشيز كيك فراولة', quantity: 2, status: 'مكتمل' },
      { name: 'كيك فانيليا كبير', quantity: 1, status: 'قيد الإنتاج' }
    ],
    estimatedCompletion: '2024-07-16 18:00',
    priority: 'متوسطة',
    gradient: 'gradient-instagram'
  }
];

export default function InventoryPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState('المواد الخام');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = ['المواد الخام', 'المنتجات النهائية', 'تنبيهات النقص', 'ربط الطلبات'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'نقص حاد': return 'bg-red-500/20 text-red-400';
      case 'منخفض': return 'bg-yellow-500/20 text-yellow-400';
      case 'طبيعي': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getStockPercentage = (current: number, max: number) => {
    return (current / max) * 100;
  };

  return (
    <div className="min-h-screen mobile-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-24 left-24 w-64 h-64 gradient-cake rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-32 right-24 w-80 h-80 gradient-purple rounded-full opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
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
                <Package className="w-8 h-8 mr-3 ml-0" />
                إدارة المخزون الذكي
              </h1>
              <p className="text-white/80 mt-1 arabic-font">نظام متكامل لتتبع المواد والمنتجات</p>
            </div>
            <motion.button
              className="px-6 py-3 gradient-cake rounded-xl text-white font-bold flex items-center arabic-font"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <Plus className="w-5 h-5 ml-2" />
              إضافة مادة
            </motion.button>
          </div>

          {/* Dashboard Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              {
                label: 'إجمالي المواد الخام',
                value: '247',
                icon: Wheat,
                gradient: 'gradient-tiktok',
                trend: '+5%'
              },
              {
                label: 'تنبيهات النقص',
                value: '3',
                icon: AlertTriangle,
                gradient: 'gradient-instagram',
                trend: '-2'
              },
              {
                label: 'المنتجات الجاهزة',
                value: '89',
                icon: CheckCircle,
                gradient: 'gradient-cake',
                trend: '+12%'
              },
              {
                label: 'طلبات الإنتاج',
                value: '12',
                icon: Factory,
                gradient: 'gradient-sunset',
                trend: '+8'
              }
            ].map((card, index) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${card.gradient} rounded-xl p-4 text-center`}
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center justify-center mb-2">
                  <card.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-xl font-bold text-white mb-1">{card.value}</div>
                <div className="text-white/80 text-xs arabic-font">{card.label}</div>
                <div className="text-green-300 text-xs font-semibold mt-1">{card.trend}</div>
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
            {selectedTab === 'المواد الخام' && (
              <motion.div
                key="raw-materials"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {rawMaterials.map((material, index) => (
                  <motion.div
                    key={material.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 items-center">
                      <div className="lg:col-span-2">
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 ${material.gradient} rounded-xl flex items-center justify-center`}>
                            <material.icon className="w-7 h-7 text-white" />
                          </div>
                          <div className="rtl">
                            <h3 className="text-white text-lg font-bold arabic-font">{material.name}</h3>
                            <p className="text-white/80 text-sm arabic-font">{material.category}</p>
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(material.status)}`}>
                              {material.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-xl font-bold text-white">{material.currentStock}</div>
                        <div className="text-white/60 text-sm arabic-font">{material.unit}</div>
                        <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                          <div
                            className={`rounded-full h-2 transition-all duration-500 ${
                              material.currentStock < material.minStock ? 'bg-red-400' : 'bg-green-400'
                            }`}
                            style={{ width: `${getStockPercentage(material.currentStock, material.maxStock)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-400">{material.cost}</div>
                        <div className="text-white/60 text-sm arabic-font">سعر الوحدة</div>
                      </div>

                      <div className="text-center">
                        <div className="text-white text-sm arabic-font">{material.supplier}</div>
                        <div className="text-white/60 text-xs arabic-font">المورد</div>
                        <div className="text-white/60 text-xs mt-1">آخر طلب: {material.lastOrder}</div>
                      </div>

                      <div className="text-center">
                        <div className="text-white/80 text-sm">{material.expiryDate}</div>
                        <div className="text-white/60 text-xs arabic-font">تاريخ الانتهاء</div>
                        <button className="mt-2 px-4 py-1 gradient-main rounded-lg text-white text-xs font-medium arabic-font">
                          طلب جديد
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {selectedTab === 'المنتجات النهائية' && (
              <motion.div
                key="finished-products"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {finishedProducts.map((product, index) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
                      <div className="lg:col-span-2">
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 ${product.gradient} rounded-xl flex items-center justify-center`}>
                            <Package className="w-7 h-7 text-white" />
                          </div>
                          <div className="rtl">
                            <h3 className="text-white text-lg font-bold arabic-font">{product.name}</h3>
                            <p className="text-white/80 text-sm arabic-font">الرف: {product.shelf}</p>
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${getStatusColor(product.status)}`}>
                              {product.status}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-xl font-bold text-white">{product.currentStock}</div>
                        <div className="text-white/60 text-sm arabic-font">{product.unit}</div>
                        <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                          <div
                            className={`rounded-full h-2 transition-all duration-500 ${
                              product.currentStock < product.minStock ? 'bg-red-400' : 'bg-green-400'
                            }`}
                            style={{ width: `${getStockPercentage(product.currentStock, product.maxStock)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-bold text-green-400">{product.price}</div>
                        <div className="text-white/60 text-sm arabic-font">سعر البيع</div>
                        <div className="text-white/60 text-xs mt-1">{product.productionTime}</div>
                      </div>

                      <div className="text-center">
                        <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                          product.demand === 'عالي' ? 'bg-red-500/20 text-red-400' :
                          product.demand === 'متوسط' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-green-500/20 text-green-400'
                        }`}>
                          طلب {product.demand}
                        </div>
                        <button className="mt-2 px-4 py-1 gradient-main rounded-lg text-white text-xs font-medium arabic-font">
                          بدء الإنتاج
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {selectedTab === 'تنبيهات النقص' && (
              <motion.div
                key="alerts"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {lowStockAlerts.map((alert, index) => (
                  <motion.div
                    key={alert.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all border-l-4 border-red-400"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center`}>
                          <alert.icon className={`w-6 h-6 ${alert.color}`} />
                        </div>
                        <div className="rtl">
                          <h3 className="text-white text-lg font-bold arabic-font">{alert.item}</h3>
                          <p className="text-white/80 text-sm arabic-font">
                            المخزون الحالي: {alert.currentStock} | الحد الأدنى: {alert.minStock}
                          </p>
                          <div className="flex gap-2 mt-2">
                            {alert.affectedProducts.map((product, i) => (
                              <span key={i} className="px-2 py-1 bg-white/10 rounded text-xs text-white arabic-font">
                                {product}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="text-center">
                        <div className={`px-3 py-1 rounded-full text-sm font-bold ${
                          alert.urgency === 'عاجل' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {alert.urgency}
                        </div>
                        <div className="text-white/60 text-xs mt-1 arabic-font">
                          متبقي {alert.estimatedDays} أيام
                        </div>
                        <button className="mt-2 px-4 py-1 gradient-tiktok rounded-lg text-white text-xs font-medium arabic-font">
                          طلب فوري
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {selectedTab === 'ربط الطلبات' && (
              <motion.div
                key="order-production"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {orderProductionLinks.map((order, index) => (
                  <motion.div
                    key={order.orderId}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      <div>
                        <div className="flex items-center gap-4 mb-4">
                          <div className={`w-12 h-12 ${order.gradient} rounded-xl flex items-center justify-center`}>
                            <Link className="w-6 h-6 text-white" />
                          </div>
                          <div className="rtl">
                            <h3 className="text-white text-lg font-bold arabic-font">{order.orderId}</h3>
                            <p className="text-white/80 text-sm arabic-font">{order.customer}</p>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${
                          order.priority === 'عالية' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          أولوية {order.priority}
                        </div>
                      </div>

                      <div className="lg:col-span-2">
                        <h4 className="text-white font-semibold mb-3 arabic-font">حالة الإنتاج:</h4>
                        <div className="space-y-3">
                          {order.products.map((product, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-white/10 rounded-lg">
                              <div className="rtl">
                                <span className="text-white arabic-font">{product.name}</span>
                                <span className="text-white/60 text-sm mr-2">x{product.quantity}</span>
                              </div>
                              <div className={`px-2 py-1 rounded-full text-xs font-bold ${
                                product.status === 'مكتمل' ? 'bg-green-500/20 text-green-400' :
                                product.status === 'قيد الإنتاج' ? 'bg-blue-500/20 text-blue-400' :
                                'bg-yellow-500/20 text-yellow-400'
                              }`}>
                                {product.status}
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="mt-4 text-center">
                          <div className="text-white/80 text-sm arabic-font">
                            التسليم المتوقع: {order.estimatedCompletion}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Auto-Link Feature */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="gradient-purple rounded-xl p-6 text-white"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <Zap className="w-8 h-8" />
                    <div className="rtl">
                      <h3 className="text-xl font-bold arabic-font">الربط التلقائي الذكي</h3>
                      <p className="text-white/80 arabic-font">ربط الطلبات بالإنتاج تلقائياً حسب الأولوية والمخزون</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">15</div>
                      <div className="text-white/80 text-sm arabic-font">طلبات في الانتظار</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">8</div>
                      <div className="text-white/80 text-sm arabic-font">قيد الإنتاج</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">12</div>
                      <div className="text-white/80 text-sm arabic-font">مكتملة اليوم</div>
                    </div>
                  </div>
                </motion.div>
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
