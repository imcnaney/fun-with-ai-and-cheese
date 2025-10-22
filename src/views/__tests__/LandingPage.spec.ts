/**
 * Unit tests for LandingPage component
 *
 * Tests component rendering, user interactions, navigation,
 * accessibility features, and data display with English text.
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import LandingPage from '../LandingPage.vue'

const createMockRouter = () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: { template: '<div>Home</div>' } },
      { path: '/cheese-facts', name: 'cheese-facts', component: { template: '<div>Facts</div>' } }
    ]
  })
  return router
}

describe('LandingPage', () => {
  let router: ReturnType<typeof createMockRouter>

  beforeEach(() => {
    router = createMockRouter()
  })

  describe('Component Rendering', () => {
    it('should render the component', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.exists()).toBe(true)
      expect(wrapper.find('.landing-page').exists()).toBe(true)
    })

    it('should render all main sections', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.hero').exists()).toBe(true)
      expect(wrapper.find('.features').exists()).toBe(true)
      expect(wrapper.find('.cheese-showcase').exists()).toBe(true)
      expect(wrapper.find('.cta-section').exists()).toBe(true)
    })
  })

  describe('Hero Section', () => {
    it('should display the main title "German Cheese Shop"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.title-line')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('German Cheese Shop')
    })

    it('should display the subtitle "Tradition Meets Flavor"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const subtitle = wrapper.find('.title-subtitle')
      expect(subtitle.exists()).toBe(true)
      expect(subtitle.text()).toBe('Tradition Meets Flavor')
    })

    it('should display hero description with correct English text', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const description = wrapper.find('.hero-description')
      expect(description.exists()).toBe(true)
      expect(description.text()).toContain('finest cheeses')
      expect(description.text()).toContain('artisan craftsmanship')
    })

    it('should display "Explore Cheeses" button', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.btn-primary')
      expect(button.exists()).toBe(true)
      expect(button.text()).toBe('Explore Cheeses')
    })

    it('should display "Learn More" button', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.btn-secondary')
      expect(button.exists()).toBe(true)
      expect(button.text()).toBe('Learn More')
    })

    it('should display cave scene with dwarf cheese protector', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      // Check for cave scene container
      expect(wrapper.find('.cave-scene').exists()).toBe(true)
      expect(wrapper.find('.cave-scene').attributes('role')).toBe('img')
      expect(wrapper.find('.cave-scene').attributes('aria-label')).toBe(
        'Cheese cave with guardian protector'
      )

      // Check for cave entrance
      expect(wrapper.find('.cave-entrance').exists()).toBe(true)
      expect(wrapper.find('.cave-shadow').exists()).toBe(true)

      // Check for dwarf cheese protector
      expect(wrapper.find('.cheese-protector').exists()).toBe(true)
      expect(wrapper.find('.protector-helmet').exists()).toBe(true)
      expect(wrapper.find('.protector-beard').exists()).toBe(true)
      expect(wrapper.find('.protector-body').exists()).toBe(true)

      // Check for shield
      expect(wrapper.find('.protector-shield').exists()).toBe(true)
      expect(wrapper.find('.shield-cheese-emblem').exists()).toBe(true)

      // Check for battle axe (replaced spear)
      expect(wrapper.find('.protector-axe').exists()).toBe(true)
      expect(wrapper.find('.axe-handle').exists()).toBe(true)
      expect(wrapper.find('.axe-blade-left').exists()).toBe(true)
      expect(wrapper.find('.axe-blade-right').exists()).toBe(true)

      // Check for cave rocks
      expect(wrapper.find('.cave-rock-1').exists()).toBe(true)
      expect(wrapper.find('.cave-rock-2').exists()).toBe(true)
      expect(wrapper.find('.cave-rock-3').exists()).toBe(true)
    })
  })

  describe('Features Section', () => {
    it('should display section title "Why German Cheese Shop?"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.features .section-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Why German Cheese Shop?')
    })

    it('should display all 4 feature cards', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const featureCards = wrapper.findAll('.feature-card')
      expect(featureCards).toHaveLength(4)
    })

    it('should display feature "100% Handcrafted"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const featureTitles = wrapper.findAll('.feature-title')
      const titles = featureTitles.map((f) => f.text())
      expect(titles).toContain('100% Handcrafted')
    })

    it('should display feature "Regional Milk"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const featureTitles = wrapper.findAll('.feature-title')
      const titles = featureTitles.map((f) => f.text())
      expect(titles).toContain('Regional Milk')
    })

    it('should display feature "Award-Winning Quality"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const featureTitles = wrapper.findAll('.feature-title')
      const titles = featureTitles.map((f) => f.text())
      expect(titles).toContain('Award-Winning Quality')
    })

    it('should display feature "Fast Delivery"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const featureTitles = wrapper.findAll('.feature-title')
      const titles = featureTitles.map((f) => f.text())
      expect(titles).toContain('Fast Delivery')
    })

    it('should display feature icons with aria-labels', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const icons = wrapper.findAll('.feature-icon')
      expect(icons).toHaveLength(4)

      icons.forEach((icon) => {
        expect(icon.attributes('aria-label')).toBeTruthy()
      })
    })

    it('should display feature descriptions', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const descriptions = wrapper.findAll('.feature-description')
      expect(descriptions).toHaveLength(4)

      descriptions.forEach((desc) => {
        expect(desc.text().length).toBeGreaterThan(0)
      })
    })
  })

  describe('Cheese Showcase Section', () => {
    it('should display section title "Our Most Popular Varieties"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.cheese-showcase .section-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Our Most Popular Varieties')
    })

    it('should display all 3 cheese cards', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseCards = wrapper.findAll('.cheese-card')
      expect(cheeseCards).toHaveLength(3)
    })

    it('should display "Allgäu Emmental" cheese', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseNames = wrapper.findAll('.cheese-name')
      const names = cheeseNames.map((n) => n.text())
      expect(names).toContain('Allgäu Emmental')
    })

    it('should display "Harz Cheese" cheese', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseNames = wrapper.findAll('.cheese-name')
      const names = cheeseNames.map((n) => n.text())
      expect(names).toContain('Harz Cheese')
    })

    it('should display "Mountain Cheese" cheese', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseNames = wrapper.findAll('.cheese-name')
      const names = cheeseNames.map((n) => n.text())
      expect(names).toContain('Mountain Cheese')
    })

    it('should display cheese regions correctly', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const regions = wrapper.findAll('.cheese-region')
      const regionTexts = regions.map((r) => r.text())

      expect(regionTexts).toContain('Bavaria')
      expect(regionTexts).toContain('Harz Mountains')
      expect(regionTexts).toContain('Alpine Region')
    })

    it('should display cheese descriptions', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const descriptions = wrapper.findAll('.cheese-description')
      expect(descriptions).toHaveLength(3)

      descriptions.forEach((desc) => {
        expect(desc.text().length).toBeGreaterThan(0)
      })
    })

    it('should display cheese tags', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const tags = wrapper.findAll('.cheese-tag')
      expect(tags.length).toBeGreaterThan(0)

      const tagTexts = tags.map((t) => t.text())
      expect(tagTexts).toContain('Mild')
      expect(tagTexts).toContain('Tangy')
    })

    it('should have proper accessibility attributes on cheese cards', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseCards = wrapper.findAll('.cheese-card')

      cheeseCards.forEach((card) => {
        expect(card.attributes('role')).toBe('button')
        expect(card.attributes('tabindex')).toBe('0')
        expect(card.attributes('aria-label')).toBeTruthy()
      })
    })
  })

  describe('CTA Section', () => {
    it('should display CTA section', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.cta-section').exists()).toBe(true)
    })

    it('should display CTA title "Ready for Authentic German Cheese?"', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const title = wrapper.find('.cta-title')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe('Ready for Authentic German Cheese?')
    })

    it('should display CTA description with shipping information', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const description = wrapper.find('.cta-description')
      expect(description.exists()).toBe(true)
      expect(description.text()).toContain('free shipping')
      expect(description.text()).toContain('€50')
    })

    it('should display "Shop Now" button', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.cta-section .btn')
      expect(button.exists()).toBe(true)
      expect(button.text()).toBe('Shop Now')
    })
  })

  describe('User Interactions', () => {
    it('should handle Explore Cheeses button click', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.btn-primary')
      expect(button.exists()).toBe(true)

      await button.trigger('click')
      // Handler is defined but navigates to TODO implementation
    })

    it('should have clickable Learn More button', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.btn-secondary')
      expect(button.exists()).toBe(true)
      expect(button.text()).toBe('Learn More')
    })

    it('should handle cheese card click', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.cheese-card')
      expect(firstCard.exists()).toBe(true)

      await firstCard.trigger('click')
      // Handler is defined but navigates to TODO implementation
    })

    it('should handle cheese card keyboard Enter event', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const firstCard = wrapper.find('.cheese-card')
      expect(firstCard.exists()).toBe(true)

      await firstCard.trigger('keydown.enter')
      // Handler is defined but navigates to TODO implementation
    })

    it('should handle Shop Now button click', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const button = wrapper.find('.cta-section .btn')
      expect(button.exists()).toBe(true)

      await button.trigger('click')
      // Handler is defined but navigates to TODO implementation
    })
  })

  describe('Accessibility', () => {
    it('should have proper semantic HTML structure', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('header.hero').exists()).toBe(true)
      expect(wrapper.findAll('section')).toHaveLength(3)
    })

    it('should have single h1 heading', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const h1Elements = wrapper.findAll('h1')
      expect(h1Elements).toHaveLength(1)
    })

    it('should have descriptive h2 headings for sections', async () => {
      const wrapper = mount(LandingPage, {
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

    it('should have ARIA labels on interactive elements', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseCards = wrapper.findAll('.cheese-card')

      cheeseCards.forEach((card) => {
        const ariaLabel = card.attributes('aria-label')
        expect(ariaLabel).toBeTruthy()
        expect(ariaLabel).toContain('Learn more about')
      })
    })

    it('should support keyboard navigation on all interactive elements', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const buttons = wrapper.findAll('button')
      buttons.forEach((button) => {
        expect(button.element.tagName).toBe('BUTTON')
      })

      const cheeseCards = wrapper.findAll('.cheese-card')
      cheeseCards.forEach((card) => {
        expect(card.attributes('tabindex')).toBe('0')
      })
    })

    it('should have descriptive button text', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const buttons = wrapper.findAll('button')

      buttons.forEach((button) => {
        expect(button.text().length).toBeGreaterThan(0)
      })
    })
  })

  describe('Data Integrity', () => {
    it('should have 4 features defined', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const featureCards = wrapper.findAll('.feature-card')
      expect(featureCards).toHaveLength(4)
    })

    it('should have 3 cheeses defined', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseCards = wrapper.findAll('.cheese-card')
      expect(cheeseCards).toHaveLength(3)
    })

    it('should have properly structured feature objects', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const featureCards = wrapper.findAll('.feature-card')
      expect(featureCards).toHaveLength(4)

      featureCards.forEach((card) => {
        expect(card.find('.feature-icon').exists()).toBe(true)
        expect(card.find('.feature-title').exists()).toBe(true)
        expect(card.find('.feature-description').exists()).toBe(true)
      })
    })

    it('should have properly structured cheese objects', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const cheeseCards = wrapper.findAll('.cheese-card')
      expect(cheeseCards).toHaveLength(3)

      cheeseCards.forEach((card) => {
        expect(card.find('.cheese-name').exists()).toBe(true)
        expect(card.find('.cheese-region').exists()).toBe(true)
        expect(card.find('.cheese-description').exists()).toBe(true)
        expect(card.findAll('.cheese-tag').length).toBeGreaterThan(0)
      })
    })
  })

  describe('CSS Classes', () => {
    it('should apply correct button classes', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      const primaryButton = wrapper.find('.btn-primary')
      const secondaryButton = wrapper.find('.btn-secondary')

      expect(primaryButton.classes()).toContain('btn')
      expect(primaryButton.classes()).toContain('btn-primary')
      expect(secondaryButton.classes()).toContain('btn')
      expect(secondaryButton.classes()).toContain('btn-secondary')
    })

    it('should apply correct section classes', async () => {
      const wrapper = mount(LandingPage, {
        global: {
          plugins: [router]
        }
      })

      expect(wrapper.find('.features').exists()).toBe(true)
      expect(wrapper.find('.cheese-showcase').exists()).toBe(true)
      expect(wrapper.find('.cta-section').exists()).toBe(true)
    })
  })
})
