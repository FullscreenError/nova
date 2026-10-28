// Guide order follows the buyer journey for each service.
export const serviceBuyerGuides = {
  0: {
    intro: ['了解定制配方开发、剂型选择、样品审核与生产规划的实用指南。', 'Explore practical guides for custom formula development, dosage-form selection, sampling and production planning.', 'Практические руководства по разработке рецептур, выбору формы продукта, образцам и планированию производства.'],
    guides: [
      ['custom-formula-dietary-supplements-china-concept-mass-production', 'formula', 'Connect the product concept, formula and approved specification before scale-up.'],
      ['choose-supplement-formulation-partner-china-custom-product-development', 'packaging', 'Evaluate development support, technical fit and project responsibilities.'],
      ['choose-right-dosage-form-custom-supplement', 'formats', 'Balance ingredient fit, serving size and the intended customer experience.'],
      ['supplement-sample-review-before-mass-production', 'quality', 'Review samples against clear criteria before approving production.'],
    ],
  },
  1: {
    intro: ['了解 OEM/ODM 合作伙伴选择、生产流程与质量资料的采购指南。', 'Explore buyer guides covering OEM/ODM selection, manufacturing processes and quality documentation.', 'Руководства по выбору OEM/ODM-партнера, производственным процессам и документам качества.'],
    guides: [
      ['health-supplement-manufacturer-china-choose-oem-odm-partner', 'formula', 'Assess the right manufacturing route for your product and target market.'],
      ['top-10-supplement-oem-odm-manufacturers-china', 'formats', 'Compare manufacturing partners by product fit and project support.'],
      ['dietary-supplement-manufacturing-process-china', 'packaging', 'Follow the project from the initial inquiry through production and delivery.'],
      ['quality-documents-supplement-buyers-should-request', 'quality', 'Know which specifications, records and certificates to request.'],
    ],
  },
  2: {
    intro: ['了解贴牌营养补充剂项目的规划、上市与产品组合拓展。', 'Explore practical guides for planning, launching and expanding Private Label dietary supplement projects.', 'Практические руководства по планированию, запуску и расширению проектов Private Label.'],
    guides: [
      ['private-label-dietary-supplements-complete-guide-overseas-brands', 'formula', 'Plan the formula, packaging and manufacturing route for your own brand.'],
      ['private-label-supplement-manufacturer-china-ecommerce-brands-concept-launch', 'packaging', 'Bring an online supplement concept into a defined launch plan.'],
      ['private-label-dietary-supplements-pharmacies-china', 'quality', 'Build a pharmacy own-brand range with product-specific technical controls.'],
      ['multi-sku-private-label-supplement-launch', 'formats', 'Coordinate several products while keeping each SKU clearly defined.'],
    ],
  },
  3: {
    intro: ['帮助你规划营养补充剂项目资料与全球交付的实用指南。', 'Practical guides to help you plan your supplement project documentation and global delivery.', 'Практические руководства по планированию документации и международных поставок для вашего проекта.'],
    guides: [
      ['launch-private-label-supplement-project-with-mingri-health', 'launch', 'A step-by-step guide to formula, packaging, labels, documentation and delivery for global brands.'],
      ['quality-documents-supplement-buyers-should-request', 'documents', 'A guide to COA, specifications, testing reports and project-specific export documentation.'],
      ['dietary-supplement-manufacturing-process-china', 'dispatch', 'Follow the process from inquiry and sample development to mass production, quality control and global delivery.'],
    ],
  },
}
export const buyerGuideImages = {
  launch: {src:'/buyer-guide-launch.webp',alt:'Supplement bottles, a packaging mockup and a layout sheet on a project planning desk'},
  documents: {src:'/buyer-guide-documents.webp',alt:'An analytical report, sealed sample vial and document folder on a laboratory desk'},
  dispatch: {src:'/buyer-guide-dispatch.webp',alt:'Finished supplement bottles packed in shipping cartons beside a bottling line'},
  formula: {src:'/buyer-guide-formula.webp',alt:'Technician weighing supplement powder in a factory formulation laboratory'},
  formats: {src:'/buyer-guide-formats.webp',alt:'Technician inspecting capsule and tablet samples in a testing laboratory'},
  packaging: {src:'/buyer-guide-packaging.webp',alt:'Worker monitoring a supplement bottle filling and capping line'},
  quality: {src:'/buyer-guide-quality.webp',alt:'Technician preparing samples beside analytical laboratory equipment'},
}
