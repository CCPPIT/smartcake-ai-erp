'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  HelpCircle,
  Search,
  Book,
  MessageCircle,
  Phone,
  Mail,
  Video,
  FileText,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  Download,
  Play,
  Clock,
  CheckCircle,
  AlertCircle,
  Info,
  Lightbulb,
  Headphones,
  Users,
  Zap,
  Star
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  views: number;
  helpful: number;
}

interface SupportTicket {
  id: string;
  title: string;
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  date: string;
  response: string;
}

export default function HelpPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('faq');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const faqData: FAQItem[] = [
    {
      id: '1',
      question: 'كيف أضيف وصفة جديدة للنظام؟',
      answer: 'يمكنك إضافة وصفة جديدة من خلال الذهاب إلى صفحة الوصفات والنقر على زر "إضافة وصفة جديدة". ستحتاج إلى إدخال اسم الوصفة، المقادير، وتعليمات التحضير.',
      category: 'recipes',
      views: 245,
      helpful: 12
    },
    {
      id: '2',
      question: 'كيف أتتبع حالة الطلبات؟',
      answer: 'يمكنك تتبع جميع الطلبات من صفحة الطلبات. كل طلب له حالة واضحة (جديد، قيد التحضير، جاهز، مسلم) مع إمكانية تحديث الحالة بسهولة.',
      category: 'orders',
      views: 198,
      helpful: 15
    },
    {
      id: '3',
      question: 'كيف أعرض التقارير المالية؟',
      answer: 'التقارير المالية متوفرة في صفحة المحاسبة وصفحة التحليلات. يمكنك عرض الأرباح والخسائر، تقارير المبيعات، وتصديرها بصيغة PDF أو Excel.',
      category: 'accounting',
      views: 167,
      helpful: 8
    },
    {
      id: '4',
      question: 'كيف أدير إعدادات المخزون؟',
      answer: 'من صفحة المخزون يمكنك إضافة مواد خام جديدة، تحديث الكميات، وتعيين حدود التنبيه للمخزون المنخفض.',
      category: 'inventory',
      views: 134,
      helpful: 9
    },
    {
      id: '5',
      question: 'كيف أغير كلمة المرور الخاصة بي؟',
      answer: 'اذهب إلى الإعدادات > الأمان > تغيير كلمة المرور. ستحتاج إلى إدخال كلمة المرور الحالية والجديدة.',
      category: 'account',
      views: 289,
      helpful: 22
    }
  ];

  const supportTickets: SupportTicket[] = [
    {
      id: 'T001',
      title: 'مشكلة في تسجيل الدخول',
      status: 'resolved',
      priority: 'medium',
      date: '2024-07-15',
      response: 'تم حل المشكلة - كانت بسبب انتهاء صلاحية الجلسة'
    },
    {
      id: 'T002',
      title: 'خطأ في حساب المخزون',
      status: 'in-progress',
      priority: 'high',
      date: '2024-07-14',
      response: 'جاري المراجعة من قبل الفريق التقني'
    },
    {
      id: 'T003',
      title: 'طلب تدريب على النظام',
      status: 'open',
      priority: 'low',
      date: '2024-07-13',
      response: 'سيتم التواصل معك قريباً لتحديد موعد التدريب'
    }
  ];

  const categories = [
    { id: 'all', label: 'جميع الأقسام', icon: Book },
    { id: 'recipes', label: 'الوصفات', icon: Book },
    { id: 'orders', label: 'الطلبات', icon: FileText },
    { id: 'inventory', label: 'المخزون', icon: Package },
    { id: 'accounting', label: 'المحاسبة', icon: Calculator },
    { id: 'account', label: 'الحساب', icon: User }
  ];

  const tutorials = [
    {
      id: '1',
      title: 'مقدمة إلى SmartCake AI ERP',
      duration: '5:30',
      views: 1248,
      thumbnail: '🎥'
    },
    {
      id: '2',
      title: 'إضافة وإدارة الوصفات',
      duration: '8:15',
      views: 892,
      thumbnail: '📝'
    },
    {
      id: '3',
      title: 'تتبع الطلبات والعملاء',
      duration: '6:45',
      views: 756,
      thumbnail: '📦'
    },
    {
      id: '4',
      title: 'إدارة المخزون والتنبيهات',
      duration: '7:20',
      views: 634,
      thumbnail: '📊'
    }
  ];

  const tabs = [
    {
      id: 'faq',
      title: 'الأسئلة الشائعة',
      icon: HelpCircle,
      gradient: 'gradient-tiktok'
    },
    {
      id: 'tutorials',
      title: 'الدروس التعليمية',
      icon: Video,
      gradient: 'gradient-instagram'
    },
    {
      id: 'support',
      title: 'الدعم التقني',
      icon: Headphones,
      gradient: 'gradient-cake'
    },
    {
      id: 'contact',
      title: 'تواصل معنا',
      icon: MessageCircle,
      gradient: 'gradient-sunset'
    }
  ];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'resolved':
        return { label: 'تم الحل', color: 'text-green-400', bgColor: 'bg-green-500/20' };
      case 'in-progress':
        return { label: 'قيد المعالجة', color: 'text-blue-400', bgColor: 'bg-blue-500/20' };
      case 'open':
        return { label: 'مفتوح', color: 'text-yellow-400', bgColor: 'bg-yellow-500/20' };
      case 'closed':
        return { label: 'مغلق', color: 'text-gray-400', bgColor: 'bg-gray-500/20' };
      default:
        return { label: 'غير محدد', color: 'text-gray-400', bgColor: 'bg-gray-500/20' };
    }
  };

  const getPriorityInfo = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return { label: 'عاجل', color: 'text-red-500' };
      case 'high':
        return { label: 'عالي', color: 'text-orange-500' };
      case 'medium':
        return { label: 'متوسط', color: 'text-yellow-500' };
      case 'low':
        return { label: 'منخفض', color: 'text-green-500' };
      default:
        return { label: 'غير محدد', color: 'text-gray-500' };
    }
  };

  const renderFAQSection = () => (
    <div className="space-y-6">
      {/* Search and Filter */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
          <input
            type="text"
            placeholder="ابحث في الأسئلة الشائعة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white/10 rounded-lg text-white placeholder-white/60 border border-white/20 focus:border-white/40 outline-none"
            dir="rtl"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
        >
          {categories.map(category => (
            <option key={category.id} value={category.id}>{category.label}</option>
          ))}
        </select>
      </div>

      {/* FAQ List */}
      <div className="space-y-4">
        {filteredFAQs.map((faq, index) => (
          <motion.div
            key={faq.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => setExpandedFAQ(expandedFAQ === faq.id ? null : faq.id)}
              className="w-full p-4 text-right flex items-center justify-between hover:bg-white/5 transition-colors"
            >
              <span className="text-white arabic-font font-medium">{faq.question}</span>
              <motion.div
                animate={{ rotate: expandedFAQ === faq.id ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronRight className="w-5 h-5 text-white/60" />
              </motion.div>
            </button>

            <AnimatePresence>
              {expandedFAQ === faq.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-t border-white/10"
                >
                  <div className="p-4 text-right">
                    <p className="text-white/80 arabic-font mb-4">{faq.answer}</p>
                    <div className="flex items-center justify-between text-sm text-white/60">
                      <div className="flex items-center space-x-4 rtl:space-x-reverse">
                        <span>👁️ {faq.views} مشاهدة</span>
                        <span>👍 {faq.helpful} مفيد</span>
                      </div>
                      <div className="flex space-x-2 rtl:space-x-reverse">
                        <button className="text-green-400 hover:text-green-300 transition-colors">
                          مفيد
                        </button>
                        <button className="text-red-400 hover:text-red-300 transition-colors">
                          غير مفيد
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderTutorialsSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tutorials.map((tutorial, index) => (
          <motion.div
            key={tutorial.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 rounded-lg p-6 hover:bg-white/15 transition-all cursor-pointer group"
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center space-x-4 rtl:space-x-reverse mb-4">
              <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-purple-600 rounded-lg flex items-center justify-center text-2xl">
                {tutorial.thumbnail}
              </div>
              <div className="flex-1 rtl">
                <h3 className="text-white font-bold arabic-font group-hover:text-blue-300 transition-colors">
                  {tutorial.title}
                </h3>
                <div className="flex items-center space-x-3 rtl:space-x-reverse text-white/60 text-sm mt-1">
                  <span className="flex items-center space-x-1 rtl:space-x-reverse">
                    <Clock className="w-4 h-4" />
                    <span>{tutorial.duration}</span>
                  </span>
                  <span className="flex items-center space-x-1 rtl:space-x-reverse">
                    <Users className="w-4 h-4" />
                    <span>{tutorial.views}</span>
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <button className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg text-blue-400 transition-colors">
                <Play className="w-4 h-4" />
                <span className="arabic-font">مشاهدة</span>
              </button>
              <button className="text-white/60 hover:text-white transition-colors">
                <Download className="w-5 h-5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );

  const renderSupportSection = () => (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.button
          className="p-6 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg text-center hover:from-blue-500/30 hover:to-purple-500/30 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <MessageCircle className="w-8 h-8 text-blue-400 mx-auto mb-2" />
          <h3 className="text-white font-bold arabic-font mb-1">فتح تذكرة جديدة</h3>
          <p className="text-white/60 text-sm arabic-font">أرسل مشكلتك أو استفسارك</p>
        </motion.button>

        <motion.button
          className="p-6 bg-gradient-to-r from-green-500/20 to-teal-500/20 rounded-lg text-center hover:from-green-500/30 hover:to-teal-500/30 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Phone className="w-8 h-8 text-green-400 mx-auto mb-2" />
          <h3 className="text-white font-bold arabic-font mb-1">اتصل بنا</h3>
          <p className="text-white/60 text-sm arabic-font">+970-59-123-4567</p>
        </motion.button>

        <motion.button
          className="p-6 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-lg text-center hover:from-orange-500/30 hover:to-red-500/30 transition-all"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Zap className="w-8 h-8 text-orange-400 mx-auto mb-2" />
          <h3 className="text-white font-bold arabic-font mb-1">دعم عاجل</h3>
          <p className="text-white/60 text-sm arabic-font">للمشاكل العاجلة فقط</p>
        </motion.button>
      </div>

      {/* Support Tickets */}
      <div className="bg-white/10 rounded-lg p-6">
        <h3 className="text-xl font-bold text-white arabic-font mb-4 rtl">تذاكر الدعم الخاصة بك</h3>
        <div className="space-y-3">
          {supportTickets.map((ticket, index) => {
            const statusInfo = getStatusInfo(ticket.status);
            const priorityInfo = getPriorityInfo(ticket.priority);

            return (
              <motion.div
                key={ticket.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-white/5 rounded-lg border border-white/10"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <span className="text-white/60 text-sm">#{ticket.id}</span>
                    <span className="text-white font-medium arabic-font">{ticket.title}</span>
                  </div>
                  <div className="flex items-center space-x-2 rtl:space-x-reverse">
                    <span className={`px-2 py-1 rounded-full text-xs ${statusInfo.bgColor} ${statusInfo.color}`}>
                      {statusInfo.label}
                    </span>
                    <span className={`text-xs ${priorityInfo.color}`}>
                      {priorityInfo.label}
                    </span>
                  </div>
                </div>
                <p className="text-white/60 text-sm arabic-font mb-2">{ticket.response}</p>
                <div className="text-white/40 text-xs">{ticket.date}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderContactSection = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Contact Form */}
        <div className="bg-white/10 rounded-lg p-6">
          <h3 className="text-xl font-bold text-white arabic-font mb-4 rtl">أرسل رسالة</h3>
          <form className="space-y-4">
            <div>
              <label className="block text-white/80 arabic-font rtl mb-2">الموضوع</label>
              <input
                type="text"
                className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
                dir="rtl"
              />
            </div>
            <div>
              <label className="block text-white/80 arabic-font rtl mb-2">الرسالة</label>
              <textarea
                rows={4}
                className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none resize-none"
                dir="rtl"
              />
            </div>
            <motion.button
              type="submit"
              className="w-full p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white font-bold arabic-font hover:shadow-lg transition-all"
              whileTap={{ scale: 0.95 }}
            >
              إرسال الرسالة
            </motion.button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-4">
          <div className="bg-white/10 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white arabic-font mb-4 rtl">معلومات التواصل</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <Phone className="w-5 h-5 text-blue-400" />
                </div>
                <div className="rtl">
                  <div className="text-white font-medium">الهاتف</div>
                  <div className="text-white/60">+970-59-123-4567</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                  <Mail className="w-5 h-5 text-green-400" />
                </div>
                <div className="rtl">
                  <div className="text-white font-medium">البريد الإلكتروني</div>
                  <div className="text-white/60">support@smartcake.ai</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 rtl:space-x-reverse">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <MessageCircle className="w-5 h-5 text-purple-400" />
                </div>
                <div className="rtl">
                  <div className="text-white font-medium">الدردشة المباشرة</div>
                  <div className="text-white/60">متوفرة 24/7</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/10 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white arabic-font mb-4 rtl">ساعات العمل</h3>
            <div className="space-y-2 text-white/80 arabic-font">
              <div className="flex justify-between">
                <span>الأحد - الخميس</span>
                <span>8:00 ص - 6:00 م</span>
              </div>
              <div className="flex justify-between">
                <span>الجمعة</span>
                <span>8:00 ص - 12:00 م</span>
              </div>
              <div className="flex justify-between">
                <span>السبت</span>
                <span>مغلق</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'faq':
        return renderFAQSection();
      case 'tutorials':
        return renderTutorialsSection();
      case 'support':
        return renderSupportSection();
      case 'contact':
        return renderContactSection();
      default:
        return renderFAQSection();
    }
  };

  return (
    <div className="min-h-screen mobile-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 gradient-tiktok rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-40 right-10 w-80 h-80 gradient-instagram rounded-full opacity-10 animate-float" style={{ animationDelay: '1s' }}></div>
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
          <div className="rtl mb-6">
            <h1 className="text-3xl font-bold text-white arabic-font">❓ المساعدة والدعم</h1>
            <p className="text-white/80 mt-1 arabic-font">نحن هنا لمساعدتك في استخدام النظام بأفضل طريقة</p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                title: 'الأسئلة الشائعة',
                value: faqData.length.toString(),
                icon: HelpCircle,
                gradient: 'gradient-tiktok'
              },
              {
                title: 'الدروس التعليمية',
                value: tutorials.length.toString(),
                icon: Video,
                gradient: 'gradient-instagram'
              },
              {
                title: 'تذاكر الدعم',
                value: supportTickets.length.toString(),
                icon: Headphones,
                gradient: 'gradient-cake'
              },
              {
                title: 'متوسط وقت الرد',
                value: '< 2 ساعة',
                icon: Clock,
                gradient: 'gradient-sunset'
              }
            ].map((stat, index) => (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-6"
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className={`w-10 h-10 ${stat.gradient} rounded-lg flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="rtl">
                  <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                  <p className="text-white/80 text-sm arabic-font">{stat.title}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Tab Navigation */}
          <div className="flex flex-wrap gap-2 mb-8">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 rtl:space-x-reverse px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'glass bg-white/20 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/15'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <div className={`w-6 h-6 ${tab.gradient} rounded-lg flex items-center justify-center`}>
                  <tab.icon className="w-4 h-4 text-white" />
                </div>
                <span className="arabic-font font-medium">{tab.title}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="px-6"
        >
          <div className="glass rounded-xl p-6">
            {renderTabContent()}
          </div>
        </motion.div>
      </div>

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
