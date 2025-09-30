'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingCart,
  Plus,
  Search,
  Filter,
  Clock,
  MapPin,
  Phone,
  Check,
  X,
  AlertCircle,
  Package,
  Truck,
  Star,
  Calendar
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

const orders = [
  {
    id: '#1247',
    customer: 'مطعم الملكة',
    phone: '+970-59-123-4567',
    items: ['كيك شوكولاتة x3', 'كب كيك فانيليا x12'],
    total: '₪285.50',
    status: 'جديد',
    priority: 'عالية',
    deliveryDate: '2024-07-15',
    deliveryTime: '14:00',
    address: 'رام الله - المنارة',
    gradient: 'gradient-tiktok',
    statusColor: 'bg-blue-500'
  },
  {
    id: '#1248',
    customer: 'حفل زفاف أحمد',
    phone: '+970-59-234-5678',
    items: ['تشيز كيك فراولة x2', 'كيك فانيليا كبير x1'],
    total: '₪450.00',
    status: 'قيد التحضير',
    priority: 'متوسطة',
    deliveryDate: '2024-07-16',
    deliveryTime: '18:00',
    address: 'نابلس - رفيديا',
    gradient: 'gradient-instagram',
    statusColor: 'bg-yellow-500'
  },
  {
    id: '#1249',
    customer: 'مقهى البستان',
    phone: '+970-59-345-6789',
    items: ['دونات محشوة x20', 'كوكيز x15'],
    total: '₪195.25',
    status: 'جاهز للتوصيل',
    priority: 'منخفضة',
    deliveryDate: '2024-07-15',
    deliveryTime: '12:00',
    address: 'الخليل - الدهيشة',
    gradient: 'gradient-cake',
    statusColor: 'bg-green-500'
  },
  {
    id: '#1250',
    customer: 'عيد ميلاد سارة',
    phone: '+970-59-456-7890',
    items: ['كيك عيد ميلاد مخصص x1'],
    total: '₪120.00',
    status: 'تم التوصيل',
    priority: 'عالية',
    deliveryDate: '2024-07-14',
    deliveryTime: '16:30',
    address: 'القدس - البلدة القديمة',
    gradient: 'gradient-sunset',
    statusColor: 'bg-gray-500'
  }
];

const statusOptions = ['الكل', 'جديد', 'قيد التحضير', 'جاهز للتوصيل', 'تم التوصيل', 'ملغي'];

