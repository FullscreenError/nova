import test from 'node:test'
import assert from 'node:assert/strict'
import { blogLanguages, blogPath, blogPostLanguages, blogPostPath, blogPosts, matchBlog } from '../src/blogData.js'

test('blog posts have stable localized routes and publish metadata',()=>{
  assert.ok(blogPosts.length>=3)
  for(const [index,post] of blogPosts.entries()){
    assert.match(post.date,/^\d{4}-\d{2}-\d{2}$/)
    assert.match(post.updated,/^\d{4}-\d{2}-\d{2}$/)
    for(const language of blogPostLanguages(post)){
      const pathname=blogPath(post.slug,language)
      assert.deepEqual(matchBlog(pathname),{language,index,slug:post.slug})
      assert.ok(post.title[language])
      assert.ok(post.description[language])
      assert.ok(post.sections[language].length>=5)
    }
    for(const language of blogLanguages.filter(code=>!blogPostLanguages(post).includes(code))){
      assert.equal(matchBlog(blogPath(post.slug,language)),null)
      assert.equal(blogPostPath(post,language),blogPath(post.slug,'en'))
    }
  }
})

test('new editorial articles preserve their comparison tables',()=>{
  const slugs=[
    'choose-right-dosage-form-custom-supplement',
    'oem-vs-odm-vs-private-label-supplements',
    'why-supplement-moq-varies',
    'supplement-sample-review-before-mass-production',
    'quality-documents-supplement-buyers-should-request',
    'multi-sku-private-label-supplement-launch',
    'coordinate-multiple-supplement-formats-one-project',
    'verify-halal-certificate-uae-private-label-supplements',
    'leading-supplement-manufacturers-china-global-brands-2026',
    'launch-private-label-supplement-project-with-mingri-health',
    'private-label-supplement-manufacturing-startups-moq-scale-up',
  ]
  for(const slug of slugs){
    const post=blogPosts.find(item=>item.slug===slug)
    assert.ok(post,slug)
    assert.deepEqual(blogPostLanguages(post),['en'])
    assert.ok(post.summary.en)
    assert.ok(post.editorNote.en)
    const tables=post.sections.en.flatMap(section=>section.blocks.filter(block=>block.type==='table'))
    assert.equal(tables.length,1,slug)
    assert.ok(tables[0].headers.length>=2)
    assert.ok(tables[0].rows.length>=3)
  }
})

test('articles with visible citations keep valid internal links',()=>{
  const slugs=[
    'supplement-sample-review-before-mass-production',
    'quality-documents-supplement-buyers-should-request',
  ]
  for(const slug of slugs){
    const post=blogPosts.find(item=>item.slug===slug)
    const links=post.sections.en.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
    assert.ok(links.length>=4,slug)
    for(const link of links){
      assert.ok(link.text)
      assert.match(link.href,/^\/(?:services(?:\/[-a-z]+)?|quality)$/)
    }
  }
})

test('manufacturer ranking articles preserve ranking and buyer-checklist tables',()=>{
  const slugs=[
    'top-10-supplement-oem-odm-manufacturers-china',
    'top-10-private-label-supplement-manufacturers-china',
    'top-10-tablet-supplement-manufacturers-private-label-2026',
  ]
  for(const slug of slugs){
    const post=blogPosts.find(item=>item.slug===slug)
    assert.ok(post,slug)
    assert.deepEqual(blogPostLanguages(post),['en'])
    assert.ok(post.summary.en)
    assert.ok(post.editorNote.en)
    const tables=post.sections.en.flatMap(section=>section.blocks.filter(block=>block.type==='table'))
    assert.equal(tables.length,2,slug)
    assert.equal(tables[0].rows.length,10,`${slug} ranking`)
    assert.ok(tables[1].rows.length>=8,`${slug} checklist`)
  }
})

