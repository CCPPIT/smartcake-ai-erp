'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Plus,
  Search,
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  FileText,
  Receipt,
  PieChart,
  BarChart3,
  Calendar,
  Target,
  CreditCard,
  Building,
  Truck,
  Download,
  Printer,
  Eye,
  CheckCircle
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

const journalEntries = [
  {
    id: 'JE001',
    date: '2024-07-15',
    description: 'مبيعات كيك الشوكولاتة - طلب #1247',
    debit: { account: 'النقدية', amount: '₪285.50' },
    credit: { account: 'المبيعات', amount: '₪285.50' },
    type: 'مبيعات',
    status: 'تلقائي',
    gradient: 'gradient-tiktok'
  },
  {
    id: 'JE002',
    date: '2024-07-15',
    description: 'شراء مواد خام - دقيق وزبدة',
    debit: { account: 'المخزون', amount: '₪450.00' },
    credit: { account: 'الحسابات الدائنة', amount: '₪450.00' },
    type: 'مشتريات',
    status: 'تلقائي',
    gradient: 'gradient-instagram'
  },
  {
    id: 'JE003',
    date: '2024-07-14',
    description: 'راتب الطباخ الرئيسي',
    debit: { account: 'المصاريف العامة', amount: '₪2,500.00' },
    credit: { account: 'النقدية', amount: '₪2,500.00' },
    type: 'مصاريف',
    status: 'يدوي',
    gradient: 'gradient-cake'
  }
];

const profitLossData = {
  revenue: {
    sales: '₪45,890',
    wholesale: '₪28,540',
    retail: '₪17,350',
    growth: '+15.3%'
  },
  expenses: {
    rawMaterials: '₪18,450',
    labor: '₪8,900',
    utilities: '₪3,200',
    other: '₪2,850',
    total: '₪33,400'
  },
  netProfit: '₪12,490',
  profitMargin: '27.2%',
  period: 'يوليو 2024'
};

const productRevenue = [
  {
    product: 'كيك الشوكولاتة الفاخر',
    revenue: '₪12,450',
    cost: '₪7,890',
    profit: '₪4,560',
    margin: '36.6%',
    units: 234,
    gradient: 'gradient-tiktok'
  },
  {
    product: 'كب كيك الفانيليا',
    revenue: '₪8,920',
    cost: '₪5,340',
    profit: '₪3,580',
    margin: '40.1%',
    units: 189,
    gradient: 'gradient-instagram'
  },
  {
    product: 'تشيز كيك الفراولة',
    revenue: '₪15,680',
    cost: '₪9,240',
    profit: '₪6,440',
    margin: '41.1%',
    units: 156,
    gradient: 'gradient-cake'
  },
  {
    product: 'دونات محشوة',
    revenue: '₪6,840',
    cost: '₪4,230',
    profit: '₪2,610',
    margin: '38.2%',
    units: 134,
    gradient: 'gradient-sunset'
  }
];

const invoices = [
  {
    id: 'INV-2024-001',
    type: 'فاتورة مبيعات',
    customer: 'مطعم الملكة',
    amount: '₪2,450.00',
    status: 'مدفوعة',
    date: '2024-07-15',
    dueDate: '2024-07-30',
    items: 3,
    gradient: 'gradient-purple'
  },
  {
    id: 'INV-2024-002',
    type: 'فاتورة مبيعات',
    customer: 'سوبر ماركت الأمل',
    amount: '₪1,890.00',
    status: 'معلقة',
    date: '2024-07-14',
    dueDate: '2024-07-29',
    items: 5,
    gradient: 'gradient-ocean'
  },
  {
    id: 'BILL-2024-003',
    type: 'فاتورة مورد',
    customer: 'مطاحن الشرق',
    amount: '₪850.00',
    status: 'مستحقة',
    date: '2024-07-12',
    dueDate: '2024-07-27',
    items: 2,
    gradient: 'gradient-main'
  }
];

