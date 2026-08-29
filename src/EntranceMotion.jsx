import { useEffect } from 'react'
import './EntranceMotion.css'

const moduleSelector = [
  '.hero', '.proof-strip', '.about', '.services', '.products', '.process',
  '.quality', '.brand-trade', '.contact',
  '.catalog-nav', '.catalog-hero', '.catalog-browser', '.catalog-footer',
  '.business-nav', '.business-hero', '.business-body', '.business-footer',
  '.privacy-nav', '.privacy-content', '.inquiry-dialog',
].join(',')

const itemSelector = [
  '.proof-grid > *', '.company-principles > *', '.more-formats > *',
  '.process-list > *', '.quality-list > *', '.dual-story > *',
  '.format-filter > *', '.catalog-format', '.real-product-card',
  '.business-service', '.privacy-content > section', '.footer-row > *',
].join(',')

export default function EntranceMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observed = new WeakSet()
    let observer

    const reveal = element => {
      element.classList.add('is-entered')
      observer?.unobserve(element)
    }

    const register = root => {
      const elements = []
      if (root.nodeType === 1 && root.matches?.(`${moduleSelector},${itemSelector}`)) elements.push(root)
      root.querySelectorAll?.(`${moduleSelector},${itemSelector}`).forEach(element => elements.push(element))

      elements.forEach(element => {
        if (observed.has(element)) return
        observed.add(element)
        element.dataset.entrance = element.matches(itemSelector) ? 'item' : 'module'

        if (element.dataset.entrance === 'item') {
          const siblings = [...element.parentElement.children].filter(child => child.matches?.(itemSelector))
          element.style.setProperty('--entrance-order', Math.min(siblings.indexOf(element), 8))
        }

        if (reduced) reveal(element)
        else observer.observe(element)
      })
    }

    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) reveal(entry.target)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -7% 0px' })

    document.documentElement.classList.add('entrance-motion-ready')
    register(document.body)

    const mutations = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType === 1) register(node)
      }))
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
      document.documentElement.classList.remove('entrance-motion-ready')
    }
  }, [])

  return null
}
