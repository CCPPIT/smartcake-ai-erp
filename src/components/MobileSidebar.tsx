'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Home,
  ChefHat,
  Package,
  ShoppingCart,
  BarChart3,
  Settings,
  User,
  Bell,
  Cake,
  Factory,
  TrendingUp,
  Calculator,
  Brain
} from 'lucide-react';

interface MobileSidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

const menuItems = [
  { icon: Home, label: 'الرئيسية', href: '/', gradient: 'gradient-main' },
  { icon: Cake, label: 'الوصفات', href: '/recipes', gradient: 'gradient-cake' },
  { icon: Factory, label: 'الإنتاج', href: '/production', gradient: 'gradient-purple' },
  { icon: ShoppingCart, label: 'الطلبات', href: '/orders', gradient: 'gradient-instagram' },
  { icon: TrendingUp, label: 'المبيعات المتقدمة', href: '/sales', gradient: 'gradient-sunset' },
  { icon: Package, label: 'المخزون الذكي', href: '/inventory', gradient: 'gradient-ocean' },
  { icon: Calculator, label: 'المحاسبة', href: '/accounting', gradient: 'gradient-tiktok' },
  { icon: Brain, label: 'التحليلات المتقدمة', href: '/analytics', gradient: 'gradient-instagram' },
  { icon: Settings, label: 'الإعدادات', href: '/settings', gradient: 'gradient-main' },
];

export default function MobileSidebar({ isOpen, onToggle }: MobileSidebarProps) {
  const router = useRouter();

  const handleNavigation = (href: string) => {
    router.push(href);
    onToggle(); // Close sidebar after navigation
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 h-full w-80 z-50 md:hidden"
          >
            <div className="h-full gradient-main relative overflow-hidden">
              {/* Animated Background */}
              <div className="absolute inset-0 opacity-30">
                <div className="absolute top-20 -left-20 w-40 h-40 bg-white/20 rounded-full animate-float"></div>
                <div className="absolute bottom-20 -right-20 w-60 h-60 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
              </div>

              <div className="relative h-full flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-white/20">
                  <div className="flex items-center space-x-3 rtl:space-x-reverse">
                    <div className="w-12 h-12 gradient-cake rounded-xl flex items-center justify-center animate-pulse-glow">
                      <ChefHat className="w-6 h-6 text-white" />
                    </div>
                    <div className="rtl">
                      <h2 className="text-white text-xl font-bold arabic-font">SmartCake AI</h2>
                      <p className="text-white/80 text-sm arabic-font">نظام إدارة المخبوزات</p>
                    </div>
                  </div>
                  <button
                    onClick={onToggle}
                    className="p-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition-all"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* User Profile */}
                <div className="p-6 border-b border-white/20">
                  <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <div className="w-16 h-16 gradient-instagram rounded-full flex items-center justify-center">
                      <User className="w-8 h-8 text-white" />
                    </div>
                    <div className="rtl">
                      <h3 className="text-white text-lg font-semibold arabic-font">مدير المصنع</h3>
                      <p className="text-white/80 text-sm arabic-font">admin@smartcake.ai</p>
                      <div className="flex items-center mt-1">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                        <span className="text-green-400 text-xs arabic-font">متصل الآن</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Navigation Menu */}
                <div className="flex-1 p-4 space-y-2">
                  {menuItems.map((item, index) => (
                    <motion.button
                      key={item.href}
                      onClick={() => handleNavigation(item.href)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-4 rtl:space-x-reverse p-4 rounded-xl glass hover:bg-white/20 transition-all group w-full text-left rtl:text-right"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className={`w-10 h-10 ${item.gradient} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white text-base font-medium arabic-font rtl">{item.label}</span>
                    </motion.button>
                  ))}
                </div>

                {/* Notifications */}
                <div className="p-4 border-t border-white/20">
                  <div className="flex items-center justify-between p-4 rounded-xl glass">
                    <div className="flex items-center space-x-3 rtl:space-x-reverse">
                      <Bell className="w-5 h-5 text-white" />
                      <span className="text-white text-sm arabic-font rtl">الإشعارات</span>
                    </div>
                    <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">3</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Menu Button */}
      <button
        onClick={onToggle}
        className="fixed top-4 left-4 z-30 p-3 gradient-tiktok rounded-xl shadow-lg md:hidden animate-pulse-glow"
      >
        <Menu className="w-6 h-6 text-white" />
      </button>
    </>
  );
}
