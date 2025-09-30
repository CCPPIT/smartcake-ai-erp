'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChefHat,
  TrendingUp,
  Package,
  ShoppingCart,
  Bell,
  Search,
  Calendar,
  DollarSign,
  Users,
  Zap,
  Heart,
  Star,
  Award,
  Activity,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react';
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';
import NotificationSystem from '@/components/NotificationSystem';

const statsCards = [
  {
    title: 'إجمالي المبيعات',
    value: '₪45,890',
    change: '+12.5%',
    icon: DollarSign,
    gradient: 'gradient-tiktok',
    trend: 'up'
  },
  {
    title: 'الطلبات اليوم',
    value: '127',
    change: '+8.2%',
    icon: ShoppingCart,
    gradient: 'gradient-instagram',
    trend: 'up'
  },
  {
    title: 'المنتجات المباعة',
    value: '2,847',
    change: '+15.3%',
    icon: Package,
    gradient: 'gradient-cake',
    trend: 'up'
  },
  {
    title: 'رضا العملاء',
    value: '98.5%',
    change: '+2.1%',
    icon: Heart,
    gradient: 'gradient-sunset',
    trend: 'up'
  },
];

const recentActivities = [
  { id: 1, action: 'تم إنتاج 50 قطعة كيك شوكولاتة', time: '2 دقيقة', type: 'production', icon: ChefHat },
  { id: 2, action: 'طلب جديد من مطعم الملكة #1247', time: '5 دقائق', type: 'order', icon: ShoppingCart },
  { id: 3, action: 'انتهاء مخزون الفانيليا - تحذير', time: '10 دقائق', type: 'warning', icon: Package },
  { id: 4, action: 'تقييم 5 نجوم من العميل أحمد', time: '15 دقيقة', type: 'review', icon: Star },
  { id: 5, action: 'اكتمال دفعة إنتاج الكب كيك', time: '20 دقيقة', type: 'success', icon: Award },
];

const popularProducts = [
  { name: 'كيك الشوكولاتة الفاخر', sales: 234, image: '🍰', trend: '+23%' },
  { name: 'كب كيك الفانيليا', sales: 189, image: '🧁', trend: '+18%' },
  { name: 'كيك الفراولة', sales: 156, image: '🍓', trend: '+15%' },
  { name: 'دونات محشوة', sales: 134, image: '🍩', trend: '+12%' },
];

// Chart data for dashboard
const dailyPerformanceData = [
  { time: '09:00', مبيعات: 12, طلبات: 4, إنتاج: 15 },
  { time: '10:00', مبيعات: 19, طلبات: 7, إنتاج: 22 },
  { time: '11:00', مبيعات: 25, طلبات: 9, إنتاج: 28 },
  { time: '12:00', مبيعات: 31, طلبات: 12, إنتاج: 35 },
  { time: '13:00', مبيعات: 28, طلبات: 10, إنتاج: 32 },
  { time: '14:00', مبيعات: 35, طلبات: 15, إنتاج: 40 },
  { time: '15:00', مبيعات: 42, طلبات: 18, إنتاج: 45 },
  { time: '16:00', مبيعات: 38, طلبات: 16, إنتاج: 42 },
  { time: '17:00', مبيعات: 45, طلبات: 20, إنتاج: 48 },
  { time: '18:00', مبيعات: 52, طلبات: 23, إنتاج: 55 }
];

const salesByProductData = [
  { name: 'كيك الشوكولاتة', value: 35, color: '#FF6B9D' },
  { name: 'كب كيك الفانيليا', value: 25, color: '#4ECDC4' },
  { name: 'كيك الفراولة', value: 20, color: '#45B7D1' },
  { name: 'دونات محشوة', value: 15, color: '#96CEB4' },
  { name: 'أخرى', value: 5, color: '#FFEAA7' }
];

