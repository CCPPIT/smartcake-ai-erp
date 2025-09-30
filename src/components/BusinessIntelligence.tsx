'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Brain,
  TrendingUp,
  TrendingDown,
  Target,
  Zap,
  Users,
  ShoppingCart,
  Package,
  DollarSign,
  Calendar,
  ArrowUp,
  ArrowDown,
  AlertTriangle,
  CheckCircle,
  Clock,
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Treemap,
  Cell
} from 'recharts';

const BusinessIntelligence = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');

  // KPIs and Metrics
  const kpis = [
    {
      title: 'معدل نمو المبيعات',
      value: '+23.5%',
      trend: 'up',
      target: '25%',
      status: 'good',
      gradient: 'gradient-tiktok'
    },
    {
      title: 'هامش الربح',
      value: '68.5%',
      trend: 'up',
      target: '65%',
      status: 'excellent',
      gradient: 'gradient-instagram'
    },
    {
      title: 'معدل رضا العملاء',
      value: '94.2%',
      trend: 'down',
      target: '95%',
      status: 'warning',
      gradient: 'gradient-cake'
    },
    {
      title: 'كفاءة الإنتاج',
      value: '87.3%',
      trend: 'up',
      target: '90%',
      status: 'good',
      gradient: 'gradient-sunset'
    }
  ];

  // Performance radar data
  const performanceData = [
    { subject: 'المبيعات', A: 120, B: 110, fullMark: 150 },
    { subject: 'الجودة', A: 98, B: 130, fullMark: 150 },
    { subject: 'الكفاءة', A: 86, B: 130, fullMark: 150 },
    { subject: 'الابتكار', A: 99, B: 100, fullMark: 150 },
    { subject: 'رضا العملاء', A: 85, B: 90, fullMark: 150 },
    { subject: 'الربحية', A: 65, B: 85, fullMark: 150 }
  ];

  // Trend analysis data
  const trendData = [
    { month: 'يناير', sales: 4000, profit: 2400, customers: 240, production: 180 },
    { month: 'فبراير', sales: 3000, profit: 1398, customers: 221, production: 200 },
    { month: 'مارس', sales: 2000, profit: 9800, customers: 229, production: 220 },
    { month: 'أبريل', sales: 2780, profit: 3908, customers: 200, production: 190 },
    { month: 'مايو', sales: 1890, profit: 4800, customers: 218, production: 210 },
    { month: 'يونيو', sales: 2390, profit: 3800, customers: 250, production: 230 }
  ];

  // Product performance tree map data
  const productData = [
    { name: 'كيك الشوكولاتة', size: 3500, fill: '#FF6B9D' },
    { name: 'كب كيك الفانيليا', size: 2800, fill: '#4ECDC4' },
    { name: 'كيك الفراولة', size: 2200, fill: '#45B7D1' },
    { name: 'دونات محشوة', size: 1800, fill: '#96CEB4' },
    { name: 'كيك الشوكولاتة البيضاء', size: 1500, fill: '#FFEAA7' },
    { name: 'مافن التوت', size: 1200, fill: '#DDA0DD' },
    { name: 'كرواسان', size: 1000, fill: '#FFB6C1' },
    { name: 'بسكويت', size: 800, fill: '#98FB98' }
  ];

  // Insights and recommendations
  const insights = [
    {
      type: 'opportunity',
      title: 'فرصة زيادة المبيعات',
      description: 'كيك الشوكولاتة يحقق نمواً بنسبة 23% - يُنصح بزيادة الإنتاج',
      impact: 'عالي',
      icon: TrendingUp,
      color: 'text-green-400'
    },
    {
      type: 'warning',
      title: 'انخفاض طفيف في رضا العملاء',
      description: 'تراجع بنسبة 0.8% في الشهر الماضي - مراجعة الجودة مطلوبة',
      impact: 'متوسط',
      icon: AlertTriangle,
      color: 'text-yellow-400'
    },
    {
      type: 'success',
      title: 'تحسن في هامش الربح',
      description: 'زيادة 3.5% في هامش الربح بفضل تحسين الكفاءة',
      impact: 'عالي',
      icon: CheckCircle,
      color: 'text-green-400'
    },
    {
      type: 'action',
      title: 'توصية بتطوير منتج جديد',
      description: 'السوق يظهر طلباً متزايداً على المنتجات الصحية',
      impact: 'عالي',
      icon: Brain,
      color: 'text-blue-400'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'excellent':
        return 'text-green-400';
      case 'good':
        return 'text-blue-400';
      case 'warning':
        return 'text-yellow-400';
      case 'danger':
        return 'text-red-400';
      default:
        return 'text-white';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'excellent':
      case 'good':
        return <CheckCircle className="w-5 h-5" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5" />;
      case 'danger':
        return <AlertTriangle className="w-5 h-5" />;
      default:
        return <Clock className="w-5 h-5" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <div className="w-12 h-12 gradient-tiktok rounded-xl flex items-center justify-center">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div className="rtl">
              <h2 className="text-2xl font-bold text-white arabic-font">الذكاء التجاري</h2>
              <p className="text-white/80 arabic-font">تحليلات متقدمة ورؤى استراتيجية</p>
            </div>
          </div>
          <div className="flex space-x-2 rtl:space-x-reverse">
            {['week', 'month', 'quarter', 'year'].map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-lg text-sm transition-all arabic-font ${
                  selectedPeriod === period
                    ? 'bg-white/30 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {period === 'week' && 'أسبوع'}
                {period === 'month' && 'شهر'}
                {period === 'quarter' && 'ربع'}
                {period === 'year' && 'سنة'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* KPIs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => (
          <motion.div
            key={kpi.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-10 h-10 ${kpi.gradient} rounded-lg flex items-center justify-center`}>
                {getStatusIcon(kpi.status)}
              </div>
              <div className={`flex items-center space-x-1 rtl:space-x-reverse ${getStatusColor(kpi.status)}`}>
                {kpi.trend === 'up' ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                <span className="text-sm font-semibold">{kpi.value}</span>
              </div>
            </div>
            <div className="rtl">
              <h3 className="text-white font-semibold arabic-font mb-2">{kpi.title}</h3>
              <div className="flex items-center justify-between">
                <span className="text-white/60 text-sm arabic-font">الهدف: {kpi.target}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(kpi.status)} bg-current/20`}>
                  {kpi.status === 'excellent' && 'ممتاز'}
                  {kpi.status === 'good' && 'جيد'}
                  {kpi.status === 'warning' && 'تحذير'}
                  {kpi.status === 'danger' && 'خطر'}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Analytics Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Performance Radar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5 }}
          className="glass rounded-xl p-6"
        >
          <h3 className="text-xl font-bold text-white arabic-font mb-6 rtl">تحليل الأداء الشامل</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={performanceData}>
                <PolarGrid stroke="rgba(255,255,255,0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'white', fontSize: 12 }} />
                <PolarRadiusAxis tick={{ fill: 'white', fontSize: 10 }} />
                <Radar
                  name="الحالي"
                  dataKey="A"
                  stroke="#4ECDC4"
                  fill="#4ECDC4"
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
                <Radar
                  name="المستهدف"
                  dataKey="B"
                  stroke="#FF6B9D"
                  fill="#FF6B9D"
                  fillOpacity={0.3}
                  strokeWidth={2}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px'
                  }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Trend Analysis */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="glass rounded-xl p-6"
        >
          <h3 className="text-xl font-bold text-white arabic-font mb-6 rtl">تحليل الاتجاهات</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="month" stroke="rgba(255,255,255,0.8)" fontSize={12} />
                <YAxis stroke="rgba(255,255,255,0.8)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="sales" fill="#4ECDC4" radius={[4, 4, 0, 0]} />
                <Line type="monotone" dataKey="profit" stroke="#FF6B9D" strokeWidth={3} />
                <Line type="monotone" dataKey="customers" stroke="#45B7D1" strokeWidth={2} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      {/* Product Performance TreeMap */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass rounded-xl p-6"
      >
        <h3 className="text-xl font-bold text-white arabic-font mb-6 rtl">أداء المنتجات</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={productData}
              dataKey="size"
              aspectRatio={4/3}
              stroke="rgba(255,255,255,0.2)"
              strokeWidth={2}
            >
              {productData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </TreeMap>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="glass rounded-xl p-6"
      >
        <h3 className="text-xl font-bold text-white arabic-font mb-6 rtl">رؤى ذكية وتوصيات</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insights.map((insight, index) => (
            <motion.div
              key={insight.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 * index }}
              className="bg-white/10 rounded-lg p-4 hover:bg-white/15 transition-all"
            >
              <div className="flex items-start space-x-3 rtl:space-x-reverse">
                <div className={`flex-shrink-0 ${insight.color}`}>
                  <insight.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 rtl">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-white arabic-font">{insight.title}</h4>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      insight.impact === 'عالي' ? 'bg-red-500/20 text-red-300' :
                      insight.impact === 'متوسط' ? 'bg-yellow-500/20 text-yellow-300' :
                      'bg-green-500/20 text-green-300'
                    }`}>
                      {insight.impact}
                    </span>
                  </div>
                  <p className="text-white/80 text-sm arabic-font">{insight.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default BusinessIntelligence;