export default function AccountingPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedTab, setSelectedTab] = useState('القيود المحاسبية');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = ['القيود المحاسبية', 'الأرباح والخسائر', 'تتبع الإيرادات', 'الفواتير'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'مدفوعة': case 'تلقائي': return 'bg-green-500/20 text-green-400';
      case 'معلقة': case 'يدوي': return 'bg-yellow-500/20 text-yellow-400';
      case 'مستحقة': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div className="min-h-screen mobile-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-16 right-16 w-72 h-72 gradient-purple rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-24 left-16 w-80 h-80 gradient-ocean rounded-full opacity-10 animate-float" style={{ animationDelay: '1.5s' }}></div>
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
                <Calculator className="w-8 h-8 mr-3 ml-0" />
                نظام المحاسبة المتكامل
              </h1>
              <p className="text-white/80 mt-1 arabic-font">إدارة شاملة للحسابات والتقارير المالية</p>
            </div>
            <motion.button
              className="px-6 py-3 gradient-purple rounded-xl text-white font-bold flex items-center arabic-font"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <Plus className="w-5 h-5 ml-2" />
              قيد جديد
            </motion.button>
          </div>

          {/* Financial Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              {
                label: 'الإيرادات الشهرية',
                value: profitLossData.revenue.sales,
                icon: TrendingUp,
                gradient: 'gradient-tiktok',
                trend: profitLossData.revenue.growth
              },
              {
                label: 'المصاريف الإجمالية',
                value: profitLossData.expenses.total,
                icon: TrendingDown,
                gradient: 'gradient-instagram',
                trend: '-8.2%'
              },
              {
                label: 'صافي الربح',
                value: profitLossData.netProfit,
                icon: DollarSign,
                gradient: 'gradient-cake',
                trend: '+22.5%'
              },
              {
                label: 'هامش الربح',
                value: profitLossData.profitMargin,
                icon: Target,
                gradient: 'gradient-sunset',
                trend: '+3.1%'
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
                <div className={`text-xs font-semibold mt-1 ${
                  card.trend.startsWith('+') ? 'text-green-300' : 'text-red-300'
                }`}>
                  {card.trend}
                </div>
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
            {selectedTab === 'القيود المحاسبية' && (
              <motion.div
                key="journal-entries"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {journalEntries.map((entry, index) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                      <div>
                        <div className="flex items-center gap-4 mb-3">
                          <div className={`w-12 h-12 ${entry.gradient} rounded-xl flex items-center justify-center`}>
                            <FileText className="w-6 h-6 text-white" />
                          </div>
                          <div className="rtl">
                            <h3 className="text-white text-lg font-bold arabic-font">{entry.id}</h3>
                            <p className="text-white/60 text-sm">{entry.date}</p>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(entry.status)}`}>
                          {entry.status}
                        </span>
                      </div>

                      <div className="lg:col-span-2">
                        <p className="text-white text-sm arabic-font mb-4">{entry.description}</p>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-green-500/10 p-3 rounded-lg">
                            <div className="text-green-400 text-xs font-semibold mb-1 arabic-font">مدين</div>
                            <div className="text-white text-sm arabic-font">{entry.debit.account}</div>
                            <div className="text-green-400 font-bold">{entry.debit.amount}</div>
                          </div>
                          <div className="bg-red-500/10 p-3 rounded-lg">
                            <div className="text-red-400 text-xs font-semibold mb-1 arabic-font">دائن</div>
                            <div className="text-white text-sm arabic-font">{entry.credit.account}</div>
                            <div className="text-red-400 font-bold">{entry.credit.amount}</div>
                          </div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className={`px-3 py-1 rounded-full text-sm font-bold mb-3 ${
                          entry.type === 'مبيعات' ? 'bg-green-500/20 text-green-400' :
                          entry.type === 'مشتريات' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-yellow-500/20 text-yellow-400'
                        }`}>
                          {entry.type}
                        </div>
                        <button className="px-4 py-2 gradient-main rounded-lg text-white text-sm font-medium arabic-font">
                          عرض التفاصيل
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {selectedTab === 'الأرباح والخسائر' && (
              <motion.div
                key="profit-loss"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                {/* P&L Summary */}
                <div className="glass rounded-xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-white arabic-font">تقرير الأرباح والخسائر - {profitLossData.period}</h3>
                    <div className="flex gap-2">
                      <button className="px-4 py-2 gradient-main rounded-lg text-white text-sm arabic-font">
                        <Download className="w-4 h-4 inline ml-2" />
                        تحميل
                      </button>
                      <button className="px-4 py-2 glass rounded-lg text-white text-sm arabic-font">
                        <Printer className="w-4 h-4 inline ml-2" />
                        طباعة
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Revenue Section */}
                    <div className="gradient-tiktok rounded-xl p-6 text-white">
                      <h4 className="text-lg font-bold mb-4 arabic-font">الإيرادات</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="arabic-font">مبيعات الجملة</span>
                          <span className="font-bold">{profitLossData.revenue.wholesale}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="arabic-font">مبيعات التجزئة</span>
                          <span className="font-bold">{profitLossData.revenue.retail}</span>
                        </div>
                        <div className="border-t border-white/20 pt-3 flex justify-between">
                          <span className="arabic-font font-bold">إجمالي الإيرادات</span>
                          <span className="font-bold text-xl">{profitLossData.revenue.sales}</span>
                        </div>
                      </div>
                    </div>

                    {/* Expenses Section */}
                    <div className="gradient-instagram rounded-xl p-6 text-white">
                      <h4 className="text-lg font-bold mb-4 arabic-font">المصاريف</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="arabic-font">المواد الخام</span>
                          <span className="font-bold">{profitLossData.expenses.rawMaterials}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="arabic-font">الأجور</span>
                          <span className="font-bold">{profitLossData.expenses.labor}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="arabic-font">المرافق</span>
                          <span className="font-bold">{profitLossData.expenses.utilities}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="arabic-font">أخرى</span>
                          <span className="font-bold">{profitLossData.expenses.other}</span>
                        </div>
                        <div className="border-t border-white/20 pt-3 flex justify-between">
                          <span className="arabic-font font-bold">إجمالي المصاريف</span>
                          <span className="font-bold text-xl">{profitLossData.expenses.total}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Net Profit */}
                  <div className="mt-6 gradient-cake rounded-xl p-6 text-white text-center">
                    <h4 className="text-lg font-bold mb-2 arabic-font">صافي الربح</h4>
                    <div className="text-4xl font-bold mb-2">{profitLossData.netProfit}</div>
                    <div className="text-lg">هامش الربح: {profitLossData.profitMargin}</div>
                  </div>
                </div>
              </motion.div>
            )}

            {selectedTab === 'تتبع الإيرادات' && (
              <motion.div
                key="revenue-tracking"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {productRevenue.map((product, index) => (
                  <motion.div
                    key={product.product}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 items-center">
                      <div className="lg:col-span-2">
                        <div className="flex items-center gap-4">
                          <div className={`w-14 h-14 ${product.gradient} rounded-xl flex items-center justify-center`}>
                            <PieChart className="w-7 h-7 text-white" />
                          </div>
                          <div className="rtl">
                            <h3 className="text-white text-lg font-bold arabic-font">{product.product}</h3>
                            <p className="text-white/80 text-sm arabic-font">{product.units} وحدة مباعة</p>
                          </div>
                        </div>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-bold text-green-400">{product.revenue}</div>
                        <div className="text-white/60 text-sm arabic-font">الإيراد</div>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-bold text-red-400">{product.cost}</div>
                        <div className="text-white/60 text-sm arabic-font">التكلفة</div>
                      </div>

                      <div className="text-center">
                        <div className="text-lg font-bold text-blue-400">{product.profit}</div>
                        <div className="text-white/60 text-sm arabic-font">الربح</div>
                      </div>

                      <div className="text-center">
                        <div className="text-2xl font-bold text-white">{product.margin}</div>
                        <div className="text-white/60 text-sm arabic-font">هامش الربح</div>
                        <div className="w-full bg-white/20 rounded-full h-2 mt-2">
                          <div
                            className="bg-green-400 rounded-full h-2 transition-all duration-500"
                            style={{ width: product.margin }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {selectedTab === 'الفواتير' && (
              <motion.div
                key="invoices"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-4"
              >
                {invoices.map((invoice, index) => (
                  <motion.div
                    key={invoice.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.01, y: -2 }}
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 items-center">
                      <div>
                        <div className="flex items-center gap-4 mb-3">
                          <div className={`w-12 h-12 ${invoice.gradient} rounded-xl flex items-center justify-center`}>
                            <Receipt className="w-6 h-6 text-white" />
                          </div>
                          <div className="rtl">
                            <h3 className="text-white text-lg font-bold arabic-font">{invoice.id}</h3>
                            <p className="text-white/80 text-sm arabic-font">{invoice.type}</p>
                          </div>
                        </div>
                      </div>

                      <div className="rtl">
                        <div className="text-white font-medium arabic-font">{invoice.customer}</div>
                        <div className="text-white/60 text-sm arabic-font">{invoice.items} بند</div>
                      </div>

                      <div className="text-center">
                        <div className="text-xl font-bold text-white">{invoice.amount}</div>
                        <div className="text-white/60 text-sm">المبلغ</div>
                      </div>

                      <div className="text-center">
                        <div className="text-white/80 text-sm">{invoice.date}</div>
                        <div className="text-white/60 text-xs arabic-font">تاريخ الإصدار</div>
                        <div className="text-yellow-400 text-xs mt-1">الاستحقاق: {invoice.dueDate}</div>
                      </div>

                      <div className="text-center">
                        <div className={`px-3 py-1 rounded-full text-sm font-bold mb-3 ${getStatusColor(invoice.status)}`}>
                          {invoice.status}
                        </div>
                        <div className="flex gap-2 justify-center">
                          <button className="p-2 gradient-main rounded-lg text-white">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button className="p-2 glass rounded-lg text-white">
                            <Download className="w-4 h-4" />
                          </button>
                          <button className="p-2 glass rounded-lg text-white">
                            <Printer className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {/* Auto Invoice Generation */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="gradient-purple rounded-xl p-6 text-white"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <CheckCircle className="w-8 h-8" />
                    <div className="rtl">
                      <h3 className="text-xl font-bold arabic-font">إنشاء الفواتير التلقائي</h3>
                      <p className="text-white/80 arabic-font">يتم إنشاء الفواتير تلقائياً عند اكتمال الطلبات</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold">24</div>
                      <div className="text-white/80 text-sm arabic-font">فواتير تلقائية اليوم</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">₪18,450</div>
                      <div className="text-white/80 text-sm arabic-font">قيمة الفواتير</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold">98%</div>
                      <div className="text-white/80 text-sm arabic-font">دقة التلقائية</div>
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