const weeklyRevenueData = [
  { day: 'السبت', revenue: 2450, orders: 28 },
  { day: 'الأحد', revenue: 2890, orders: 34 },
  { day: 'الاثنين', revenue: 3200, orders: 42 },
  { day: 'الثلاثاء', revenue: 2780, orders: 31 },
  { day: 'الأربعاء', revenue: 3500, orders: 45 },
  { day: 'الخميس', revenue: 3890, orders: 52 },
  { day: 'الجمعة', revenue: 4200, orders: 58 }
];

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen mobile-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 gradient-tiktok rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-40 right-10 w-80 h-80 gradient-instagram rounded-full opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 gradient-cake rounded-full opacity-5 animate-float" style={{ animationDelay: '2s' }}></div>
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
              <h1 className="text-3xl font-bold text-white arabic-font">🎂 SmartCake AI ERP</h1>
              <p className="text-white/80 mt-1 arabic-font">نظام ذكي لإدارة مصنع الكيك والمنتجات المخبوزة</p>
            </div>
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <motion.button
                className="p-3 glass rounded-xl"
                whileTap={{ scale: 0.95 }}
              >
                <Search className="w-6 h-6 text-white" />
              </motion.button>
              <NotificationSystem />
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {['إضافة وصفة', 'طلب جديد', 'تتبع الإنتاج', 'المزيد'].map((action, index) => (
              <motion.button
                key={action}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 glass rounded-xl text-white text-center hover:bg-white/20 transition-all"
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-sm font-medium arabic-font">{action}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="px-6 mb-8">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {statsCards.map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="glass rounded-xl p-6 hover:bg-white/20 transition-all cursor-pointer group"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${stat.gradient} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right rtl">
                    <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
                  </div>
                </div>
                <div className="rtl">
                  <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                  <p className="text-white/80 text-sm arabic-font">{stat.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Recent Activities & Popular Products */}
        <div className="px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Recent Activities */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6 arabic-font rtl">النشاطات الأخيرة</h3>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center space-x-4 rtl:space-x-reverse p-3 rounded-lg hover:bg-white/10 transition-all"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'review' ? 'bg-purple-500' :
                    'bg-blue-500'
                  }`}>
                    <activity.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1 rtl">
                    <p className="text-white text-sm arabic-font">{activity.action}</p>
                    <p className="text-white/60 text-xs arabic-font">منذ {activity.time}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Popular Products */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="glass rounded-xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6 arabic-font rtl">المنتجات الأكثر مبيعاً</h3>
            <div className="space-y-4">
              {popularProducts.map((product, index) => (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * index }}
                  className="flex items-center justify-between p-4 rounded-lg bg-white/10 hover:bg-white/20 transition-all"
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="text-3xl">{product.image}</div>
                    <div className="rtl">
                      <h4 className="text-white font-medium arabic-font">{product.name}</h4>
                      <p className="text-white/60 text-sm arabic-font">{product.sales} مبيع</p>
                    </div>
                  </div>
                  <div className="text-green-400 font-semibold">{product.trend}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Enhanced Analytics Dashboard */}
        <div className="px-6 grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Daily Performance Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white arabic-font rtl">الأداء اليومي</h3>
              <BarChart3 className="w-6 h-6 text-white/80" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={dailyPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="time" stroke="rgba(255,255,255,0.8)" fontSize={12} />
                  <YAxis stroke="rgba(255,255,255,0.8)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px',
                      direction: 'rtl'
                    }}
                  />
                  <Bar dataKey="مبيعات" fill="#FF6B9D" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="طلبات" fill="#4ECDC4" radius={[4, 4, 0, 0]} />
                  <Line type="monotone" dataKey="إنتاج" stroke="#45B7D1" strokeWidth={3} />
                </ComposedChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Sales by Product Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white arabic-font rtl">المبيعات حسب المنتج</h3>
              <PieChart className="w-6 h-6 text-white/80" />
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={salesByProductData}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                  >
                    {salesByProductData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(0,0,0,0.8)',
                      border: '1px solid rgba(255,255,255,0.2)',
                      borderRadius: '8px',
                      direction: 'rtl'
                    }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Weekly Revenue Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0 }}
          className="mx-6 glass rounded-xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white arabic-font rtl">الإيرادات الأسبوعية</h3>
            <LineChart className="w-6 h-6 text-white/80" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyRevenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="day" stroke="rgba(255,255,255,0.8)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.8)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px',
                    direction: 'rtl'
                  }}
                  formatter={(value, name) => [`₪${value}`, name === 'revenue' ? 'الإيرادات' : 'الطلبات']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#4ECDC4"
                  fill="url(#revenueGradient)"
                  strokeWidth={3}
                />
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4ECDC4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4ECDC4" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
