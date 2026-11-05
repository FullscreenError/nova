import React from 'react'
import { getNonBlogMetadata } from './seoMetadata'
export default function NonBlogSeo({pathname}) {
  React.useEffect(()=>{
    const meta=getNonBlogMetadata(pathname)
    if(!meta)return
    if(meta.title)document.title=meta.title
    for(const [selector,value] of [['meta[name="description"]',meta.description],['meta[property="og:description"]',meta.description],['meta[property="og:title"]',meta.title],['meta[name="twitter:title"]',meta.title],['meta[name="twitter:description"]',meta.description]]){
      const node=document.querySelector(selector)
      if(node&&value)node.content=value
    }
  },[pathname])
  return null
}