test('private label guide preserves all requested internal links',()=>{
  const post=blogPosts.find(item=>item.slug==='private-label-dietary-supplements-complete-guide-overseas-brands')
  assert.ok(post)
  const links=[
    ...(post.summaryLinks?.en||[]),
    ...post.sections.en.flatMap(section=>section.blocks.flatMap(block=>block.links||[])),
  ]
  assert.deepEqual(links.map(link=>link.href),[
    '/services/custom-formula-supplements',
    '/services/health-supplement-manufacturer',
    '/services/private-label-supplements',
    '/blog/custom-formula-development-china',
    '/products',
    '/blog/choose-right-dosage-form-custom-supplement',
    '/blog/why-supplement-moq-varies',
    '/quality',
    '/blog/quality-documents-supplement-buyers-should-request',
    '/blog/multi-sku-private-label-supplement-launch',
    '/about',
    '/blog/private-label-supplement-manufacturer-china',
  ])
  assert.ok(links.every(link=>link.text))
})

test('formulation partner guide preserves requested internal and regulatory links',()=>{
  const post=blogPosts.find(item=>item.slug==='choose-supplement-formulation-partner-china-custom-product-development')
  assert.ok(post)
  const links=post.sections.en.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
  assert.deepEqual(new Set(links.map(link=>link.href)),new Set([
    '/services/custom-formula-supplements',
    '/services/health-supplement-manufacturer',
    '/blog/choose-right-dosage-form-custom-supplement',
    '/blog/quality-documents-supplement-buyers-should-request',
    '/blog/why-supplement-moq-varies',
    'https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-111',
  ]))
  assert.equal(links.length,6)
  assert.ok(links.every(link=>link.text))
})

test('manufacturer and ecommerce guides preserve their requested links',()=>{
  const expected={
    'health-supplement-manufacturer-china-choose-oem-odm-partner':[
      '/services/health-supplement-manufacturer',
      '/blog/choose-right-dosage-form-custom-supplement',
      '/blog/why-supplement-moq-varies',
      '/quality',
      '/services/private-label-supplements',
    ],
    'private-label-supplement-manufacturer-china-ecommerce-brands-concept-launch':[
      '/services/private-label-supplements',
      '/services/custom-formula-supplements',
      '/blog/choose-right-dosage-form-custom-supplement',
      '/blog/why-supplement-moq-varies',
      '/blog/supplement-sample-review-before-mass-production',
      '/blog/quality-documents-supplement-buyers-should-request',
      '/blog/multi-sku-private-label-supplement-launch',
    ],
  }
  for(const [slug,hrefs] of Object.entries(expected)){
    const post=blogPosts.find(item=>item.slug===slug)
    assert.ok(post,slug)
    const links=post.sections.en.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
    assert.deepEqual(new Set(links.map(link=>link.href)),new Set(hrefs),slug)
    assert.equal(links.length,hrefs.length,slug)
    assert.ok(links.every(link=>link.text),slug)
  }
})

test('published articles include the requested service links',()=>{
  const expected={
    'how-choose-dietary-supplement-manufacturer-china-2026':['dietary supplement manufacturer','/services/health-supplement-manufacturer'],
    'dietary-supplement-manufacturing-process-china':['dietary supplement manufacturer','/services/health-supplement-manufacturer'],
    'launch-private-label-supplement-project-with-mingri-health':['Private Label cooperation','/services/private-label-supplements'],
    'private-label-supplement-manufacturing-startups-moq-scale-up':['Private Label cooperation','/services/private-label-supplements'],
    'multi-sku-private-label-supplement-launch':['Private Label dietary supplement support','/services/private-label-supplements'],
    'top-10-private-label-supplement-manufacturers-china':['Private Label support','/services/private-label-supplements'],
    'private-label-supplement-manufacturer-china':['Private Label dietary supplements','/services/private-label-supplements'],
    'custom-formula-development-china':['Custom formula development','/services/custom-formula-supplements'],
    'choose-right-dosage-form-custom-supplement':['formula and product development','/services/custom-formula-supplements'],
  }
  for(const [slug,[text,href]] of Object.entries(expected)){
    const post=blogPosts.find(item=>item.slug===slug)
    assert.ok(post,slug)
    const blocks=post.sections.en.flatMap(section=>section.blocks)
    const linkedBlock=blocks.find(block=>block.links?.some(link=>link.text===text&&link.href===href))
    assert.ok(linkedBlock,`${slug}: ${text}`)
    assert.ok(linkedBlock.text.includes(text),`${slug}: linked text must exist in the paragraph`)
  }
})

