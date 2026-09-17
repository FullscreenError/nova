import importedPosts from './blogArticles.json' with { type: 'json' }

export const blogLanguages=['en','zh','ru']

export const blogPosts=[
  {
    slug:'prepare-nutraceutical-project-brief',date:'2026-09-16',updated:'2026-09-16',reading:{en:'5 min read',zh:'阅读约 5 分钟',ru:'5 минут'},
    title:{en:'How to prepare a nutraceutical project brief',zh:'如何准备一份营养健康产品项目需求',ru:'Как подготовить бриф проекта нутрицевтика'},
    description:{en:'The essential decisions to clarify before formulation, sampling and manufacturing.',zh:'在配方、打样与生产前需要明确的关键决策。',ru:'Ключевые решения до разработки рецептуры, образцов и производства.'},
    sections:{
      en:[['Start with the market','Define the destination market, sales channel and intended customer before selecting ingredients. These choices affect format, label review, pack size and the documents a project may need.'],['Describe the product job','Explain when and how the customer should use the product. A clear use occasion helps narrow dosage form, serving size, flavor and packaging.'],['Separate requirements from preferences','List non-negotiable requirements first, then preferences. This helps the development team make useful trade-offs when formula, taste, cost and production constraints interact.'],['Provide a realistic volume range','An estimated first-order range supports packaging, equipment and MOQ evaluation. It is more useful than asking for one universal minimum quantity.'],['Confirm the decision process','Identify who approves formula, samples, artwork and commercial terms. Clear ownership prevents avoidable revisions and delays.']],
      zh:[['先明确目标市场','在选择原料前，先明确销售目的地、渠道和目标用户。这些信息会影响剂型、标签审核、包装规格和项目资料。'],['说明产品需要完成什么任务','描述消费者何时、如何使用产品。清晰的使用场景有助于缩小剂型、食用量、口味和包装的选择范围。'],['区分必须条件和偏好','先列出不可变更的要求，再列出偏好。当配方、口感、成本和生产条件需要权衡时，研发团队才能做出有效判断。'],['提供合理的数量范围','预计首批数量有助于评估包装、设备和起订量，比询问一个适用于所有产品的统一最低数量更有价值。'],['确认项目决策流程','明确由谁确认配方、样品、包装稿和商务条款，可以减少不必要的修改和延误。']],
      ru:[['Начните с рынка','Определите рынок, канал продаж и покупателя до выбора ингредиентов. Это влияет на форму, маркировку, упаковку и документы.'],['Опишите задачу продукта','Объясните, когда и как клиент будет использовать продукт. Сценарий помогает выбрать форму, порцию, вкус и упаковку.'],['Разделите требования и пожелания','Сначала укажите обязательные условия, затем предпочтения. Это помогает находить баланс между рецептурой, вкусом, стоимостью и производством.'],['Укажите диапазон объема','Оценка первой партии помогает проверить упаковку, оборудование и MOQ. Она полезнее одного универсального минимума.'],['Определите процесс решений','Назначьте ответственных за рецептуру, образцы, дизайн и коммерческие условия, чтобы сократить доработки.']]
    }
  },
  {
    slug:'oem-vs-odm-supplements',date:'2026-09-16',updated:'2026-09-16',reading:{en:'4 min read',zh:'阅读约 4 分钟',ru:'4 минуты'},
    title:{en:'OEM or ODM: which route fits your supplement project?',zh:'OEM 还是 ODM：哪种路径适合你的营养产品项目？',ru:'OEM или ODM: какой путь подходит вашему проекту?'},
    description:{en:'A practical comparison based on product readiness, control, time and development input.',zh:'从产品成熟度、控制范围、时间和研发投入进行实际比较。',ru:'Практическое сравнение по готовности продукта, контролю, срокам и разработке.'},
    sections:{
      en:[['Choose OEM when the specification is defined','OEM fits projects with an established formula, specification and clear manufacturing requirements. The work focuses on feasibility, transfer, production and quality records.'],['Choose ODM when the product still needs development','ODM is appropriate when the audience and commercial direction are known but formula, format, flavor or packaging still require coordinated development.'],['Compare control and responsibility','More buyer-defined inputs can provide greater control, but they also require complete and usable specifications. ODM shifts more development coordination to the manufacturing partner while decisions remain shared.'],['Compare the schedule honestly','A ready specification can shorten early development, but packaging, testing and transfer still take time. ODM usually needs additional sample and confirmation stages.'],['Use a hybrid route when appropriate','Some projects begin from a proven direction and customize selected elements. Confirm which parts are fixed and which can change before quotation.']],
      zh:[['已有明确规格时选择 OEM','OEM 适合已经具备配方、规格和清晰生产要求的项目，工作重点在可行性、技术转移、生产与质量记录。'],['产品仍需开发时选择 ODM','当目标人群和商业方向已经明确，但配方、剂型、口味或包装仍需协同开发时，ODM 更合适。'],['比较控制范围与责任','客户提供的输入越完整，通常拥有越高的控制度，但也需要提供可执行的规格。ODM 会把更多研发协同交给制造伙伴，关键决策仍由双方确认。'],['客观看待周期','成熟规格可以缩短前期研发，但包装、检测和技术转移仍然需要时间。ODM 通常还需要额外的打样与确认阶段。'],['适合时采用混合路径','部分项目可以从成熟方向开始，再定制其中部分要素。报价前应确认哪些内容固定、哪些内容可以调整。']],
      ru:[['OEM для готовой спецификации','OEM подходит проектам с готовой рецептурой, спецификацией и требованиями. Основная работа связана с переносом, производством и записями качества.'],['ODM для разработки продукта','ODM подходит, когда аудитория и коммерческое направление известны, но рецептура, форма, вкус или упаковка требуют разработки.'],['Сравните контроль и ответственность','Подробные требования заказчика дают больше контроля, но должны быть пригодны для производства. В ODM больше координации берет партнер, а решения остаются совместными.'],['Реально оцените сроки','Готовая спецификация сокращает ранний этап, но упаковка, испытания и перенос требуют времени. ODM включает дополнительные образцы.'],['Используйте гибридный путь','Проект может начинаться с готового направления и менять отдельные элементы. До расчета определите фиксированные и изменяемые части.']]
    }
  },
  {
    slug:'choose-supplement-dosage-form',date:'2026-09-16',updated:'2026-09-16',reading:{en:'6 min read',zh:'阅读约 6 分钟',ru:'6 минут'},
    title:{en:'How to choose a supplement dosage form',zh:'营养健康产品应该如何选择剂型？',ru:'Как выбрать форму нутрицевтика'},
    description:{en:'Evaluate user experience, ingredient fit, serving size, packaging and channel together.',zh:'综合评估使用体验、原料适配、食用量、包装与销售渠道。',ru:'Оценка опыта пользователя, ингредиентов, порции, упаковки и канала.'},
    sections:{
      en:[['Begin with the use occasion','Portable daily routines may favor capsules, tablets, gummies or sachets. Drinks, powders and jellies can support a more visible preparation or consumption experience.'],['Check ingredient and serving constraints','Ingredient properties and target serving size affect what can fit into a capsule, tablet, gummy, drink or powder. Technical feasibility should be reviewed before design is finalized.'],['Consider taste and texture early','Formats that expose ingredients to taste require flavor work. Masking, sweetness, acidity and texture can influence formula and sample rounds.'],['Match packaging to the channel','Retail shelves, e-commerce shipping, travel and food-service channels create different needs for protection, weight, presentation and unit count.'],['Compare the complete project','Do not select a format on unit price alone. Include formula work, packaging, testing, logistics and the experience expected by the target customer.']],
      zh:[['从使用场景开始','便携的日常使用可能更适合胶囊、片剂、软糖或条包。饮品、粉剂和果冻则可以形成更明显的冲调或食用体验。'],['检查原料和食用量限制','原料特性与目标食用量会影响胶囊、片剂、软糖、饮品或粉剂能否承载配方。包装设计确定前应先审核技术可行性。'],['尽早考虑口感和质地','会直接呈现原料味道的剂型需要进行风味设计。遮味、甜度、酸度和质地都会影响配方与打样轮次。'],['让包装适应销售渠道','零售货架、电商运输、旅行和餐饮渠道，对保护性、重量、展示效果和单盒数量有不同要求。'],['比较完整项目成本','不要只根据单个产品的价格选择剂型，还应考虑配方研发、包装、检测、物流和目标消费者期待的体验。']],
      ru:[['Начните со сценария использования','Для повседневного приема подходят капсулы, таблетки, мармелад или саше. Напитки, порошки и желе создают более заметный ритуал.'],['Проверьте ингредиенты и порцию','Свойства ингредиентов и размер порции влияют на вместимость формы. Техническую осуществимость проверяют до финального дизайна.'],['Учитывайте вкус и текстуру','Формы с заметным вкусом ингредиентов требуют работы со сладостью, кислотностью, маскировкой и текстурой.'],['Свяжите упаковку с каналом','Розница, электронная торговля, поездки и питание предъявляют разные требования к защите, весу и количеству единиц.'],['Сравните весь проект','Не выбирайте форму только по цене единицы. Учитывайте рецептуру, упаковку, испытания, логистику и опыт покупателя.']]
    }
  }
].concat(importedPosts).sort((a,b)=>b.date.localeCompare(a.date))

export function blogPostLanguages(post){
  return post.availableLanguages||blogLanguages
}

export function blogPostPath(post,language='en'){
  return blogPath(post.slug,blogPostLanguages(post).includes(language)?language:'en')
}

export function blogPath(slug='',language='en'){
  const prefix=language==='en'?'':`/${language}`
  return slug?`${prefix}/blog/${slug}`:`${prefix}/blog`
}

export function matchBlog(pathname='/'){
  const path=pathname.replace(/\.html$/,'').replace(/\/+$/,'')
  const match=path.match(/^\/(?:(zh|ru)\/)?blog(?:\/([a-z0-9-]+))?$/)
  if(!match)return null
  const language=match[1]||'en'
  const index=match[2]?blogPosts.findIndex(post=>post.slug===match[2]):-1
  return match[2]&&(index<0||!blogPostLanguages(blogPosts[index]).includes(language))?null:{language,index,slug:match[2]||''}
}
