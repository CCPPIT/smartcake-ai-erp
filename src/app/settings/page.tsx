'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Settings,
  User,
  Shield,
  Bell,
  Palette,
  Globe,
  Database,
  Download,
  Upload,
  Save,
  RotateCcw,
  Key,
  Mail,
  Phone,
  MapPin,
  Building,
  CreditCard,
  Printer,
  Wifi,
  Monitor,
  Smartphone,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

export default function SettingsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [settings, setSettings] = useState({
    general: {
      companyName: 'SmartCake AI',
      companyEmail: 'info@smartcake.ai',
      companyPhone: '+970-59-123-4567',
      companyAddress: 'رام الله - فلسطين',
      currency: 'ILS',
      language: 'ar',
      timezone: 'Asia/Jerusalem'
    },
    notifications: {
      emailNotifications: true,
      smsNotifications: false,
      pushNotifications: true,
      lowStockAlerts: true,
      orderAlerts: true,
      systemAlerts: true
    },
    security: {
      twoFactorAuth: false,
      sessionTimeout: 30,
      passwordPolicy: 'strong',
      autoLogout: true,
      loginAttempts: 5
    },
    appearance: {
      theme: 'dark',
      accentColor: 'tiktok',
      animations: true,
      reducedMotion: false,
      fontSize: 'medium'
    },
    backup: {
      autoBackup: true,
      backupFrequency: 'daily',
      retentionDays: 30,
      includeMedia: true
    }
  });

  const tabs = [
    {
      id: 'general',
      title: 'عام',
      icon: Settings,
      gradient: 'gradient-tiktok'
    },
    {
      id: 'notifications',
      title: 'الإشعارات',
      icon: Bell,
      gradient: 'gradient-instagram'
    },
    {
      id: 'security',
      title: 'الأمان',
      icon: Shield,
      gradient: 'gradient-cake'
    },
    {
      id: 'appearance',
      title: 'المظهر',
      icon: Palette,
      gradient: 'gradient-sunset'
    },
    {
      id: 'backup',
      title: 'النسخ الاحتياطي',
      icon: Database,
      gradient: 'gradient-ocean'
    }
  ];

  const handleSettingChange = (category: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const handleSaveSettings = () => {
    // In a real app, this would save to backend
    console.log('Saving settings:', settings);
    // Show success message
  };

  const handleResetSettings = () => {
    // Reset to defaults
    console.log('Resetting settings to defaults');
  };

  const handleExportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'smartcake-settings.json';
    link.click();
  };

  const handleImportSettings = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target?.result as string);
          setSettings(imported);
        } catch (error) {
          console.error('Error importing settings:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white arabic-font rtl">الإعدادات العامة</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-white/80 arabic-font rtl mb-2">اسم الشركة</label>
          <input
            type="text"
            value={settings.general.companyName}
            onChange={(e) => handleSettingChange('general', 'companyName', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
            dir="rtl"
          />
        </div>
        <div>
          <label className="block text-white/80 arabic-font rtl mb-2">البريد الإلكتروني</label>
          <input
            type="email"
            value={settings.general.companyEmail}
            onChange={(e) => handleSettingChange('general', 'companyEmail', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
            dir="ltr"
          />
        </div>
        <div>
          <label className="block text-white/80 arabic-font rtl mb-2">رقم الهاتف</label>
          <input
            type="tel"
            value={settings.general.companyPhone}
            onChange={(e) => handleSettingChange('general', 'companyPhone', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
            dir="ltr"
          />
        </div>
        <div>
          <label className="block text-white/80 arabic-font rtl mb-2">العنوان</label>
          <input
            type="text"
            value={settings.general.companyAddress}
            onChange={(e) => handleSettingChange('general', 'companyAddress', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
            dir="rtl"
          />
        </div>
        <div>
          <label className="block text-white/80 arabic-font rtl mb-2">العملة</label>
          <select
            value={settings.general.currency}
            onChange={(e) => handleSettingChange('general', 'currency', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
          >
            <option value="ILS">شيكل إسرائيلي (₪)</option>
            <option value="USD">دولار أمريكي ($)</option>
            <option value="EUR">يورو (€)</option>
            <option value="JOD">دينار أردني (JD)</option>
          </select>
        </div>
        <div>
          <label className="block text-white/80 arabic-font rtl mb-2">المنطقة الزمنية</label>
          <select
            value={settings.general.timezone}
            onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
          >
            <option value="Asia/Jerusalem">القدس</option>
            <option value="Asia/Amman">عمان</option>
            <option value="Asia/Dubai">دبي</option>
            <option value="Asia/Riyadh">الرياض</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white arabic-font rtl">إعدادات الإشعارات</h3>
      <div className="space-y-4">
        {[
          { key: 'emailNotifications', label: 'إشعارات البريد الإلكتروني', icon: Mail },
          { key: 'smsNotifications', label: 'إشعارات الرسائل النصية', icon: Phone },
          { key: 'pushNotifications', label: 'الإشعارات المنبثقة', icon: Monitor },
          { key: 'lowStockAlerts', label: 'تنبيهات المخزون المنخفض', icon: AlertTriangle },
          { key: 'orderAlerts', label: 'تنبيهات الطلبات الجديدة', icon: Bell },
          { key: 'systemAlerts', label: 'تنبيهات النظام', icon: Settings }
        ].map((item) => (
          <div key={item.key} className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
            <div className="flex items-center space-x-3 rtl:space-x-reverse">
              <item.icon className="w-5 h-5 text-white/80" />
              <span className="text-white arabic-font">{item.label}</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.notifications[item.key as keyof typeof settings.notifications] as boolean}
                onChange={(e) => handleSettingChange('notifications', item.key, e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
            </label>
          </div>
        ))}
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white arabic-font rtl">إعدادات الأمان</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
          <div className="flex items-center space-x-3 rtl:space-x-reverse">
            <Key className="w-5 h-5 text-white/80" />
            <span className="text-white arabic-font">المصادقة الثنائية</span>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.security.twoFactorAuth}
              onChange={(e) => handleSettingChange('security', 'twoFactorAuth', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
          </label>
        </div>

        <div className="p-4 bg-white/10 rounded-lg">
          <label className="block text-white/80 arabic-font rtl mb-2">مهلة انتهاء الجلسة (بالدقائق)</label>
          <input
            type="number"
            value={settings.security.sessionTimeout}
            onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
            min="5"
            max="480"
          />
        </div>

        <div className="p-4 bg-white/10 rounded-lg">
          <label className="block text-white/80 arabic-font rtl mb-2">سياسة كلمة المرور</label>
          <select
            value={settings.security.passwordPolicy}
            onChange={(e) => handleSettingChange('security', 'passwordPolicy', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
          >
            <option value="basic">أساسية (6 أحرف)</option>
            <option value="medium">متوسطة (8 أحرف + أرقام)</option>
            <option value="strong">قوية (10 أحرف + رموز)</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderAppearanceSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white arabic-font rtl">إعدادات المظهر</h3>
      <div className="space-y-4">
        <div className="p-4 bg-white/10 rounded-lg">
          <label className="block text-white/80 arabic-font rtl mb-2">السمة</label>
          <select
            value={settings.appearance.theme}
            onChange={(e) => handleSettingChange('appearance', 'theme', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
          >
            <option value="dark">داكن</option>
            <option value="light">فاتح</option>
            <option value="auto">تلقائي</option>
          </select>
        </div>

        <div className="p-4 bg-white/10 rounded-lg">
          <label className="block text-white/80 arabic-font rtl mb-2">اللون المميز</label>
          <div className="grid grid-cols-4 gap-3 mt-3">
            {['tiktok', 'instagram', 'cake', 'sunset'].map((color) => (
              <button
                key={color}
                onClick={() => handleSettingChange('appearance', 'accentColor', color)}
                className={`w-full h-12 gradient-${color} rounded-lg border-2 ${
                  settings.appearance.accentColor === color ? 'border-white' : 'border-transparent'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
          <span className="text-white arabic-font">تفعيل الرسوم المتحركة</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.appearance.animations}
              onChange={(e) => handleSettingChange('appearance', 'animations', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderBackupSettings = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-bold text-white arabic-font rtl">إعدادات النسخ الاحتياطي</h3>
      <div className="space-y-4">
        <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
          <span className="text-white arabic-font">النسخ الاحتياطي التلقائي</span>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.backup.autoBackup}
              onChange={(e) => handleSettingChange('backup', 'autoBackup', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-white/20 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-500"></div>
          </label>
        </div>

        <div className="p-4 bg-white/10 rounded-lg">
          <label className="block text-white/80 arabic-font rtl mb-2">تكرار النسخ الاحتياطي</label>
          <select
            value={settings.backup.backupFrequency}
            onChange={(e) => handleSettingChange('backup', 'backupFrequency', e.target.value)}
            className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
          >
            <option value="hourly">كل ساعة</option>
            <option value="daily">يومياً</option>
            <option value="weekly">أسبوعياً</option>
            <option value="monthly">شهرياً</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.button
            onClick={handleExportSettings}
            className="flex items-center justify-center space-x-2 rtl:space-x-reverse p-4 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg text-white transition-colors"
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-5 h-5" />
            <span className="arabic-font">تصدير الإعدادات</span>
          </motion.button>

          <motion.label
            className="flex items-center justify-center space-x-2 rtl:space-x-reverse p-4 bg-green-500/20 hover:bg-green-500/30 rounded-lg text-white transition-colors cursor-pointer"
            whileTap={{ scale: 0.95 }}
          >
            <Upload className="w-5 h-5" />
            <span className="arabic-font">استيراد الإعدادات</span>
            <input
              type="file"
              accept=".json"
              onChange={handleImportSettings}
              className="hidden"
            />
          </motion.label>
        </div>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return renderGeneralSettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'security':
        return renderSecuritySettings();
      case 'appearance':
        return renderAppearanceSettings();
      case 'backup':
        return renderBackupSettings();
      default:
        return renderGeneralSettings();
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
          <div className="flex items-center justify-between mb-6">
            <div className="rtl">
              <h1 className="text-3xl font-bold text-white arabic-font">⚙️ إعدادات النظام</h1>
              <p className="text-white/80 mt-1 arabic-font">تخصيص وإدارة إعدادات النظام</p>
            </div>
            <div className="flex space-x-3 rtl:space-x-reverse">
              <motion.button
                onClick={handleSaveSettings}
                className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-green-500/20 hover:bg-green-500/30 rounded-lg text-white transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                <Save className="w-4 h-4" />
                <span className="arabic-font">حفظ</span>
              </motion.button>
              <motion.button
                onClick={handleResetSettings}
                className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-white transition-colors"
                whileTap={{ scale: 0.95 }}
              >
                <RotateCcw className="w-4 h-4" />
                <span className="arabic-font">إعادة تعيين</span>
              </motion.button>
            </div>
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
