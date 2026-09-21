import { useEffect } from 'react'
import './EntranceMotion.css'

const moduleSelector = [
  '.hero', '.proof-strip', '.about', '.services', '.products', '.process',
  '.quality', '.brand-trade', '.contact',
  '.catalog-nav', '.catalog-hero', '.catalog-browser', '.catalog-footer',
  '.business-nav', '.business-hero', '.business-body', '.business-footer',
  '.privacy-nav', '.privacy-content', '.inquiry-dialog',
  '.contact-page-hero', '.contact-page-details', '.contact-page-form', '.contact-page-footer', '.inquiry-embedded',
  '.format-hero', '.format-planning', '.format-directions', '.format-faq', '.format-related',
  '.not-found-content', '.not-found-links',
  '.knowledge-hero', '.knowledge-section', '.knowledge-cta',
  '.blog-hero', '.blog-list', '.blog-article', '.blog-related',
].join(',')

const itemSelector = [
  '.proof-grid > *', '.company-principles > *', '.more-formats > *',
  '.process-list > *', '.quality-list > *', '.dual-story > *',
  '.business-service', '.privacy-content > section',
  '.format-direction-grid > article',
].join(',')

const cardMotionSelector = [
  '.advantage-accordion .aa-panel-content',
  '.product-grid .product-tile',
  '.catalog-list > .catalog-format',
  '.real-products-grid > .real-product-card',
  '.certification-grid > article',
].join(',')

export default function EntranceMotion() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observed = new WeakSet()
    const cardObserved = new WeakSet()
    let observer
    let cardObserver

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

    const registerCards = root => {
      const cards = []
      if (root.nodeType === 1 && root.matches?.(cardMotionSelector)) cards.push(root)
      root.querySelectorAll?.(cardMotionSelector).forEach(card => cards.push(card))

      cards.forEach(card => {
        if (cardObserved.has(card)) return
        cardObserved.add(card)
        const group = card.closest('.advantage-accordion, .product-grid, .catalog-list, .real-products-grid, .certification-grid')
        const siblings = group ? [...group.querySelectorAll(cardMotionSelector)].filter(item => item.closest('.advantage-accordion, .product-grid, .catalog-list, .real-products-grid, .certification-grid') === group) : [card]
        const index = Math.max(0, siblings.indexOf(card))
        const isCatalogCard = card.matches('.catalog-format, .real-product-card')
        const isCertificationCard = card.matches('.certification-grid > article')
        card.dataset.cardMotion = isCertificationCard
          ? index % 4 < 2 ? 'from-left' : 'from-right'
          : isCatalogCard
          ? 'from-bottom'
          : index % 2 === 0
            ? 'from-left'
            : 'from-right'
        card.style.setProperty('--card-motion-order', Math.min(index, 5))

        if (reduced) card.classList.add('is-card-visible')
        else cardObserver.observe(card)
      })
    }

    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) reveal(entry.target)
      })
    }, { threshold: 0.025, rootMargin: '0px 0px 2% 0px' })

    cardObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-card-visible', entry.isIntersecting)
      })
    }, { threshold: 0.08, rootMargin: '-4% 0px -4% 0px' })

    document.documentElement.classList.add('entrance-motion-ready')
    register(document.body)
    registerCards(document.body)

    const mutations = new MutationObserver(records => {
      records.forEach(record => record.addedNodes.forEach(node => {
        if (node.nodeType === 1) {
          register(node)
          registerCards(node)
        }
      }))
    })
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      observer.disconnect()
      cardObserver.disconnect()
      mutations.disconnect()
      document.documentElement.classList.remove('entrance-motion-ready')
    }
  }, [])

  return null
}
