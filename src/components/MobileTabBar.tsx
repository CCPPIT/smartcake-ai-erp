'use client';

import { motion } from 'framer-motion';
import {
  Home,
  ChefHat,
  ShoppingCart,
  BarChart3,
  Plus,
  Package,
  Bell,
  Brain
} from 'lucide-react';
import { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';

interface TabItem {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  isSpecial?: boolean;
}

const tabItems: TabItem[] = [
  { icon: Home, label: 'الرئيسية', href: '/' },
  { icon: ChefHat, label: 'الوصفات', href: '/recipes' },
  { icon: Plus, label: 'إضافة', href: '/add', isSpecial: true },
  { icon: ShoppingCart, label: 'الطلبات', href: '/orders' },
  { icon: Brain, label: 'التحليلات', href: '/analytics' },
];

export default function MobileTabBar() {
  const router = useRouter();
  const pathname = usePathname();

  const handleTabClick = (href: string) => {
    if (href !== '/add') {
      router.push(href);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden">
      {/* Glass Background */}
      <div className="glass-dark backdrop-blur-xl border-t border-white/10">
        <div className="flex items-center justify-around px-2 py-3">
          {tabItems.map((item, index) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <motion.button
                key={item.href}
                onClick={() => handleTabClick(item.href)}
                className={`relative flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
                  item.isSpecial ? 'px-4' : 'px-3'
                }`}
                whileTap={{ scale: 0.95 }}
                whileHover={{ scale: 1.05 }}
              >
                {/* Special Button (Plus) */}
                {item.isSpecial ? (
                  <motion.div
                    className="w-14 h-14 gradient-tiktok rounded-full flex items-center justify-center shadow-lg animate-pulse-glow"
                    animate={{
                      scale: isActive ? 1.1 : 1,
                      rotate: isActive ? 180 : 0
                    }}
                    transition={{ type: 'spring', damping: 15 }}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </motion.div>
                ) : (
                  <>
                    {/* Regular Tab */}
                    <motion.div
                      className={`relative p-3 rounded-xl transition-all ${
                        isActive ? 'bg-white/20' : 'hover:bg-white/10'
                      }`}
                      animate={{ scale: isActive ? 1.1 : 1 }}
                      transition={{ type: 'spring', damping: 20 }}
                    >
                      {/* Active Background */}
                      {isActive && (
                        <motion.div
                          className="absolute inset-0 gradient-main rounded-xl opacity-80"
                          layoutId="activeTab"
                          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        />
                      )}

                      <Icon className={`w-6 h-6 relative z-10 transition-colors ${
                        isActive ? 'text-white' : 'text-gray-400'
                      }`} />

                      {/* Active Indicator */}
                      {isActive && (
                        <motion.div
                          className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.1 }}
                        />
                      )}
                    </motion.div>

                    {/* Label */}
                    <motion.span
                      className={`text-xs mt-1 transition-all arabic-font ${
                        isActive ? 'text-white font-semibold' : 'text-gray-400'
                      }`}
                      animate={{
                        y: isActive ? -2 : 0,
                        opacity: isActive ? 1 : 0.7
                      }}
                    >
                      {item.label}
                    </motion.span>
                  </>
                )}

                {/* Notification Badge for specific tabs */}
                {(item.href === '/orders' || item.href === '/analytics') && (
                  <motion.div
                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <span className="text-white text-xs font-bold">
                      {item.href === '/orders' ? '5' : '2'}
                    </span>
                  </motion.div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Safe Area for iPhones */}
        <div className="h-safe-area-inset-bottom bg-transparent"></div>
      </div>

      {/* Floating Action Button Alternative */}
      <motion.div
        className="absolute -top-8 left-1/2 transform -translate-x-1/2"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <div className="w-16 h-16 gradient-instagram rounded-full flex items-center justify-center shadow-2xl border-4 border-white/20">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          >
            <ChefHat className="w-8 h-8 text-white" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

{/* CSS for safe area (add to globals.css if needed) */}
const safeAreaStyles = `
  .h-safe-area-inset-bottom {
    height: env(safe-area-inset-bottom);
  }
`;