test('custom formula article preserves requested links and FAQ',()=>{
  const post=blogPosts.find(item=>item.slug==='custom-formula-dietary-supplements-china-concept-mass-production')
  assert.ok(post)
  const expected=[
    ['custom formula dietary supplements','/services/custom-formula-supplements'],
    ['evaluate the dosage form','/blog/choose-right-dosage-form-custom-supplement'],
    ['sampling should occur before mass production','/blog/supplement-sample-review-before-mass-production'],
    ['Chinese manufacturer','/services/health-supplement-manufacturer'],
  ]
  const sections=post.sections.en
  const links=sections.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
  for(const [text,href] of expected){
    assert.ok(links.some(link=>link.text===text&&link.href===href),`${text}: ${href}`)
  }
  const faqIndex=sections.findIndex(section=>section.title==='Frequently Asked Questions')
  const conclusionIndex=sections.findIndex(section=>section.title==='Conclusion')
  assert.ok(faqIndex>=0)
  assert.equal(faqIndex,conclusionIndex-1)
  assert.equal(sections[faqIndex].blocks.length,6)
})

test('private label manufacturer article preserves requested links and FAQ changes',()=>{
  const post=blogPosts.find(item=>item.slug==='private-label-supplement-manufacturer-china')
  assert.ok(post)
  const expected=[
    ['sample review and final sample approval','/blog/supplement-sample-review-before-mass-production'],
    ['multiple SKUs','/blog/multi-sku-private-label-supplement-launch'],
    ['supporting documents','/blog/quality-documents-supplement-buyers-should-request'],
  ]
  const sections=post.sections.en
  const links=sections.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
  for(const [text,href] of expected){
    assert.ok(links.some(link=>link.text===text&&link.href===href),`${text}: ${href}`)
  }
  const exportFaq=sections.find(section=>section.title==='Can MINGRI HEALTH help coordinate labels and export documentation for Private Label dietary supplements?')
  assert.ok(exportFaq)
  assert.equal(exportFaq.blocks[0].text,'Yes. MINGRI HEALTH can coordinate labels, project documentation, trade documents, logistics and destination-country documents for overseas projects.')
  assert.ok(sections.some(section=>section.title==='Can MINGRI HEALTH support multi-SKU Private Label projects?'))
})

test('articles 08 and 09 preserve requested links and FAQ additions',()=>{
  const expected={
    'launch-private-label-supplement-project-with-mingri-health':{
      links:[
        ['sample review','/blog/supplement-sample-review-before-mass-production'],
        ['mass production','/blog/dietary-supplement-manufacturing-process-china'],
        ['export-supporting documents','/blog/quality-documents-supplement-buyers-should-request'],
      ],
      faqs:[
        'Can MINGRI HEALTH help coordinate labels and export-supporting documents for a Private Label project?',
        'Can MINGRI HEALTH coordinate a Private Label project from sampling through production and cross-border project support?',
      ],
    },
    'private-label-supplement-manufacturing-startups-moq-scale-up':{
      links:[
        ['sample review','/blog/supplement-sample-review-before-mass-production'],
        ['Multi-SKU','/blog/multi-sku-private-label-supplement-launch'],
      ],
      faqs:['Can MINGRI HEALTH support repeat orders and multi-SKU growth as a supplement brand grows?'],
    },
  }
  for(const [slug,requirements] of Object.entries(expected)){
    const post=blogPosts.find(item=>item.slug===slug)
    assert.ok(post,slug)
    const sections=post.sections.en
    const links=sections.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
    for(const [text,href] of requirements.links){
      assert.ok(links.some(link=>link.text===text&&link.href===href),`${slug}: ${text}`)
    }
    const conclusionIndex=sections.findIndex(section=>section.title==='Conclusion')
    for(const title of requirements.faqs){
      const faqIndex=sections.findIndex(section=>section.title===title)
      assert.ok(faqIndex>=0,`${slug}: ${title}`)
      assert.ok(faqIndex<conclusionIndex,`${slug}: FAQ must appear before Conclusion`)
    }
  }
})

