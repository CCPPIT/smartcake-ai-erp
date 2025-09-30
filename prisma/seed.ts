import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Create Users (without password hashing for now)
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@smartcake.ai' },
    update: {},
    create: {
      email: 'admin@smartcake.ai',
      name: 'أحمد محمود',
      phone: '+970-59-123-4567',
      role: 'ADMIN',
      status: 'ACTIVE',
      password: 'password123', // In production, this should be hashed
      department: 'الإدارة',
      lastLogin: new Date(),
    },
  })

  const managerUser = await prisma.user.upsert({
    where: { email: 'manager@smartcake.ai' },
    update: {},
    create: {
      email: 'manager@smartcake.ai',
      name: 'فاطمة أحمد',
      phone: '+970-59-234-5678',
      role: 'MANAGER',
      status: 'ACTIVE',
      password: 'password123', // In production, this should be hashed
      department: 'الإنتاج',
      lastLogin: new Date(),
    },
  })

  console.log('✅ Users created')

  // Create System Settings
  const settings = [
    { key: 'company_name', value: 'SmartCake AI', type: 'string', description: 'اسم الشركة', isPublic: true },
    { key: 'company_email', value: 'info@smartcake.ai', type: 'string', description: 'البريد الإلكتروني للشركة', isPublic: true },
    { key: 'company_phone', value: '+970-59-123-4567', type: 'string', description: 'هاتف الشركة', isPublic: true },
    { key: 'default_currency', value: 'ILS', type: 'string', description: 'العملة الافتراضية', isPublic: true },
    { key: 'tax_rate', value: '0.16', type: 'number', description: 'معدل الضريبة', isPublic: false },
    { key: 'low_stock_threshold', value: '10', type: 'number', description: 'حد تنبيه المخزون المنخفض', isPublic: false },
  ]

  for (const setting of settings) {
    await prisma.systemSetting.upsert({
      where: { key: setting.key },
      update: { updatedAt: new Date() },
      create: { ...setting, updatedAt: new Date() },
    })
  }

  console.log('✅ System settings created')

  // Create Chart of Accounts
  const accounts = [
    { name: 'النقدية', type: 'ASSET', category: 'أصول متداولة', balance: 50000 },
    { name: 'البنك', type: 'ASSET', category: 'أصول متداولة', balance: 100000 },
    { name: 'المخزون', type: 'ASSET', category: 'أصول متداولة', balance: 25000 },
    { name: 'المعدات', type: 'ASSET', category: 'أصول ثابتة', balance: 75000 },
    { name: 'الحسابات الدائنة', type: 'LIABILITY', category: 'خصوم متداولة', balance: 15000 },
    { name: 'رأس المال', type: 'EQUITY', category: 'حقوق الملكية', balance: 200000 },
    { name: 'مبيعات الكيك', type: 'REVENUE', category: 'إيرادات المبيعات', balance: 0 },
    { name: 'مبيعات المخبوزات', type: 'REVENUE', category: 'إيرادات المبيعات', balance: 0 },
    { name: 'تكلفة المواد الخام', type: 'EXPENSE', category: 'تكلفة البضاعة المباعة', balance: 0 },
    { name: 'مصاريف التشغيل', type: 'EXPENSE', category: 'مصاريف تشغيلية', balance: 0 },
  ] as const

  for (const account of accounts) {
    await prisma.account.upsert({
      where: { name: account.name },
      update: {},
      create: account,
    })
  }

  console.log('✅ Chart of accounts created')

  // Create Ingredients
  const ingredients = [
    {
      name: 'دقيق القمح الفاخر',
      category: 'دقيق',
      unit: 'كيلو',
      costPerUnit: 3.5,
      supplier: 'مطاحن الشرق',
      minStock: 200,
      maxStock: 500,
      currentStock: 150,
      status: 'LOW_STOCK',
      expiryDate: new Date('2024-12-15'),
    },
    {
      name: 'زبدة طبيعية فرنسية',
      category: 'دهون',
      unit: 'كيلو',
      costPerUnit: 12.5,
      supplier: 'الزبدة الذهبية',
      minStock: 30,
      maxStock: 100,
      currentStock: 45,
      status: 'AVAILABLE',
      expiryDate: new Date('2024-10-20'),
    },
    {
      name: 'سكر أبيض ناعم',
      category: 'محليات',
      unit: 'كيلو',
      costPerUnit: 2.8,
      supplier: 'مصنع السكر الأهلي',
      minStock: 100,
      maxStock: 300,
      currentStock: 180,
      status: 'AVAILABLE',
      expiryDate: new Date('2025-06-30'),
    },
    {
      name: 'بيض طازج',
      category: 'بروتينات',
      unit: 'حبة',
      costPerUnit: 0.5,
      supplier: 'مزرعة الدجاج السعيد',
      minStock: 200,
      maxStock: 500,
      currentStock: 150,
      status: 'LOW_STOCK',
      expiryDate: new Date('2024-07-25'),
    },
    {
      name: 'فانيليا طبيعية',
      category: 'نكهات',
      unit: 'ملل',
      costPerUnit: 0.15,
      supplier: 'النكهات العالمية',
      minStock: 500,
      maxStock: 1000,
      currentStock: 750,
      status: 'AVAILABLE',
      expiryDate: new Date('2025-12-31'),
    },
    {
      name: 'كاكاو خام',
      category: 'نكهات',
      unit: 'كيلو',
      costPerUnit: 8.2,
      supplier: 'شوكولاتة الشرق',
      minStock: 20,
      maxStock: 80,
      currentStock: 35,
      status: 'AVAILABLE',
      expiryDate: new Date('2025-03-15'),
    },
  ] as const

  for (const ingredient of ingredients) {
    await prisma.ingredient.create({
      data: ingredient,
    })
  }

  console.log('✅ Ingredients created')

  // Create Products
  const products = [
    {
      name: 'كيك الشوكولاتة الفاخر',
      category: 'كيك',
      price: 45.0,
      cost: 25.5,
      description: 'كيك شوكولاتة فاخر بطبقات متعددة',
      status: 'AVAILABLE',
    },
    {
      name: 'كب كيك الفانيليا',
      category: 'كب كيك',
      price: 18.0,
      cost: 12.0,
      description: 'كب كيك الفانيليا الطازج بالكريمة',
      status: 'AVAILABLE',
    },
    {
      name: 'كيك الفراولة',
      category: 'كيك',
      price: 38.0,
      cost: 22.0,
      description: 'كيك الفراولة الطازج مع الكريمة',
      status: 'AVAILABLE',
    },
    {
      name: 'دونات محشوة',
      category: 'دونات',
      price: 12.0,
      cost: 8.0,
      description: 'دونات محشوة بالجام والشوكولاتة',
      status: 'AVAILABLE',
    },
  ] as const

  for (const product of products) {
    await prisma.product.create({
      data: product,
    })
  }

  console.log('✅ Products created')

  // Create Customers
  const customers = [
    {
      name: 'مطعم الملكة',
      email: 'orders@queen-restaurant.com',
      phone: '+970-59-111-2222',
      address: 'رام الله - المنارة',
      city: 'رام الله',
      status: 'ACTIVE',
    },
    {
      name: 'مقهى النجمة',
      email: 'info@star-cafe.com',
      phone: '+970-59-333-4444',
      address: 'نابلس - وسط البلد',
      city: 'نابلس',
      status: 'ACTIVE',
    },
    {
      name: 'حفلات الأحلام',
      email: 'events@dreams-events.com',
      phone: '+970-59-555-6666',
      address: 'الخليل - الدوار',
      city: 'الخليل',
      status: 'ACTIVE',
    },
  ] as const

  for (const customer of customers) {
    await prisma.customer.create({
      data: customer,
    })
  }

  console.log('✅ Customers created')

  // Create Recipes
  const chocolateCakeRecipe = await prisma.recipe.create({
    data: {
      name: 'كيك الشوكولاتة الفاخر',
      description: 'وصفة كيك الشوكولاتة الشهية بطبقات متعددة',
      category: 'كيك',
      prepTime: 30,
      cookTime: 45,
      servings: 8,
      difficulty: 'MEDIUM',
      cost: 25.5,
      instructions: [
        'اخلطي الدقيق مع الكاكاو والسكر في وعاء كبير',
        'أضيفي البيض والزبدة المذابة واخلطي جيداً',
        'اسكبي الخليط في صينية مدهونة بالزبدة',
        'اخبزي في فرن محمى على 180 درجة لمدة 45 دقيقة',
        'اتركي الكيك يبرد ثم قدميه'
      ],
      rating: 4.8,
      likes: 234,
      status: 'ACTIVE',
      createdBy: adminUser.id,
    },
  })

  console.log('✅ Recipes created')

  // Create some sample analytics data
  const today = new Date()
  const analyticsData = [
    { metric: 'daily_sales', value: 1250.0, date: today, category: 'sales' },
    { metric: 'daily_orders', value: 15, date: today, category: 'orders' },
    { metric: 'production_efficiency', value: 87.5, date: today, category: 'production' },
    { metric: 'customer_satisfaction', value: 4.6, date: today, category: 'customers' },
  ]

  for (const data of analyticsData) {
    await prisma.analytics.create({
      data: data,
    })
  }

  console.log('✅ Analytics data created')

  console.log('🎉 Database seeding completed successfully!')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
