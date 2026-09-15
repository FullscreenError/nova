export const productFormats = [
  {
    shape: 'powder',
    slug: 'powder-drinks',
    title: ['固体饮料', 'Powder Drinks', 'Порошковые напитки'],
    description: ['独立袋装、罐装及条包粉剂方案，覆盖运动营养、蛋白肽、益生菌与综合营养产品方向。', 'Powder formats for tubs, pouches and stick packs across sports nutrition, protein, probiotic and daily nutrition directions.', 'Порошковые продукты в банках, пакетах и стиках для спортивного, белкового, пробиотического и ежедневного питания.'],
  },
  {
    shape: 'tablet',
    slug: 'tablet-candy',
    title: ['压片糖果', 'Tablet Candy', 'Таблетки'],
    description: ['适用于维生素、矿物质及植物复合原料的便携片剂方向，可沟通片型、风味与包装。', 'Portable tablet formats for vitamin, mineral and botanical directions, with shape, flavor and packaging reviewed per project.', 'Портативные таблетки с витаминами, минералами и растительными компонентами. Форма, вкус и упаковка согласуются для проекта.'],
  },
  {
    shape: 'gummy',
    slug: 'functional-gummies',
    title: ['功能软糖', 'Functional Gummies', 'Функциональный мармелад'],
    description: ['兼顾食用体验与营养方向的软糖剂型，可围绕胶体体系、口味、造型及包装开展开发。', 'Gummy formats developed around the nutrition direction, gelling system, flavor, shape and packaging experience.', 'Мармеладные формы разрабатываются с учетом назначения, желирующей системы, вкуса, формы и упаковки.'],
  },
  {
    shape: 'softgel',
    slug: 'softgels',
    title: ['软胶囊', 'Softgels', 'Мягкие капсулы'],
    description: ['适用于油脂、脂溶性维生素及复合营养油的密封剂型，可沟通内容物与包装规格。', 'Sealed formats for oils, fat-soluble vitamins and nutrition blends, with fill and pack specifications reviewed per project.', 'Герметичные капсулы для масел, жирорастворимых витаминов и смесей. Наполнение и упаковка согласуются для проекта.'],
  },
  {
    shape: 'capsule',
    slug: 'hard-capsules',
    title: ['硬胶囊', 'Hard Capsules', 'Твердые капсулы'],
    description: ['适用于粉末及颗粒灌装的成熟剂型，可根据配方容量、胶囊材料与每日食用量规划规格。', 'A proven format for powders and granules, planned around formula volume, shell material and daily serving.', 'Проверенная форма для порошков и гранул с учетом объема состава, материала оболочки и суточной порции.'],
  },
]

export const productLanguages = ['en', 'zh', 'ru']
export const productPath = (index, language = 'en') => `${language === 'en' ? '' : `/${language}`}/products/${productFormats[index].slug}`

export function matchProductFormat(pathname) {
  for (const language of productLanguages) {
    const index = productFormats.findIndex((_, itemIndex) => productPath(itemIndex, language) === pathname)
    if (index !== -1) return { index, language }
  }
  return null
}