export default function OrdersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('الكل');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(order => {
    const matchesStatus = selectedStatus === 'الكل' || order.status === selectedStatus;
    const matchesSearch = order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'جديد': return <AlertCircle className="w-4 h-4" />;
      case 'قيد التحضير': return <Clock className="w-4 h-4" />;
      case 'جاهز للتوصيل': return <Package className="w-4 h-4" />;
      case 'تم التوصيل': return <Check className="w-4 h-4" />;
      default: return <ShoppingCart className="w-4 h-4" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'عالية': return 'bg-red-500/20 text-red-400';
      case 'متوسطة': return 'bg-yellow-500/20 text-yellow-400';
      case 'منخفضة': return 'bg-green-500/20 text-green-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen mobile-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 left-16 w-64 h-64 gradient-instagram rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-32 right-16 w-80 h-80 gradient-tiktok rounded-full opacity-10 animate-float" style={{ animationDelay: '2s' }}></div>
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
                <ShoppingCart className="w-8 h-8 mr-3 ml-0" />
                إدارة الطلبات
              </h1>
              <p className="text-white/80 mt-1 arabic-font">متابعة وإدارة طلبات العملاء</p>
            </div>
            <motion.button
              className="px-6 py-3 gradient-instagram rounded-xl text-white font-bold flex items-center arabic-font"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <Plus className="w-5 h-5 ml-2" />
              طلب جديد
            </motion.button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'طلبات اليوم', value: '12', gradient: 'gradient-tiktok' },
              { label: 'قيد التحضير', value: '5', gradient: 'gradient-instagram' },
              { label: 'جاهز للتوصيل', value: '3', gradient: 'gradient-cake' },
              { label: 'إجمالي المبيعات', value: '₪1,250', gradient: 'gradient-sunset' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`${stat.gradient} rounded-xl p-4 text-center`}
                whileHover={{ scale: 1.05 }}
              >
                <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                <div className="text-white/80 text-sm arabic-font">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
              <input
                type="text"
                placeholder="البحث في الطلبات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-12 py-3 glass rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 arabic-font rtl"
              />
            </div>
            <button className="px-6 py-3 glass rounded-xl text-white flex items-center arabic-font">
              <Filter className="w-5 h-5 ml-2" />
              تصفية
            </button>
          </div>

          {/* Status Tabs */}
          <div className="flex overflow-x-auto gap-3 mb-6 pb-2">
            {statusOptions.map((status) => (
              <motion.button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-all arabic-font ${
                  selectedStatus === status
                    ? 'gradient-main text-white'
                    : 'glass text-white/80 hover:text-white'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {status}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Orders List */}
        <div className="px-6">
          <motion.div
            className="space-y-4"
            layout
          >
            <AnimatePresence>
              {filteredOrders.map((order, index) => (
                <motion.div
                  key={order.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                  whileHover={{ scale: 1.01, y: -2 }}
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Order Header */}
                    <div className="lg:col-span-3">
                      <div className="flex items-start justify-between mb-3">
                        <div className="rtl">
                          <h3 className="text-lg font-bold text-white arabic-font">{order.id}</h3>
                          <p className="text-white/80 arabic-font">{order.customer}</p>
                        </div>
                        <div className={`w-12 h-12 ${order.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                          <ShoppingCart className="w-6 h-6 text-white" />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 mb-2">
                        <Phone className="w-4 h-4 text-white/60" />
                        <span className="text-white/80 text-sm">{order.phone}</span>
                      </div>

                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-white/60" />
                        <span className="text-white/80 text-sm arabic-font">{order.address}</span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div className="lg:col-span-4">
                      <h4 className="text-white font-semibold mb-2 arabic-font">المنتجات:</h4>
                      <div className="space-y-1">
                        {order.items.map((item, i) => (
                          <div key={i} className="text-white/80 text-sm arabic-font bg-white/10 rounded-lg px-3 py-1">
                            {item}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="lg:col-span-3">
                      <div className="flex items-center gap-2 mb-2">
                        <Calendar className="w-4 h-4 text-white/60" />
                        <span className="text-white/80 text-sm">{order.deliveryDate}</span>
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <Clock className="w-4 h-4 text-white/60" />
                        <span className="text-white/80 text-sm">{order.deliveryTime}</span>
                      </div>

                      <div className="text-2xl font-bold text-white mb-2">{order.total}</div>

                      <span className={`px-3 py-1 rounded-full text-xs font-bold arabic-font ${getPriorityColor(order.priority)}`}>
                        أولوية {order.priority}
                      </span>
                    </div>

                    {/* Status & Actions */}
                    <div className="lg:col-span-2">
                      <div className={`flex items-center gap-2 px-3 py-2 rounded-full mb-4 ${order.statusColor}/20 text-white`}>
                        {getStatusIcon(order.status)}
                        <span className="text-sm font-semibold arabic-font">{order.status}</span>
                      </div>

                      <div className="space-y-2">
                        <button className="w-full py-2 gradient-main rounded-lg text-white text-sm font-medium arabic-font hover:opacity-90 transition-all">
                          تحديث الحالة
                        </button>
                        <button className="w-full py-2 bg-white/10 rounded-lg text-white text-sm font-medium arabic-font hover:bg-white/20 transition-all">
                          عرض التفاصيل
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredOrders.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <ShoppingCart className="w-20 h-20 text-white/40 mx-auto mb-4" />
              <h3 className="text-xl text-white/80 mb-2 arabic-font">لا توجد طلبات</h3>
              <p className="text-white/60 arabic-font">لم يتم العثور على طلبات تطابق بحثك</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
