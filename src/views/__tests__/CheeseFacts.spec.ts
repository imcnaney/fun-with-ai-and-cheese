/**
 * Unit tests for CheeseFacts component
 *
 * Tests component rendering, navigation, fact display,
 * categories, statistics, and accessibility with English text.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import CheeseFacts from '../CheeseFacts.vue'

const createMockRouter = () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: { template: '<div>Home</div>' } },
      { path: '/cheese-facts', name: 'cheese-facts', component: { template: '<div>Facts</div>' } },
      { path: '/facts/:id', name: 'fact-detail', component: { template: '<div>Detail</div>' } }
    ]
  })
  return router
}

describe('CheeseFacts', () => {
  let router: ReturnType<typeof createMockRouter>

  beforeEach(() => {
    router = createMockRouter()
  })

  describe('Component Rendering', () => {
    it('should render the component', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.cheese-facts').exists()).toBe(true)
    })

    it('should render all main sections', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.facts-hero').exists()).toBe(true)
      expect(wrapper.find('.facts-section').exists()).toBe(true)
      expect(wrapper.find('.stats-section').exists()).toBe(true)
      expect(wrapper.find('.fun-facts-section').exists()).toBe(true)
      expect(wrapper.find('.cta-section').exists()).toBe(true)
    })
  })

  describe('Hero Section', () => {
    it('should display hero title "Fascinating Cheese Facts"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.hero-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Fascinating Cheese Facts')
    })

    it('should display hero subtitle', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const subtitle = wrapper.find('.hero-subtitle')
      expect(subtitle.exists()).toBe(true)
      expect(subtitle.text()).toContain('Discover the amazing world of cheese')
    })

    it('should display cheese illustration', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const illustration = wrapper.find('.cheese-illustration')
      expect(illustration.exists()).toBe(true)
      expect(illustration.attributes('role')).toBe('img')
      expect(illustration.attributes('aria-label')).toBe('Cheese illustration')
    })
  })

  describe('Facts Section', () => {
    it('should display section title "Did You Know?"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.facts-section .section-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Did You Know?')
    })

    it('should display all 12 fact cards', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factCards = wrapper.findAll('.fact-card')
      expect(factCards).toHaveLength(12)
    })

    it('should display fact card with title "Ancient Tradition"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factTitles = wrapper.findAll('.fact-title')
      const titles = factTitles.map((t) => t.text())
      expect(titles).toContain('Ancient Tradition')
    })

    it('should display fact card with title "Over 2,000 Varieties"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factTitles = wrapper.findAll('.fact-title')
      const titles = factTitles.map((t) => t.text())
      expect(titles).toContain('Over 2,000 Varieties')
    })

    it('should display fact card with title "Cheese as Power Source"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factTitles = wrapper.findAll('.fact-title')
      const titles = factTitles.map((t) => t.text())
      expect(titles).toContain('Cheese as Power Source')
    })

    it('should display fact card with title "Good for Teeth"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factTitles = wrapper.findAll('.fact-title')
      const titles = factTitles.map((t) => t.text())
      expect(titles).toContain('Good for Teeth')
    })

    it('should display fact icons with aria-labels', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const icons = wrapper.findAll('.fact-icon')
      expect(icons).toHaveLength(12)

      icons.forEach((icon) => {
        expect(icon.attributes('role')).toBe('img')
        expect(icon.attributes('aria-label')).toBeTruthy()
      })
    })

    it('should display fact descriptions', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const descriptions = wrapper.findAll('.fact-description')
      expect(descriptions).toHaveLength(12)

      descriptions.forEach((desc) => {
        expect(desc.text().length).toBeGreaterThan(0)
      })
    })

    it('should display category labels', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const categories = wrapper.findAll('.fact-category')
      expect(categories).toHaveLength(12)

      const categoryTexts = categories.map((c) => c.text())
      expect(categoryTexts).toContain('History')
      expect(categoryTexts).toContain('Culture')
      expect(categoryTexts).toContain('Science')
      expect(categoryTexts).toContain('Production')
    })

    it('should apply correct category classes', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factCards = wrapper.findAll('.fact-card')
      const hasHistory = factCards.some((card) => card.classes().includes('category-history'))
      const hasCulture = factCards.some((card) => card.classes().includes('category-culture'))
      const hasScience = factCards.some((card) => card.classes().includes('category-science'))
      const hasProduction = factCards.some((card) => card.classes().includes('category-production'))

      expect(hasHistory).toBe(true)
      expect(hasCulture).toBe(true)
      expect(hasScience).toBe(true)
      expect(hasProduction).toBe(true)
    })

    it('should display "Learn More" buttons on all fact cards', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const learnMoreButtons = wrapper.findAll('.learn-more-btn')
      expect(learnMoreButtons).toHaveLength(12)

      learnMoreButtons.forEach((btn) => {
        expect(btn.text()).toContain('Learn More')
      })
    })

    it('should have aria-labels on Learn More buttons', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const learnMoreButtons = wrapper.findAll('.learn-more-btn')

      learnMoreButtons.forEach((btn) => {
        const ariaLabel = btn.attributes('aria-label')
        expect(ariaLabel).toBeTruthy()
        expect(ariaLabel).toContain('Learn more about')
      })
    })
  })

  describe('Statistics Section', () => {
    it('should display section title "Cheese by the Numbers"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.stats-section .section-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Cheese by the Numbers')
    })

    it('should display all 6 statistic cards', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const statCards = wrapper.findAll('.stat-card')
      expect(statCards).toHaveLength(6)
    })

    it('should display stat numbers', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const statNumbers = wrapper.findAll('.stat-number')
      expect(statNumbers).toHaveLength(6)

      const numbers = statNumbers.map((n) => n.text())
      expect(numbers).toContain('7,200')
      expect(numbers).toContain('2,000+')
      expect(numbers).toContain('27.3 kg')
      expect(numbers).toContain('36')
      expect(numbers).toContain('$500')
      expect(numbers).toContain('4%')
    })

    it('should display stat labels', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const statLabels = wrapper.findAll('.stat-label')
      expect(statLabels).toHaveLength(6)

      const labels = statLabels.map((l) => l.text())
      expect(labels).toContain('Years of Cheesemaking')
      expect(labels).toContain('Cheese Varieties Worldwide')
      expect(labels).toContain('Per Person/Year in Greece')
      expect(labels).toContain('Months Aging (Parmigiano)')
      expect(labels).toContain('Per Pound (Moose Cheese)')
      expect(labels).toContain('Stolen Per Year')
    })
  })

  describe('Fun Facts Section', () => {
    it('should display section title "Unbelievable but True!"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.fun-facts-section .section-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Unbelievable but True!')
    })

    it('should display all 6 fun facts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const funFacts = wrapper.findAll('.fun-fact-item')
      expect(funFacts).toHaveLength(6)
    })

    it('should display fun fact icons', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const icons = wrapper.findAll('.fun-fact-icon')
      expect(icons).toHaveLength(6)

      icons.forEach((icon) => {
        expect(icon.text().length).toBeGreaterThan(0)
      })
    })

    it('should display fun fact texts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const texts = wrapper.findAll('.fun-fact-text')
      expect(texts).toHaveLength(6)

      texts.forEach((text) => {
        expect(text.text().length).toBeGreaterThan(0)
      })
    })
  })

  describe('CTA Section', () => {
    it('should display CTA title "Ready to Discover More Cheese?"', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.cta-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Ready to Discover More Cheese?')
    })

    it('should display CTA description', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const description = wrapper.find('.cta-description')
      expect(description.exists()).toBe(true)
      expect(description.text()).toContain('Return to the homepage')
    })

    it('should display "Back to Home" button', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.cta-section .btn')
      expect(button.exists()).toBe(true)
      expect(button.text()).toBe('Back to Home')
    })

    it('should have aria-label on Back to Home button', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.cta-section .btn')
      expect(button.attributes('aria-label')).toBe('Back to homepage')
    })
  })

  describe('User Interactions', () => {
    it('should have clickable Back to Home button', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.cta-section .btn')
      expect(button.exists()).toBe(true)
      expect(button.text()).toBe('Back to Home')
    })

    it('should have clickable Learn More buttons', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const learnMoreButtons = wrapper.findAll('.learn-more-btn')
      expect(learnMoreButtons).toHaveLength(12)

      const firstButton = learnMoreButtons[0]
      expect(firstButton.exists()).toBe(true)
      expect(firstButton.text()).toContain('Learn More')
    })

    it('should have interactive fact cards', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factCards = wrapper.findAll('.fact-card')
      expect(factCards).toHaveLength(12)

      factCards.forEach((card) => {
        expect(card.find('.learn-more-btn').exists()).toBe(true)
      })
    })
  })

  describe('Accessibility', () => {
    it('should have proper semantic HTML structure', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.findAll('section')).toHaveLength(5)
      expect(wrapper.findAll('article')).toHaveLength(12)
    })

    it('should have single h1 heading', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const h1Elements = wrapper.findAll('h1')
      expect(h1Elements).toHaveLength(1)
    })

    it('should have descriptive h2 headings for sections', async () => {
      const wrapper = mount(CheeseFacts, {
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

    it('should have h3 headings for fact titles', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const h3Elements = wrapper.findAll('.fact-title')
      expect(h3Elements).toHaveLength(12)

      h3Elements.forEach((h3) => {
        expect(h3.element.tagName).toBe('H3')
      })
    })

    it('should have aria-labels on all icons', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const factIcons = wrapper.findAll('.fact-icon')

      factIcons.forEach((icon) => {
        expect(icon.attributes('aria-label')).toBeTruthy()
      })
    })

    it('should have descriptive aria-labels on buttons', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const learnMoreButtons = wrapper.findAll('.learn-more-btn')

      learnMoreButtons.forEach((btn) => {
        const ariaLabel = btn.attributes('aria-label')
        expect(ariaLabel).toBeTruthy()
        expect(ariaLabel?.length ?? 0).toBeGreaterThan(0)
      })
    })
  })

  describe('Data Integrity', () => {
    it('should have 12 cheese facts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as { cheeseFacts: unknown[] }
      expect(vm.cheeseFacts).toHaveLength(12)
    })

    it('should have 6 statistics', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as { statistics: unknown[] }
      expect(vm.statistics).toHaveLength(6)
    })

    it('should have 6 fun facts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as { funFacts: unknown[] }
      expect(vm.funFacts).toHaveLength(6)
    })

    it('should have properly structured fact objects', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        cheeseFacts: Array<{
          id: number
          icon: string
          iconLabel: string
          title: string
          description: string
          category: string
          categoryLabel: string
        }>
      }

      vm.cheeseFacts.forEach((fact) => {
        expect(fact).toHaveProperty('id')
        expect(fact).toHaveProperty('icon')
        expect(fact).toHaveProperty('iconLabel')
        expect(fact).toHaveProperty('title')
        expect(fact).toHaveProperty('description')
        expect(fact).toHaveProperty('category')
        expect(fact).toHaveProperty('categoryLabel')
      })
    })

    it('should have valid category values', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        cheeseFacts: Array<{ category: string }>
      }

      const validCategories = ['history', 'science', 'culture', 'production']

      vm.cheeseFacts.forEach((fact) => {
        expect(validCategories).toContain(fact.category)
      })
    })

    it('should have properly structured statistic objects', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        statistics: Array<{
          id: number
          number: string
          label: string
        }>
      }

      vm.statistics.forEach((stat) => {
        expect(stat).toHaveProperty('id')
        expect(stat).toHaveProperty('number')
        expect(stat).toHaveProperty('label')
      })
    })

    it('should have properly structured fun fact objects', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        funFacts: Array<{
          id: number
          icon: string
          text: string
        }>
      }

      vm.funFacts.forEach((funFact) => {
        expect(funFact).toHaveProperty('id')
        expect(funFact).toHaveProperty('icon')
        expect(funFact).toHaveProperty('text')
      })
    })
  })

  describe('Category Distribution', () => {
    it('should have history category facts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        cheeseFacts: Array<{ category: string }>
      }

      const historyFacts = vm.cheeseFacts.filter((f) => f.category === 'history')
      expect(historyFacts.length).toBeGreaterThan(0)
    })

    it('should have culture category facts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        cheeseFacts: Array<{ category: string }>
      }

      const cultureFacts = vm.cheeseFacts.filter((f) => f.category === 'culture')
      expect(cultureFacts.length).toBeGreaterThan(0)
    })

    it('should have science category facts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        cheeseFacts: Array<{ category: string }>
      }

      const scienceFacts = vm.cheeseFacts.filter((f) => f.category === 'science')
      expect(scienceFacts.length).toBeGreaterThan(0)
    })

    it('should have production category facts', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const vm = wrapper.vm as unknown as {
        cheeseFacts: Array<{ category: string }>
      }

      const productionFacts = vm.cheeseFacts.filter((f) => f.category === 'production')
      expect(productionFacts.length).toBeGreaterThan(0)
    })
  })

  describe('CSS Classes', () => {
    it('should apply correct button classes', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.btn-primary')
      expect(button.classes()).toContain('btn')
      expect(button.classes()).toContain('btn-primary')
    })

    it('should apply correct section classes', async () => {
      const wrapper = mount(CheeseFacts, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.facts-section').exists()).toBe(true)
      expect(wrapper.find('.stats-section').exists()).toBe(true)
      expect(wrapper.find('.fun-facts-section').exists()).toBe(true)
      expect(wrapper.find('.cta-section').exists()).toBe(true)
    })
  })
})
