export const productFormatContent = {
  powder: {
    uses: [['运动营养与日常补充', 'Sports and daily nutrition', 'Спортивное и ежедневное питание'], ['独立条包与便携冲调', 'Stick packs and portable mixing', 'Стики и удобное смешивание'], ['罐装与袋装产品', 'Tub and pouch products', 'Продукты в банках и пакетах']],
    considerations: [['原料溶解性与分散性', 'Solubility and dispersion', 'Растворимость и дисперсия'], ['口味、甜度与冲调体验', 'Flavor, sweetness and mixing experience', 'Вкус, сладость и смешивание'], ['净含量与包装阻隔要求', 'Net weight and packaging barrier', 'Масса и защитные свойства упаковки']],
  },
  tablet: {
    uses: [['维生素与矿物质复合', 'Vitamin and mineral blends', 'Комплексы витаминов и минералов'], ['植物提取物产品方向', 'Botanical product directions', 'Растительные продукты'], ['咀嚼与便携食用场景', 'Chewable and portable use', 'Жевательный и портативный формат']],
    considerations: [['原料规格与压片适配性', 'Ingredient grade and compression fit', 'Спецификация сырья и прессование'], ['片型、硬度与口感', 'Shape, hardness and taste', 'Форма, твердость и вкус'], ['过敏原与标签表述', 'Allergens and label language', 'Аллергены и маркировка']],
  },
  gummy: {
    uses: [['日常营养零食化产品', 'Daily nutrition in a snack format', 'Ежедневное питание в формате лакомства'], ['成人与家庭消费场景', 'Adult and family use cases', 'Продукты для взрослых и семьи'], ['瓶装及独立包装方向', 'Bottle and individual packs', 'Банки и индивидуальная упаковка']],
    considerations: [['果胶或其他胶体体系', 'Pectin or other gelling systems', 'Пектин и другие желирующие системы'], ['活性成分稳定性', 'Active ingredient stability', 'Стабильность активных компонентов'], ['风味、糖度与造型', 'Flavor, sweetness and shape', 'Вкус, сладость и форма']],
  },
  softgel: {
    uses: [['植物油与鱼油产品', 'Plant and fish oil products', 'Растительные и рыбные масла'], ['脂溶性维生素方向', 'Fat-soluble vitamin directions', 'Жирорастворимые витамины'], ['油溶性复合营养', 'Oil-soluble nutrition blends', 'Маслорастворимые комплексы']],
    considerations: [['内容物稳定性与相容性', 'Fill stability and compatibility', 'Стабильность и совместимость наполнения'], ['胶皮材料与粒型', 'Shell material and capsule shape', 'Материал оболочки и форма капсулы'], ['单粒装量与瓶装数量', 'Fill weight and bottle count', 'Масса наполнения и количество в банке']],
  },
  capsule: {
    uses: [['粉末与颗粒配方', 'Powder and granule formulas', 'Порошковые и гранулированные составы'], ['植物提取物复合方向', 'Botanical blend directions', 'Растительные комплексы'], ['维生素与矿物质产品', 'Vitamin and mineral products', 'Витаминные и минеральные продукты']],
    considerations: [['配方体积与胶囊容量', 'Formula volume and capsule capacity', 'Объем состава и вместимость капсулы'], ['植物胶囊或明胶选择', 'Vegetarian or gelatin shell', 'Растительная или желатиновая оболочка'], ['每日粒数与包装规格', 'Daily count and pack specification', 'Суточное количество и упаковка']],
  },
}

export const productCommonQuestions = [
  [['可以直接选择现有产品方向吗？', 'Can I start from an existing product direction?', 'Можно ли выбрать готовое направление?'], ['可以从页面展示的方向开始沟通，也可以根据目标市场、配方和包装要求进行定制评估。', 'You can begin with a displayed direction or request a custom review based on the market, formula and packaging brief.', 'Можно начать с представленного направления или заказать оценку под рынок, состав и упаковку.']],
  [['起订量和交期是多少？', 'What are the minimum order and lead time?', 'Каковы минимальный заказ и сроки?'], ['没有统一公开数值。请提供剂型、配方、包装、数量和目标市场，由团队按项目确认。', 'There is no single published figure. Share the format, formula, packaging, quantity and target market for a project review.', 'Единого опубликованного значения нет. Укажите форму, состав, упаковку, количество и рынок для оценки проекта.']],
  [['包装和贴牌是否可以一起沟通？', 'Can packaging and private label be discussed together?', 'Можно ли одновременно обсудить упаковку и private label?'], ['可以。包装规格、标签信息与贴牌需求会结合产品方案和目标市场共同确认。', 'Yes. Packaging specifications, label information and private-label requirements are reviewed with the product plan and target market.', 'Да. Упаковка, маркировка и private label согласуются вместе с продуктом и требованиями рынка.']],
  [['如何确认配方与标签是否适合目标市场？', 'How is market suitability reviewed?', 'Как проверяется соответствие целевому рынку?'], ['立项时需要明确目标市场，并结合原料资料、产品类别和标签要求进行专项确认。', 'Define the target market at project start, then review ingredient documentation, product category and label requirements.', 'В начале проекта определяется рынок, затем проверяются документы на сырье, категория продукта и требования к маркировке.']],
]

// Capsule counts confirmed by the customer; powder sizes are market references, not dosage advice.
export const productPackSpecifications = {
  softgel: [
    '瓶装规格：30、60、90、120、150、180粒/瓶。',
    'Bottle sizes: 30, 60, 90, 120, 150 or 180 softgels per bottle.',
    'Фасовка: 30, 60, 90, 120, 150 или 180 мягких капсул во флаконе.',
  ],
  capsule: [
    '瓶装规格：30、60、90、120、150、180粒/瓶。',
    'Bottle sizes: 30, 60, 90, 120, 150 or 180 capsules per bottle.',
    'Фасовка: 30, 60, 90, 120, 150 или 180 твёрдых капсул во флаконе.',
  ],
  powder: [
    '常见包装参考：罐装或袋装净含量250g、500g、1kg；独立袋装10g×10袋/盒。最终净含量、袋数和包材按配方及项目确认，包装净含量不代表建议服用量。',
    'Common market pack references: 250 g, 500 g or 1 kg tubs/pouches; 10 g sachets in a 10-sachet box. Final net weight, pack count and materials depend on the formula and project. Pack weight is not a recommended serving size.',
    'Распространённые варианты на рынке: банки или пакеты по 250 г, 500 г или 1 кг; коробка из 10 саше по 10 г. Масса нетто, количество и материалы согласуются с учётом рецептуры и проекта. Масса упаковки не является рекомендуемой порцией.',
  ],
}
