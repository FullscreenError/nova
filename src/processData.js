const steps = [
  [['需求定义','Define the brief','Определение задачи'],['明确市场、渠道、人群、剂型与目标成本','Align the market, channel, audience, format and target cost.','Определяем рынок, канал, аудиторию, форму и целевую стоимость.']],
  [['方案与配方','Solution and formula','Решение и рецептура'],['评估成熟配方或进入定制研发','Select a proven formula or begin custom development.','Выбираем готовую рецептуру или начинаем индивидуальную разработку.']],
  [['样品测试','Sample testing','Тестирование образцов'],['确认口感、规格、稳定性与包装方向','Confirm taste, specification, stability and packaging direction.','Подтверждаем вкус, спецификацию, стабильность и упаковку.']],
  [['合规与包材','Compliance and packaging','Соответствие и упаковка'],['协同标签、产品资料和包装落地','Coordinate labels, product documents and packaging execution.','Согласуем маркировку, документы и производство упаковки.']],
  [['规模生产','Scaled manufacturing','Серийное производство'],['按确认标准组织生产与质量控制','Manufacture and control quality against approved standards.','Производим и контролируем качество по утвержденным стандартам.']],
  [['交付复盘','Delivery and review','Поставка и анализ'],['完成交付并支持后续产品迭代','Complete delivery and support the next product iteration.','Завершаем поставку и поддерживаем дальнейшее развитие продукта.']],
]

const details = [
  {
    "image": "/buyer-guide-formats.webp",
    "body": [
      "先梳理产品要服务谁、在哪个市场销售，以及预计的剂型与数量，为后续评估建立共同依据。",
      "Start with who the product is for, where it will be sold and the intended format and volume. A clear brief gives development and manufacturing a shared starting point.",
      "Определяем аудиторию, рынок, форму продукта и планируемый объем. Четкий бриф создает общую основу для разработки и производства."
    ],
    "confirm": [
      "目标市场、渠道、产品方向与预计数量",
      "Target market, channel, product direction and expected volume",
      "Рынок, канал продаж, направление продукта и объем"
    ],
    "outcome": [
      "项目需求与初步合作范围",
      "A defined brief and initial project scope",
      "Согласованный бриф и предварительный объем работ"
    ],
    "href": "prepare-nutraceutical-project-brief",
    "label": [
      "如何准备项目需求",
      "Preparing your project brief",
      "Как подготовить бриф"
    ],
    "type": "blog"
  },
  {
    "image": "/buyer-guide-formula.webp",
    "body": [
      "结合原料特性、食用量、口感及生产条件，评估现有产品方向或定制配方路径。",
      "Evaluate an existing product direction or a custom formula against ingredient characteristics, serving size, taste and manufacturing feasibility.",
      "Оцениваем готовое направление или индивидуальную рецептуру с учетом сырья, порции, вкуса и производственных возможностей."
    ],
    "confirm": [
      "配方方向、剂型、规格与开发重点",
      "Formula direction, dosage form, specification and development priorities",
      "Направление рецептуры, форма, спецификация и задачи разработки"
    ],
    "outcome": [
      "可继续打样的产品方案",
      "A product direction ready for sample development",
      "Направление продукта для изготовления образцов"
    ],
    "href": 0,
    "label": [
      "了解配方与产品研发",
      "Explore formula development",
      "Разработка рецептуры"
    ],
    "type": "service"
  },
  {
    "image": "/buyer-guide-quality.webp",
    "body": [
      "按产品要求审核样品的外观、口感、规格及包装适配情况，记录反馈并逐步确认最终版本。",
      "Review appearance, taste, specifications and packaging fit against the product requirements. Record feedback and agree the sample version before production preparation.",
      "Проверяем внешний вид, вкус, спецификацию и совместимость с упаковкой. Фиксируем отзывы и утверждаем версию образца до подготовки производства."
    ],
    "confirm": [
      "样品版本、反馈与验收标准",
      "Sample version, feedback and acceptance criteria",
      "Версия образца, отзывы и критерии приемки"
    ],
    "outcome": [
      "确认样品与评估记录",
      "An approved sample and documented review",
      "Утвержденный образец и записи проверки"
    ],
    "href": "supplement-sample-review-before-mass-production",
    "label": [
      "了解样品审核流程",
      "How sample review works",
      "Как проверяют образцы"
    ],
    "type": "blog"
  },
  {
    "image": "/buyer-guide-packaging.webp",
    "body": [
      "围绕目标市场核对标签、产品资料与包装要求，并结合实际产品确认适用的资料范围。",
      "Coordinate label content, product documents and packaging requirements for the target market. Confirm the applicable documentation for the actual product and manufacturing route.",
      "Согласуем маркировку, документы и упаковку для целевого рынка. Подтверждаем комплект документов для конкретного продукта и производственного процесса."
    ],
    "confirm": [
      "标签内容、包材版本与所需资料",
      "Label content, packaging version and required documents",
      "Содержание маркировки, версия упаковки и документы"
    ],
    "outcome": [
      "确认后的包材与资料清单",
      "Confirmed packaging and a documentation checklist",
      "Согласованная упаковка и перечень документов"
    ],
    "href": "quality-documents-supplement-buyers-should-request",
    "label": [
      "查看质量资料指南",
      "Quality documentation guide",
      "Документы качества"
    ],
    "type": "blog"
  },
  {
    "image": "/factory-production-line.jpg",
    "body": [
      "以确认的配方、规格和包装版本为依据，组织生产、过程控制与相应检验，并保留批次记录。",
      "Organize manufacturing, process controls and relevant checks around the approved formula, specification and packaging version, with records for the production batch.",
      "Организуем производство и контроль по утвержденной рецептуре, спецификации и упаковке с ведением записей по партии."
    ],
    "confirm": [
      "生产版本、数量与批次交付要求",
      "Production version, quantity and batch-delivery requirements",
      "Производственная версия, количество и требования к партии"
    ],
    "outcome": [
      "成品及对应生产、检验记录",
      "Finished goods with production and inspection records",
      "Готовая продукция и записи производства и контроля"
    ],
    "href": 1,
    "label": [
      "了解 OEM / ODM 制造",
      "Explore OEM / ODM manufacturing",
      "OEM / ODM производство"
    ],
    "type": "service"
  },
  {
    "image": "/factory-exterior-contact.webp",
    "body": [
      "协同交付节点、产品与贸易资料，并记录客户反馈，为补货和后续产品调整保留清晰依据。",
      "Coordinate delivery milestones and product and trade documents. Record customer feedback to support repeat orders and future product changes.",
      "Согласуем этапы поставки, документы на продукцию и торговые документы. Фиксируем отзывы для повторных заказов и дальнейших изменений."
    ],
    "confirm": [
      "交付安排、单据与后续补货需求",
      "Delivery arrangements, documents and replenishment needs",
      "Условия поставки, документы и потребность в повторных заказах"
    ],
    "outcome": [
      "交付记录与后续合作计划",
      "Delivery records and a plan for the next order",
      "Записи поставки и план следующего заказа"
    ],
    "href": 3,
    "label": [
      "了解全球交付协同",
      "Explore global delivery",
      "Международная поставка"
    ],
    "type": "service"
  }
]

export const processStages=steps.map(([title,summary],index)=>({...details[index],title,summary}))
