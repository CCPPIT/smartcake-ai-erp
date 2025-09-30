'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  Brain,
  FileText,
  TrendingUp,
  Target,
  Zap
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';
import ReportingSystem from '@/components/ReportingSystem';
import BusinessIntelligence from '@/components/BusinessIntelligence';

export default function AnalyticsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const tabs = [
    {
      id: 'dashboard',
      title: 'لوحة التحكم',
      icon: BarChart3,
      gradient: 'gradient-tiktok'
    },
    {
      id: 'intelligence',
      title: 'الذكاء التجاري',
      icon: Brain,
      gradient: 'gradient-instagram'
    },
    {
      id: 'reports',
      title: 'التقارير',
      icon: FileText,
      gradient: 'gradient-cake'
    }
  ];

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
              <h1 className="text-3xl font-bold text-white arabic-font">📊 التحليلات المتقدمة</h1>
              <p className="text-white/80 mt-1 arabic-font">تحليلات شاملة وتقارير تفصيلية لاتخاذ قرارات ذكية</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-2 rtl:space-x-reverse mb-8">
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 rtl:space-x-reverse px-6 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'glass bg-white/20 text-white'
                    : 'bg-white/10 text-white/80 hover:bg-white/15'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <div className={`w-8 h-8 ${tab.gradient} rounded-lg flex items-center justify-center`}>
                  <tab.icon className="w-4 h-4 text-white" />
                </div>
                <span className="arabic-font font-medium">{tab.title}</span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Tab Content */}
        <div className="px-6">
          {activeTab === 'dashboard' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              {/* Quick Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  {
                    title: 'إجمالي التحليلات',
                    value: '47',
                    change: '+12%',
                    icon: BarChart3,
                    gradient: 'gradient-tiktok'
                  },
                  {
                    title: 'التقارير المُنشأة',
                    value: '234',
                    change: '+8%',
                    icon: FileText,
                    gradient: 'gradient-instagram'
                  },
                  {
                    title: 'الرؤى الذكية',
                    value: '15',
                    change: '+25%',
                    icon: Brain,
                    gradient: 'gradient-cake'
                  },
                  {
                    title: 'معدل الدقة',
                    value: '98.5%',
                    change: '+2.1%',
                    icon: Target,
                    gradient: 'gradient-sunset'
                  }
                ].map((stat, index) => (
                  <motion.div
                    key={stat.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="glass rounded-xl p-6 hover:bg-white/20 transition-all"
                    whileHover={{ scale: 1.02, y: -5 }}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 ${stat.gradient} rounded-xl flex items-center justify-center`}>
                        <stat.icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-green-400 text-sm font-semibold">{stat.change}</span>
                    </div>
                    <div className="rtl">
                      <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
                      <p className="text-white/80 text-sm arabic-font">{stat.title}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Analytics Overview */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="glass rounded-xl p-6 mb-8"
              >
                <h3 className="text-xl font-bold text-white arabic-font mb-6 rtl">نظرة عامة على الأداء</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-20 h-20 gradient-tiktok rounded-full flex items-center justify-center mx-auto mb-4">
                      <TrendingUp className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-white font-bold arabic-font mb-2">النمو المتسارع</h4>
                    <p className="text-white/70 text-sm arabic-font">زيادة 23% في المبيعات</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 gradient-instagram rounded-full flex items-center justify-center mx-auto mb-4">
                      <Target className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-white font-bold arabic-font mb-2">تحقيق الأهداف</h4>
                    <p className="text-white/70 text-sm arabic-font">94% من الأهداف مُحققة</p>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 gradient-cake rounded-full flex items-center justify-center mx-auto mb-4">
                      <Zap className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-white font-bold arabic-font mb-2">الكفاءة العالية</h4>
                    <p className="text-white/70 text-sm arabic-font">تحسن 15% في الإنتاجية</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeTab === 'intelligence' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <BusinessIntelligence />
            </motion.div>
          )}

          {activeTab === 'reports' && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <ReportingSystem />
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
