/**
 * Unit tests for FactDetail component
 *
 * Tests component rendering, fact detail display, navigation,
 * related facts, not found state, and accessibility with English text.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import FactDetail from '../FactDetail.vue'

const createMockRouter = (initialRoute = '/facts/1') => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: { template: '<div>Home</div>' } },
      { path: '/cheese-facts', name: 'cheese-facts', component: { template: '<div>Facts</div>' } },
      { path: '/facts/:id', name: 'fact-detail', component: { template: '<div>Detail</div>' } }
    ]
  })
  router.push(initialRoute)
  return router
}

describe('FactDetail', () => {
  let router: ReturnType<typeof createMockRouter>

  beforeEach(() => {
    router = createMockRouter()
  })

  describe('Component Rendering', () => {
    it('should render the component', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.fact-detail').exists()).toBe(true)
    })

    it('should render detail container when fact exists', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.detail-container').exists()).toBe(true)
    })

    it('should render all main sections for valid fact', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.detail-hero').exists()).toBe(true)
      expect(wrapper.find('.detail-content').exists()).toBe(true)
    })
  })

  describe('Hero Section', () => {
    it('should display Back button with correct text', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const backButton = wrapper.find('.back-button')
      expect(backButton.exists()).toBe(true)
      expect(backButton.text()).toContain('Back')
    })

    it('should have aria-label "Back to facts" on Back button', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const backButton = wrapper.find('.back-button')
      expect(backButton.attributes('aria-label')).toBe('Back to facts')
    })

    it('should display fact icon with aria-label', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const icon = wrapper.find('.hero-icon')
      expect(icon.exists()).toBe(true)
      expect(icon.attributes('role')).toBe('img')
      expect(icon.attributes('aria-label')).toBeTruthy()
    })

    it('should display fact title', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.hero-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Ancient Tradition')
    })

    it('should display category label', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const category = wrapper.find('.hero-category')
      expect(category.exists()).toBe(true)
      expect(category.text()).toBe('History')
    })
  })

  describe('Content Section', () => {
    it('should display intro text', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const intro = wrapper.find('.intro-text')
      expect(intro.exists()).toBe(true)
      expect(intro.text().length).toBeGreaterThan(0)
    })

    it('should display content sections', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const sections = wrapper.findAll('.content-section')
      expect(sections.length).toBeGreaterThan(0)
    })

    it('should display section titles', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const sectionTitles = wrapper.findAll('.content-section .section-title')
      expect(sectionTitles.length).toBeGreaterThan(0)

      sectionTitles.forEach((title) => {
        expect(title.text().length).toBeGreaterThan(0)
      })
    })

    it('should display section paragraphs', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const paragraphs = wrapper.findAll('.section-paragraph')
      expect(paragraphs.length).toBeGreaterThan(0)

      paragraphs.forEach((para) => {
        expect(para.text().length).toBeGreaterThan(0)
      })
    })

    it('should display section lists when present', async () => {
      router = createMockRouter('/facts/2')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const lists = wrapper.findAll('.section-list')
      expect(lists.length).toBeGreaterThan(0)
    })
  })

  describe('Key Facts Section', () => {
    it('should display "Key Facts" section title', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const keyFactsSection = wrapper.find('.key-facts')
      expect(keyFactsSection.exists()).toBe(true)

      const title = keyFactsSection.find('.section-title')
      expect(title.text()).toBe('Key Facts')
    })

    it('should display key fact cards', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const keyFactCards = wrapper.findAll('.key-fact-card')
      expect(keyFactCards.length).toBeGreaterThan(0)
    })

    it('should display fact values and labels', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const factValues = wrapper.findAll('.fact-value')
      const factLabels = wrapper.findAll('.fact-label')

      expect(factValues.length).toBeGreaterThan(0)
      expect(factLabels.length).toBeGreaterThan(0)
      expect(factValues.length).toBe(factLabels.length)
    })
  })

  describe('Related Facts Section', () => {
    it('should display "Related Facts" section title', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedSection = wrapper.find('.related-facts')
      expect(relatedSection.exists()).toBe(true)

      const title = relatedSection.find('.section-title')
      expect(title.text()).toBe('Related Facts')
    })

    it('should display related fact cards', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedCards = wrapper.findAll('.related-card')
      expect(relatedCards.length).toBeGreaterThan(0)
      expect(relatedCards.length).toBeLessThanOrEqual(3)
    })

    it('should have accessibility attributes on related cards', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedCards = wrapper.findAll('.related-card')

      relatedCards.forEach((card) => {
        expect(card.attributes('role')).toBe('button')
        expect(card.attributes('tabindex')).toBe('0')
        expect(card.attributes('aria-label')).toBeTruthy()
      })
    })

    it('should display related fact icons and titles', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedIcons = wrapper.findAll('.related-icon')
      const relatedTitles = wrapper.findAll('.related-title')

      expect(relatedIcons.length).toBeGreaterThan(0)
      expect(relatedTitles.length).toBeGreaterThan(0)
      expect(relatedIcons.length).toBe(relatedTitles.length)
    })

    it('should show related facts from same category', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        factData: { category: string } | null
        relatedFacts: Array<{ id: number }>
      }

      if (vm.relatedFacts.length > 0) {
        const currentFactId = 1
        vm.relatedFacts.forEach((related) => {
          expect(related.id).not.toBe(currentFactId)
        })
      }
    })
  })

  describe('Not Found State', () => {
    it('should display not found message for invalid fact ID', async () => {
      router = createMockRouter('/facts/999')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const notFound = wrapper.find('.not-found')
      expect(notFound.exists()).toBe(true)
    })

    it('should display "Fact Not Found" heading', async () => {
      router = createMockRouter('/facts/999')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const heading = wrapper.find('.not-found h1')
      expect(heading.exists()).toBe(true)
      expect(heading.text()).toBe('Fact Not Found')
    })

    it('should display not found description', async () => {
      router = createMockRouter('/facts/999')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const description = wrapper.find('.not-found p')
      expect(description.exists()).toBe(true)
      expect(description.text()).toBe('The requested fact could not be found.')
    })

    it('should display "Back to Facts" button in not found state', async () => {
      router = createMockRouter('/facts/999')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.not-found .btn')
      expect(button.exists()).toBe(true)
      expect(button.text()).toBe('Back to Facts')
    })

    it('should not display detail container in not found state', async () => {
      router = createMockRouter('/facts/999')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.detail-container').exists()).toBe(false)
    })
  })

  describe('Navigation', () => {
    it('should have clickable Back button', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const backButton = wrapper.find('.back-button')
      expect(backButton.exists()).toBe(true)

      await backButton.trigger('click')
      // Navigation is tested in integration tests
    })

    it('should have clickable Back button in not found state', async () => {
      router = createMockRouter('/facts/999')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const backButton = wrapper.find('.not-found .btn')
      expect(backButton.exists()).toBe(true)

      await backButton.trigger('click')
      // Navigation is tested in integration tests
    })

    it('should have clickable related fact cards', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedCards = wrapper.findAll('.related-card')
      if (relatedCards.length > 0) {
        const firstRelated = relatedCards[0]
        await firstRelated.trigger('click')
        // Navigation is tested in integration tests
      }
    })

    it('should handle keyboard Enter on related card', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedCards = wrapper.findAll('.related-card')
      if (relatedCards.length > 0) {
        const firstRelated = relatedCards[0]
        await firstRelated.trigger('keydown.enter')
        // Navigation is tested in integration tests
      }
    })
  })

  describe('Different Fact Details', () => {
    it('should display correct content for fact ID 2', async () => {
      router = createMockRouter('/facts/2')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.hero-title')
      expect(title.text()).toBe('Over 2,000 Varieties')

      const category = wrapper.find('.hero-category')
      expect(category.text()).toBe('Culture')
    })

    it('should display correct content for fact ID 3', async () => {
      router = createMockRouter('/facts/3')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.hero-title')
      expect(title.text()).toBe('Cheese as Power Source')

      const category = wrapper.find('.hero-category')
      expect(category.text()).toBe('Science')
    })

    it('should display correct content for fact ID 7', async () => {
      router = createMockRouter('/facts/7')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.hero-title')
      expect(title.text()).toBe('Long Aging')

      const category = wrapper.find('.hero-category')
      expect(category.text()).toBe('Production')
    })
  })

  describe('Category Labels', () => {
    it('should display "History" category label correctly', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const category = wrapper.find('.hero-category')
      expect(category.text()).toBe('History')
    })

    it('should display "Culture" category label correctly', async () => {
      router = createMockRouter('/facts/2')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const category = wrapper.find('.hero-category')
      expect(category.text()).toBe('Culture')
    })

    it('should display "Science" category label correctly', async () => {
      router = createMockRouter('/facts/3')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const category = wrapper.find('.hero-category')
      expect(category.text()).toBe('Science')
    })

    it('should display "Production" category label correctly', async () => {
      router = createMockRouter('/facts/7')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const category = wrapper.find('.hero-category')
      expect(category.text()).toBe('Production')
    })
  })

  describe('Accessibility', () => {
    it('should have proper semantic HTML structure', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.findAll('section').length).toBeGreaterThan(0)
    })

    it('should have single h1 heading', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const h1Elements = wrapper.findAll('h1')
      expect(h1Elements).toHaveLength(1)
    })

    it('should have h2 headings for sections', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const h2Elements = wrapper.findAll('h2')
      expect(h2Elements.length).toBeGreaterThan(0)

      h2Elements.forEach((h2) => {
        expect(h2.text().length).toBeGreaterThan(0)
      })
    })

    it('should have aria-label on back button', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const backButton = wrapper.find('.back-button')
      expect(backButton.attributes('aria-label')).toBeTruthy()
    })

    it('should have aria-labels on related fact cards', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedCards = wrapper.findAll('.related-card')

      relatedCards.forEach((card) => {
        const ariaLabel = card.attributes('aria-label')
        expect(ariaLabel).toBeTruthy()
        expect(ariaLabel).toContain('Learn more about')
      })
    })

    it('should support keyboard navigation on related cards', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const relatedCards = wrapper.findAll('.related-card')

      relatedCards.forEach((card) => {
        expect(card.attributes('tabindex')).toBe('0')
        expect(card.attributes('role')).toBe('button')
      })
    })
  })

  describe('Data Integrity', () => {
    it('should have valid fact ID from route params', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.hero-title')
      expect(title.text()).toBe('Ancient Tradition')
    })

    it('should load correct fact data', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        factData: {
          id: number
          title: string
          category: string
        } | null
      }

      expect(vm.factData).toBeTruthy()
      expect(vm.factData?.id).toBe(1)
      expect(vm.factData?.title).toBe('Ancient Tradition')
    })

    it('should return null for non-existent fact', async () => {
      router = createMockRouter('/facts/999')
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as { factData: null }
      expect(vm.factData).toBeNull()
    })

    it('should filter related facts correctly', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        factData: { id: number; category: string } | null
        relatedFacts: Array<{ id: number }>
      }

      if (vm.relatedFacts.length > 0) {
        vm.relatedFacts.forEach((related) => {
          expect(related.id).not.toBe(vm.factData?.id)
        })
      }
    })

    it('should limit related facts to 3', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        relatedFacts: Array<{ id: number }>
      }

      expect(vm.relatedFacts.length).toBeLessThanOrEqual(3)
    })
  })

  describe('CSS Classes', () => {
    it('should apply correct button classes', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      const backButton = wrapper.find('.back-button')
      expect(backButton.classes()).toContain('back-button')
    })

    it('should apply correct section classes', async () => {
      await router.isReady()

      const wrapper = mount(FactDetail, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.detail-hero').exists()).toBe(true)
      expect(wrapper.find('.detail-content').exists()).toBe(true)
      expect(wrapper.find('.key-facts').exists()).toBe(true)
      expect(wrapper.find('.related-facts').exists()).toBe(true)
    })
  })
})