test('article 13 preserves requested links and FAQ addition',()=>{
  const post=blogPosts.find(item=>item.slug==='coordinate-multiple-supplement-formats-one-project')
  assert.ok(post)
  const expected=[
    ['each dosage form','/blog/choose-right-dosage-form-custom-supplement'],
    ['OEM/ODM manufacturing','/services/health-supplement-manufacturer'],
    ['private-label supplement portfolio','/blog/multi-sku-private-label-supplement-launch'],
  ]
  const sections=post.sections.en
  const links=sections.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
  for(const [text,href] of expected){
    assert.ok(links.some(link=>link.text===text&&link.href===href),`${text}: ${href}`)
  }
  const faqTitle='Can MINGRI HEALTH help an existing Private Label project expand into an additional product format?'
  const faqIndex=sections.findIndex(section=>section.title===faqTitle)
  const conclusionIndex=sections.findIndex(section=>section.title==='Conclusion')
  assert.ok(faqIndex>=0)
  assert.equal(faqIndex,conclusionIndex-1)
})

test('pharmacy private label guide preserves requested links and FAQ',()=>{
  const post=blogPosts.find(item=>item.slug==='private-label-dietary-supplements-pharmacies-china')
  assert.ok(post)
  assert.deepEqual(blogPostLanguages(post),['en'])
  assert.ok(post.summary.en)
  assert.ok(post.editorNote.en)
  const sections=post.sections.en
  const links=sections.flatMap(section=>section.blocks.flatMap(block=>block.links||[]))
  assert.deepEqual(links.map(link=>[link.text,link.href]),[
    ['Private Label Dietary Supplements','/services/private-label-supplements'],
    ['How to Choose the Right Dosage Form for a Custom Dietary Supplement','/blog/choose-right-dosage-form-custom-supplement'],
    ['How Can a Supplement Manufacturer Coordinate Multiple Product Formats in One Project?','/blog/coordinate-multiple-supplement-formats-one-project'],
    ['How Are Supplement Samples Reviewed Before Mass Production?','/blog/supplement-sample-review-before-mass-production'],
    ['What Quality Documents Should Supplement Buyers Ask a Manufacturer For?','/blog/quality-documents-supplement-buyers-should-request'],
    ['Dietary Supplement Manufacturing Process in China: From Inquiry to Delivery','/blog/dietary-supplement-manufacturing-process-china'],
  ])
  for(const link of links){
    const block=sections.flatMap(section=>section.blocks).find(item=>item.links?.includes(link))
    assert.ok(block.text.includes(link.text))
  }
  const faqIndex=sections.findIndex(section=>section.title==='Frequently Asked Questions')
  const conclusionIndex=sections.findIndex(section=>section.title==='Conclusion')
  assert.ok(faqIndex>=0)
  assert.ok(faqIndex<conclusionIndex)
  assert.equal(sections.slice(faqIndex+1,conclusionIndex).filter(section=>section.level===2).length,7)
})

