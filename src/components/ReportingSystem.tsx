'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Printer,
  Calendar,
  Filter,
  BarChart3,
  PieChart,
  TrendingUp,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
  Clock,
  CheckCircle,
  AlertTriangle,
  Eye,
  FileSpreadsheet,
  FileType
} from 'lucide-react';

const ReportingSystem = () => {
  const [selectedReport, setSelectedReport] = useState('sales');
  const [dateRange, setDateRange] = useState('week');
  const [isExporting, setIsExporting] = useState(false);

  const reportTypes = [
    {
      id: 'sales',
      title: 'تقرير المبيعات',
      description: 'تفاصيل المبيعات والإيرادات',
      icon: DollarSign,
      gradient: 'gradient-tiktok',
      data: {
        totalRevenue: '₪45,890',
        totalOrders: 234,
        avgOrderValue: '₪196.12',
        topProduct: 'كيك الشوكولاتة الفاخر'
      }
    },
    {
      id: 'inventory',
      title: 'تقرير المخزون',
      description: 'حالة المخزون والمواد الخام',
      icon: Package,
      gradient: 'gradient-instagram',
      data: {
        totalItems: 45,
        lowStockItems: 7,
        totalValue: '₪12,450',
        topCategory: 'المواد الخام'
      }
    },
    {
      id: 'production',
      title: 'تقرير الإنتاج',
      description: 'أداء الإنتاج والكفاءة',
      icon: BarChart3,
      gradient: 'gradient-cake',
      data: {
        totalProduced: 2847,
        efficiency: '94.5%',
        avgTime: '45 دقيقة',
        topRecipe: 'كب كيك الفانيليا'
      }
    },
    {
      id: 'financial',
      title: 'التقرير المالي',
      description: 'القوائم المالية والأرباح',
      icon: TrendingUp,
      gradient: 'gradient-sunset',
      data: {
        netProfit: '₪15,670',
        grossMargin: '68.5%',
        expenses: '₪8,920',
        roi: '23.4%'
      }
    }
  ];

  const dateRanges = [
    { id: 'today', label: 'اليوم' },
    { id: 'week', label: 'هذا الأسبوع' },
    { id: 'month', label: 'هذا الشهر' },
    { id: 'quarter', label: 'هذا الربع' },
    { id: 'year', label: 'هذه السنة' },
    { id: 'custom', label: 'تاريخ مخصص' }
  ];

  const getCurrentReport = () => {
    return reportTypes.find(report => report.id === selectedReport);
  };

  const handleExport = async (format: 'pdf' | 'excel') => {
    setIsExporting(true);

    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000));

    const currentReport = getCurrentReport();
    const filename = `${currentReport?.title}_${dateRange}_${Date.now()}.${format === 'pdf' ? 'pdf' : 'xlsx'}`;

    // In a real implementation, this would generate and download the actual file
    console.log(`Exporting ${filename}`);

    // Create a mock download
    const link = document.createElement('a');
    link.href = '#';
    link.download = filename;
    link.click();

    setIsExporting(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass rounded-xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="rtl">
            <h2 className="text-2xl font-bold text-white arabic-font">نظام التقارير المتقدم</h2>
            <p className="text-white/80 mt-1 arabic-font">إنشاء وتصدير التقارير التفصيلية</p>
          </div>
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <motion.button
              onClick={handlePrint}
              className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors"
              whileTap={{ scale: 0.95 }}
            >
              <Printer className="w-4 h-4" />
              <span className="arabic-font">طباعة</span>
            </motion.button>
            <motion.button
              onClick={() => handleExport('excel')}
              disabled={isExporting}
              className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-green-500/20 hover:bg-green-500/30 rounded-lg text-white transition-colors disabled:opacity-50"
              whileTap={{ scale: 0.95 }}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span className="arabic-font">تصدير Excel</span>
            </motion.button>
            <motion.button
              onClick={() => handleExport('pdf')}
              disabled={isExporting}
              className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-white transition-colors disabled:opacity-50"
              whileTap={{ scale: 0.95 }}
            >
              <FileType className="w-4 h-4" />
              <span className="arabic-font">تصدير PDF</span>
            </motion.button>
          </div>
        </div>

        {/* Date Range Selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {dateRanges.map((range) => (
            <motion.button
              key={range.id}
              onClick={() => setDateRange(range.id)}
              className={`px-4 py-2 rounded-lg text-sm transition-all arabic-font ${
                dateRange === range.id
                  ? 'bg-white/30 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {range.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reportTypes.map((report) => (
          <motion.div
            key={report.id}
            onClick={() => setSelectedReport(report.id)}
            className={`glass rounded-xl p-6 cursor-pointer transition-all ${
              selectedReport === report.id
                ? 'ring-2 ring-white/50 bg-white/20'
                : 'hover:bg-white/10'
            }`}
            whileHover={{ scale: 1.02, y: -5 }}
            whileTap={{ scale: 0.98 }}
          >
            <div className={`w-12 h-12 ${report.gradient} rounded-xl flex items-center justify-center mb-4`}>
              <report.icon className="w-6 h-6 text-white" />
            </div>
            <div className="rtl">
              <h3 className="text-lg font-bold text-white arabic-font mb-2">{report.title}</h3>
              <p className="text-white/70 text-sm arabic-font">{report.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Selected Report Details */}
      <AnimatePresence mode="wait">
        {getCurrentReport() && (
          <motion.div
            key={selectedReport}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass rounded-xl p-6"
          >
            <div className="flex items-center space-x-3 rtl:space-x-reverse mb-6">
              <div className={`w-10 h-10 ${getCurrentReport()?.gradient} rounded-lg flex items-center justify-center`}>
                {getCurrentReport()?.icon && React.createElement(getCurrentReport()!.icon, { className: "w-5 h-5 text-white" })}
              </div>
              <div className="rtl">
                <h3 className="text-xl font-bold text-white arabic-font">{getCurrentReport()?.title}</h3>
                <p className="text-white/70 arabic-font">{getCurrentReport()?.description}</p>
              </div>
            </div>

            {/* Report Data Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {Object.entries(getCurrentReport()?.data || {}).map(([key, value], index) => (
                <motion.div
                  key={key}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/10 rounded-lg p-4"
                >
                  <div className="rtl">
                    <p className="text-white/70 text-sm arabic-font mb-1">
                      {key === 'totalRevenue' && 'إجمالي الإيرادات'}
                      {key === 'totalOrders' && 'إجمالي الطلبات'}
                      {key === 'avgOrderValue' && 'متوسط قيمة الطلب'}
                      {key === 'topProduct' && 'المنتج الأكثر مبيعاً'}
                      {key === 'totalItems' && 'إجمالي الأصناف'}
                      {key === 'lowStockItems' && 'أصناف منخفضة المخزون'}
                      {key === 'totalValue' && 'إجمالي قيمة المخزون'}
                      {key === 'topCategory' && 'الفئة الأكثر استهلاكاً'}
                      {key === 'totalProduced' && 'إجمالي المنتج'}
                      {key === 'efficiency' && 'كفاءة الإنتاج'}
                      {key === 'avgTime' && 'متوسط وقت الإنتاج'}
                      {key === 'topRecipe' && 'الوصفة الأكثر إنتاجاً'}
                      {key === 'netProfit' && 'صافي الربح'}
                      {key === 'grossMargin' && 'هامش الربح الإجمالي'}
                      {key === 'expenses' && 'إجمالي المصروفات'}
                      {key === 'roi' && 'عائد الاستثمار'}
                    </p>
                    <p className="text-white font-bold text-lg">{value}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Report Preview */}
            <div className="bg-white/5 rounded-lg p-6">
              <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
                <Eye className="w-5 h-5 text-white/70" />
                <span className="text-white/70 arabic-font">معاينة التقرير</span>
              </div>
              <div className="space-y-3">
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                  />
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '60%' }}
                    transition={{ duration: 1, delay: 0.7 }}
                    className="h-full bg-gradient-to-r from-green-500 to-teal-500"
                  />
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '85%' }}
                    transition={{ duration: 1, delay: 0.9 }}
                    className="h-full bg-gradient-to-r from-pink-500 to-rose-500"
                  />
                </div>
              </div>
              <p className="text-white/60 text-sm arabic-font mt-4">
                معاينة مبسطة للتقرير. استخدم أزرار التصدير أعلاه للحصول على التقرير الكامل.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Export Loading Overlay */}
      <AnimatePresence>
        {isExporting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="glass rounded-xl p-8 text-center"
            >
              <div className="w-16 h-16 border-4 border-white/20 border-t-white rounded-full animate-spin mx-auto mb-4" />
              <h3 className="text-white font-bold arabic-font mb-2">جاري تصدير التقرير...</h3>
              <p className="text-white/70 arabic-font">سيتم تنزيل الملف تلقائياً عند الانتهاء</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ReportingSystem;
