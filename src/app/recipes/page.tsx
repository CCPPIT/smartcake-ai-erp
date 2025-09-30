'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChefHat,
  Plus,
  Search,
  Filter,
  Clock,
  Users,
  DollarSign,
  Heart,
  Star,
  Edit,
  Trash2,
  Eye,
  Bookmark
} from 'lucide-react';
import MobileSidebar from '@/components/MobileSidebar';
import MobileTabBar from '@/components/MobileTabBar';

const recipes = [
  {
    id: 1,
    name: 'كيك الشوكولاتة الفاخر',
    category: 'كيك',
    prepTime: '45 دقيقة',
    difficulty: 'متوسط',
    servings: 8,
    cost: '₪25.50',
    rating: 4.8,
    likes: 234,
    image: '🍰',
    gradient: 'gradient-instagram',
    ingredients: ['دقيق', 'شوكولاتة', 'بيض', 'زبدة']
  },
  {
    id: 2,
    name: 'كب كيك الفانيليا',
    category: 'كب كيك',
    prepTime: '30 دقيقة',
    difficulty: 'سهل',
    servings: 12,
    cost: '₪18.00',
    rating: 4.6,
    likes: 189,
    image: '🧁',
    gradient: 'gradient-cake',
    ingredients: ['دقيق', 'فانيليا', 'بيض', 'سكر']
  },
  {
    id: 3,
    name: 'تشيز كيك الفراولة',
    category: 'تشيز كيك',
    prepTime: '60 دقيقة',
    difficulty: 'صعب',
    servings: 10,
    cost: '₪32.75',
    rating: 4.9,
    likes: 312,
    image: '🍓',
    gradient: 'gradient-sunset',
    ingredients: ['جبن كريمي', 'فراولة', 'بسكويت', 'كريمة']
  },
  {
    id: 4,
    name: 'دونات محشوة بالكريمة',
    category: 'دونات',
    prepTime: '50 دقيقة',
    difficulty: 'متوسط',
    servings: 6,
    cost: '₪22.25',
    rating: 4.7,
    likes: 156,
    image: '🍩',
    gradient: 'gradient-purple',
    ingredients: ['دقيق', 'خميرة', 'كريمة', 'زيت']
  }
];

const categories = ['الكل', 'كيك', 'كب كيك', 'تشيز كيك', 'دونات', 'كوكيز'];

export default function RecipesPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('الكل');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredRecipes = recipes.filter(recipe => {
    const matchesCategory = selectedCategory === 'الكل' || recipe.category === selectedCategory;
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen mobile-gradient overflow-hidden">
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 gradient-tiktok rounded-full opacity-10 animate-float"></div>
        <div className="absolute bottom-20 left-10 w-80 h-80 gradient-cake rounded-full opacity-10 animate-float" style={{ animationDelay: '1.5s' }}></div>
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
                <ChefHat className="w-8 h-8 mr-3 ml-0" />
                إدارة الوصفات
              </h1>
              <p className="text-white/80 mt-1 arabic-font">إدارة وصفات المخبوزات والحلويات</p>
            </div>
            <motion.button
              className="px-6 py-3 gradient-tiktok rounded-xl text-white font-bold flex items-center arabic-font"
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
            >
              <Plus className="w-5 h-5 ml-2" />
              وصفة جديدة
            </motion.button>
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 w-5 h-5" />
              <input
                type="text"
                placeholder="البحث في الوصفات..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-12 py-3 glass rounded-xl text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 arabic-font rtl"
              />
            </div>
            <button className="px-6 py-3 glass rounded-xl text-white flex items-center arabic-font">
              <Filter className="w-5 h-5 ml-2" />
              تصفية
            </button>
          </div>

          {/* Categories */}
          <div className="flex overflow-x-auto gap-3 mb-6 pb-2">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full whitespace-nowrap transition-all arabic-font ${
                  selectedCategory === category
                    ? 'gradient-main text-white'
                    : 'glass text-white/80 hover:text-white'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Recipes Grid */}
        <div className="px-6">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            layout
          >
            <AnimatePresence>
              {filteredRecipes.map((recipe, index) => (
                <motion.div
                  key={recipe.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl overflow-hidden hover:bg-white/20 transition-all cursor-pointer group"
                  whileHover={{ y: -5, scale: 1.02 }}
                >
                  {/* Recipe Header */}
                  <div className={`h-32 ${recipe.gradient} relative flex items-center justify-center`}>
                    <div className="text-6xl opacity-80">{recipe.image}</div>
                    <div className="absolute top-3 right-3 flex gap-2">
                      <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <Heart className="w-4 h-4 text-white" />
                      </button>
                      <button className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                        <Bookmark className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    <div className="absolute bottom-3 left-3 flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-white text-sm font-bold">{recipe.rating}</span>
                    </div>
                  </div>

                  {/* Recipe Content */}
                  <div className="p-4">
                    <div className="rtl mb-3">
                      <h3 className="text-white text-lg font-bold arabic-font">{recipe.name}</h3>
                      <p className="text-white/60 text-sm arabic-font">{recipe.category}</p>
                    </div>

                    {/* Recipe Stats */}
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-white/60" />
                        <span className="text-white/80 text-sm arabic-font">{recipe.prepTime}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-white/60" />
                        <span className="text-white/80 text-sm arabic-font">{recipe.servings} حصص</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-white/60" />
                        <span className="text-white/80 text-sm arabic-font">{recipe.cost}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Heart className="w-4 h-4 text-red-400" />
                        <span className="text-white/80 text-sm arabic-font">{recipe.likes}</span>
                      </div>
                    </div>

                    {/* Difficulty Badge */}
                    <div className="mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold arabic-font ${
                        recipe.difficulty === 'سهل' ? 'bg-green-500/20 text-green-400' :
                        recipe.difficulty === 'متوسط' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {recipe.difficulty}
                      </span>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <button className="flex-1 py-2 bg-white/10 rounded-lg text-white text-sm font-medium hover:bg-white/20 transition-all flex items-center justify-center arabic-font">
                        <Eye className="w-4 h-4 ml-1" />
                        عرض
                      </button>
                      <button className="px-3 py-2 bg-white/10 rounded-lg text-white hover:bg-white/20 transition-all">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="px-3 py-2 bg-red-500/20 rounded-lg text-red-400 hover:bg-red-500/30 transition-all">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredRecipes.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <ChefHat className="w-20 h-20 text-white/40 mx-auto mb-4" />
              <h3 className="text-xl text-white/80 mb-2 arabic-font">لا توجد وصفات</h3>
              <p className="text-white/60 arabic-font">لم يتم العثور على وصفات تطابق بحثك</p>
            </motion.div>
          )}
        </div>
      </div>

      {/* Mobile Tab Bar */}
      <MobileTabBar />
    </div>
  );
}