test('articles 26 and 27 preserve requested contextual links and FAQ structure',()=>{
  const expected={
    'top-10-custom-formula-supplement-manufacturers-china':{faqCount:6,links:[
      ['custom formula and product development','/services/custom-formula-supplements'],
      ['supplement sample review process','/blog/supplement-sample-review-before-mass-production'],
      ['choosing the right dosage form for a custom dietary supplement','/blog/choose-right-dosage-form-custom-supplement'],
      ['dietary supplement manufacturing process','/blog/dietary-supplement-manufacturing-process-china'],
    ]},
    'private-label-supplement-labels-export-documentation-china':{faqCount:7,links:[
      ['Private Label dietary supplement project','/services/private-label-supplements'],
      ['quality documents','/blog/quality-documents-supplement-buyers-should-request'],
      ['supplement sample review','/blog/supplement-sample-review-before-mass-production'],
      ['dietary supplement manufacturing process','/blog/dietary-supplement-manufacturing-process-china'],
    ]},
  }
  for(const [slug,requirements] of Object.entries(expected)){
    const post=blogPosts.find(post=>post.slug===slug)
    assert.ok(post,slug)
    assert.deepEqual(blogPostLanguages(post),['en'])
    assert.equal(post.date,'2026-10-23')
    assert.ok(post.summary.en)
    const sections=post.sections.en
    const blocks=sections.flatMap(section=>section.blocks)
    const links=blocks.flatMap(block=>block.links||[])
    assert.deepEqual(links.map(link=>[link.text,link.href]),requirements.links)
    for(const block of blocks)for(const link of block.links||[]){
      assert.ok(block.text.includes(link.text),link.text)
      if(link.href.startsWith('/blog/'))assert.ok(blogPosts.some(post=>link.href===blogPath(post.slug)))
    }
    const faqIndex=sections.findIndex(section=>section.title==='FAQ')
    const conclusionIndex=sections.findIndex(section=>section.title==='Conclusion')
    assert.ok(faqIndex>=0&&conclusionIndex>faqIndex)
    assert.equal(sections.slice(faqIndex+1,conclusionIndex).filter(section=>section.level===2).length,requirements.faqCount)
  }
  const ranking=blogPosts.find(post=>post.slug==='top-10-custom-formula-supplement-manufacturers-china')
  assert.match(ranking.title.en,/^Top 10 /)
  const table=ranking.sections.en.find(section=>section.title==='Quick Comparison').blocks[0]
  assert.equal(table.type,'table')
  assert.deepEqual(table.headers,['Manufacturer','Strongest Fit'])
  assert.equal(table.rows.length,10)
  const documentation=blogPosts.find(post=>post.slug==='private-label-supplement-labels-export-documentation-china')
  assert.ok(documentation.sections.en.some(section=>section.title==='Case Example: US Private Label Prebiotic Powder'))
  assert.ok(documentation.sections.en.some(section=>section.title==='Case Example: UAE Multi-SKU Private Label Project'))
})
test('articles 29 and 30 preserve requested tables, FAQs and contextual links',()=>{
  const specs=[['custom-gummy-supplement-manufacturing-china',4,6],['private-label-powder-supplements-china',5,8]]
  for(const [slug,tableCount,faqCount] of specs){
    const post=blogPosts.find(p=>p.slug===slug)
    assert.ok(post,slug)
    const sections=post.sections.en
    assert.equal(sections.flatMap(s=>s.blocks).filter(b=>b.type==='table').length,tableCount)
    const faqStart=sections.findIndex(s=>s.title==='Frequently Asked Questions')
    assert.equal(sections.slice(faqStart+1).filter(s=>s.level===2).length,faqCount)
    const links=sections.flatMap(s=>s.blocks).flatMap(b=>b.links||[])
    assert.equal(new Set(links.map(l=>l.href)).size,6)
    for(const section of sections)for(const block of section.blocks)for(const link of block.links||[])assert.ok(block.text.includes(link.text))
  }
})

test('articles 31 and 32 preserve tables, FAQs, heading levels and requested links',()=>{
  for(const [slug,linkCount] of [['private-label-probiotic-capsules-china',5],['fish-oil-softgel-manufacturing-china',6]]){
    const post=blogPosts.find(p=>p.slug===slug)
    assert.ok(post,slug)
    const sections=post.sections.en
    const blocks=sections.flatMap(s=>s.blocks)
    assert.equal(blocks.filter(b=>b.type==='table').length,2)
    assert.ok(sections.every(s=>[1,2].includes(s.level)))
    const faq=sections.findIndex(s=>s.title==='Frequently Asked Questions')
    assert.equal(sections.slice(faq+1).filter(s=>s.level===2).length,6)
    const links=blocks.flatMap(b=>b.links||[])
    assert.equal(new Set(links.map(l=>l.href)).size,linkCount)
    for(const b of blocks)for(const l of b.links||[])assert.ok(b.text.includes(l.text))
  }
})

test('article 33 preserves supplier comparison tables, FAQs and ten requested link destinations',()=>{
  const post=blogPosts.find(p=>p.slug==='health-supplement-manufacturers-china-2026-comparison')
  assert.ok(post)
  const sections=post.sections.en,blocks=sections.flatMap(s=>s.blocks)
  assert.equal(blocks.filter(b=>b.type==='table').length,4)
  const faq=sections.findIndex(s=>s.title==='Frequently Asked Questions')
  assert.equal(sections.slice(faq+1).filter(s=>s.level===2).length,12)
  const links=blocks.flatMap(b=>b.links||[])
  assert.equal(new Set(links.map(l=>l.href)).size,10)
  assert.equal(new Set(links.filter(l=>l.href.startsWith('https:')).map(l=>l.href)).size,4)
  for(const b of blocks)for(const l of b.links||[])assert.ok(b.text.includes(l.text))
  const pharmacy=blocks.find(b=>b.text?.startsWith('For related purchasing considerations'))
  assert.deepEqual(pharmacy.links,[{text:'Private Label Dietary Supplements for Pharmacies',href:'/blog/private-label-dietary-supplements-pharmacies-china'}])
})
