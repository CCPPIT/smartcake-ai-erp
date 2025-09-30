'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Shield,
  User,
  Mail,
  Phone,
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Crown,
  Key,
  Eye,
  EyeOff,
  UserPlus,
  UserX,
  Settings,
  Award,
  Target
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'admin' | 'manager' | 'operator' | 'viewer';
  status: 'active' | 'inactive' | 'suspended';
  lastLogin: string;
  joinDate: string;
  department: string;
  permissions: string[];
  avatar?: string;
}

export default function UsersPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserData | null>(null);

  const [users, setUsers] = useState<UserData[]>([
    {
      id: '1',
      name: 'أحمد محمود',
      email: 'ahmed@smartcake.ai',
      phone: '+970-59-123-4567',
      role: 'admin',
      status: 'active',
      lastLogin: '2024-07-15T10:30:00',
      joinDate: '2024-01-15',
      department: 'الإدارة',
      permissions: ['all']
    },
    {
      id: '2',
      name: 'فاطمة أحمد',
      email: 'fatima@smartcake.ai',
      phone: '+970-59-234-5678',
      role: 'manager',
      status: 'active',
      lastLogin: '2024-07-15T09:15:00',
      joinDate: '2024-02-01',
      department: 'الإنتاج',
      permissions: ['production', 'inventory', 'orders']
    },
    {
      id: '3',
      name: 'محمد علي',
      email: 'mohammed@smartcake.ai',
      phone: '+970-59-345-6789',
      role: 'operator',
      status: 'active',
      lastLogin: '2024-07-14T16:45:00',
      joinDate: '2024-03-10',
      department: 'المبيعات',
      permissions: ['sales', 'orders']
    },
    {
      id: '4',
      name: 'سارة خالد',
      email: 'sara@smartcake.ai',
      phone: '+970-59-456-7890',
      role: 'operator',
      status: 'inactive',
      lastLogin: '2024-07-10T14:20:00',
      joinDate: '2024-04-05',
      department: 'المحاسبة',
      permissions: ['accounting', 'reports']
    },
    {
      id: '5',
      name: 'عمر حسن',
      email: 'omar@smartcake.ai',
      phone: '+970-59-567-8901',
      role: 'viewer',
      status: 'suspended',
      lastLogin: '2024-07-08T11:10:00',
      joinDate: '2024-05-20',
      department: 'المخزون',
      permissions: ['inventory_read']
    }
  ]);

  const roles = [
    { value: 'admin', label: 'مدير عام', color: 'text-red-400', icon: Crown },
    { value: 'manager', label: 'مدير قسم', color: 'text-blue-400', icon: Shield },
    { value: 'operator', label: 'موظف', color: 'text-green-400', icon: User },
    { value: 'viewer', label: 'مراقب', color: 'text-gray-400', icon: Eye }
  ];

  const statuses = [
    { value: 'active', label: 'نشط', color: 'text-green-400', bgColor: 'bg-green-500/20' },
    { value: 'inactive', label: 'غير نشط', color: 'text-yellow-400', bgColor: 'bg-yellow-500/20' },
    { value: 'suspended', label: 'معلق', color: 'text-red-400', bgColor: 'bg-red-500/20' }
  ];

  const departments = ['الإدارة', 'الإنتاج', 'المبيعات', 'المحاسبة', 'المخزون', 'التسويق'];

  const permissions = [
    { id: 'all', label: 'جميع الصلاحيات', description: 'إدارة كاملة للنظام' },
    { id: 'production', label: 'الإنتاج', description: 'إدارة عمليات الإنتاج' },
    { id: 'inventory', label: 'المخزون', description: 'إدارة المخزون والمواد' },
    { id: 'orders', label: 'الطلبات', description: 'إدارة الطلبات والعملاء' },
    { id: 'sales', label: 'المبيعات', description: 'إدارة المبيعات والتسويق' },
    { id: 'accounting', label: 'المحاسبة', description: 'إدارة الحسابات والمالية' },
    { id: 'reports', label: 'التقارير', description: 'عرض وإنشاء التقارير' },
    { id: 'inventory_read', label: 'عرض المخزون', description: 'عرض المخزون فقط' }
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = selectedRole === 'all' || user.role === selectedRole;
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const getRoleInfo = (role: string) => {
    return roles.find(r => r.value === role) || roles[2];
  };

  const getStatusInfo = (status: string) => {
    return statuses.find(s => s.value === status) || statuses[1];
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ar-PS', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatLastLogin = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'منذ أقل من ساعة';
    if (diffInHours < 24) return `منذ ${diffInHours} ساعة`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `منذ ${diffInDays} يوم`;
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(prev => prev.filter(user => user.id !== userId));
  };

  const handleEditUser = (user: UserData) => {
    setSelectedUser(user);
    setShowEditModal(true);
  };

  const handleStatusToggle = (userId: string) => {
    setUsers(prev => prev.map(user =>
      user.id === userId
        ? { ...user, status: user.status === 'active' ? 'inactive' : 'active' as const }
        : user
    ));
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
              <h1 className="text-3xl font-bold text-white arabic-font">👥 إدارة المستخدمين</h1>
              <p className="text-white/80 mt-1 arabic-font">إدارة حسابات المستخدمين والصلاحيات</p>
            </div>
            <motion.button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-2 rtl:space-x-reverse px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white hover:shadow-lg transition-all"
              whileTap={{ scale: 0.95 }}
            >
              <Plus className="w-5 h-5" />
              <span className="arabic-font">إضافة مستخدم</span>
            </motion.button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            {[
              {
                title: 'إجمالي المستخدمين',
                value: users.length.toString(),
                icon: Users,
                gradient: 'gradient-tiktok'
              },
              {
                title: 'المستخدمين النشطين',
                value: users.filter(u => u.status === 'active').length.toString(),
                icon: CheckCircle,
                gradient: 'gradient-instagram'
              },
              {
                title: 'المديرين',
                value: users.filter(u => u.role === 'admin' || u.role === 'manager').length.toString(),
                icon: Crown,
                gradient: 'gradient-cake'
              },
              {
                title: 'المعلقين',
                value: users.filter(u => u.status === 'suspended').length.toString(),
                icon: XCircle,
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

          {/* Filters */}
          <div className="glass rounded-xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
                <input
                  type="text"
                  placeholder="البحث عن مستخدم..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white/10 rounded-lg text-white placeholder-white/60 border border-white/20 focus:border-white/40 outline-none"
                  dir="rtl"
                />
              </div>

              {/* Role Filter */}
              <select
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
              >
                <option value="all">جميع الأدوار</option>
                {roles.map(role => (
                  <option key={role.value} value={role.value}>{role.label}</option>
                ))}
              </select>

              {/* Status Filter */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full p-3 bg-white/10 rounded-lg text-white border border-white/20 focus:border-white/40 outline-none"
              >
                <option value="all">جميع الحالات</option>
                {statuses.map(status => (
                  <option key={status.value} value={status.value}>{status.label}</option>
                ))}
              </select>

              {/* Actions */}
              <div className="flex space-x-2 rtl:space-x-reverse">
                <motion.button
                  className="flex-1 flex items-center justify-center space-x-2 rtl:space-x-reverse p-3 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
                  whileTap={{ scale: 0.95 }}
                >
                  <Filter className="w-4 h-4" />
                  <span className="arabic-font text-sm">فلترة</span>
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Users List */}
        <div className="px-6">
          <div className="glass rounded-xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-white/10">
                  <tr>
                    <th className="text-right p-4 text-white arabic-font">المستخدم</th>
                    <th className="text-right p-4 text-white arabic-font">الدور</th>
                    <th className="text-right p-4 text-white arabic-font">القسم</th>
                    <th className="text-right p-4 text-white arabic-font">الحالة</th>
                    <th className="text-right p-4 text-white arabic-font">آخر دخول</th>
                    <th className="text-right p-4 text-white arabic-font">الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, index) => {
                    const roleInfo = getRoleInfo(user.role);
                    const statusInfo = getStatusInfo(user.status);

                    return (
                      <motion.tr
                        key={user.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border-b border-white/10 hover:bg-white/5 transition-colors"
                      >
                        <td className="p-4">
                          <div className="flex items-center space-x-3 rtl:space-x-reverse">
                            <div className="w-10 h-10 gradient-instagram rounded-full flex items-center justify-center">
                              <User className="w-5 h-5 text-white" />
                            </div>
                            <div className="rtl">
                              <div className="text-white font-medium arabic-font">{user.name}</div>
                              <div className="text-white/60 text-sm">{user.email}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className={`flex items-center space-x-2 rtl:space-x-reverse ${roleInfo.color}`}>
                            <roleInfo.icon className="w-4 h-4" />
                            <span className="arabic-font text-sm">{roleInfo.label}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="text-white/80 arabic-font">{user.department}</span>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs arabic-font ${statusInfo.bgColor} ${statusInfo.color}`}>
                            {statusInfo.label}
                          </span>
                        </td>
                        <td className="p-4">
                          <div className="text-white/60 text-sm arabic-font">
                            {formatLastLogin(user.lastLogin)}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center space-x-2 rtl:space-x-reverse">
                            <motion.button
                              onClick={() => handleEditUser(user)}
                              className="p-2 bg-blue-500/20 hover:bg-blue-500/30 rounded-lg text-blue-400 transition-colors"
                              whileTap={{ scale: 0.95 }}
                            >
                              <Edit className="w-4 h-4" />
                            </motion.button>
                            <motion.button
                              onClick={() => handleStatusToggle(user.id)}
                              className={`p-2 rounded-lg transition-colors ${
                                user.status === 'active'
                                  ? 'bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-400'
                                  : 'bg-green-500/20 hover:bg-green-500/30 text-green-400'
                              }`}
                              whileTap={{ scale: 0.95 }}
                            >
                              {user.status === 'active' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </motion.button>
                            <motion.button
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400 transition-colors"
                              whileTap={{ scale: 0.95 }}
                            >
                              <Trash2 className="w-4 h-4" />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
