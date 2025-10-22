/**
 * Integration tests for Landing Page
 *
 * End-to-end tests for the landing page including user flows,
 * accessibility checks, and visual regression testing.
 */
import { test, expect } from '@playwright/test'

test.describe('Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test.describe('Page Load and SEO', () => {
    test('should load the page successfully', async ({ page }) => {
      await expect(page).toHaveTitle(/German Cheese Shop/)
    })

    test('should have correct HTML lang attribute', async ({ page }) => {
      const html = page.locator('html')
      await expect(html).toHaveAttribute('lang', 'en')
    })

    test('should have viewport meta tag for mobile responsiveness', async ({ page }) => {
      const viewport = page.locator('meta[name="viewport"]')
      await expect(viewport).toHaveAttribute('content', /width=device-width/)
    })
  })

  test.describe('Hero Section', () => {
    test('should display the main heading', async ({ page }) => {
      const heading = page.locator('.title-line')
      await expect(heading).toBeVisible()
      await expect(heading).toHaveText('German Cheese Shop')
    })

    test('should display the subtitle', async ({ page }) => {
      const subtitle = page.locator('.title-subtitle')
      await expect(subtitle).toBeVisible()
      await expect(subtitle).toHaveText('Tradition Meets Flavor')
    })

    test('should display hero description', async ({ page }) => {
      const description = page.locator('.hero-description')
      await expect(description).toBeVisible()
      await expect(description).toContainText('Discover Germany')
    })

    test('should have two action buttons', async ({ page }) => {
      const exploreButton = page.locator('.hero-actions .btn-primary')
      const learnMoreButton = page.locator('.hero-actions .btn-secondary')

      await expect(exploreButton).toBeVisible()
      await expect(learnMoreButton).toBeVisible()
      await expect(exploreButton).toHaveText('Explore Cheeses')
      await expect(learnMoreButton).toHaveText('Learn More')
    })

    test('should display cheese illustration', async ({ page }) => {
      const illustration = page.locator('.cave-scene')
      await expect(illustration).toBeVisible()
    })

    test('should display welcome buffet table', async ({ page }) => {
      const buffetTable = page.locator('.buffet-table')
      await expect(buffetTable).toBeVisible()
      await expect(buffetTable).toHaveAttribute(
        'aria-label',
        'Welcome buffet with cheese and refreshments'
      )
    })
  })

  test.describe('Features Section', () => {
    test('should display features section title', async ({ page }) => {
      const title = page.locator('.features .section-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Why German Cheese Shop?')
    })

    test('should display all 4 feature cards', async ({ page }) => {
      const featureCards = page.locator('.feature-card')
      await expect(featureCards).toHaveCount(4)
    })

    test('should display feature icons and titles', async ({ page }) => {
      const firstFeature = page.locator('.feature-card').first()
      const icon = firstFeature.locator('.feature-icon')
      const title = firstFeature.locator('.feature-title')
      const description = firstFeature.locator('.feature-description')

      await expect(icon).toBeVisible()
      await expect(title).toBeVisible()
      await expect(description).toBeVisible()
      await expect(title).toHaveText('100% Handcrafted')
    })

    test('should have hover effects on feature cards', async ({ page }) => {
      const firstFeature = page.locator('.feature-card').first()

      const box1 = await firstFeature.boundingBox()
      await firstFeature.hover()

      // Wait for animation
      await page.waitForTimeout(300)

      const box2 = await firstFeature.boundingBox()

      // Check that element moved up (y position decreased)
      expect(box2?.y).toBeLessThan(box1?.y ?? 0)
    })
  })

  test.describe('Cheese Showcase Section', () => {
    test('should display showcase section title', async ({ page }) => {
      const title = page.locator('.cheese-showcase .section-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Our Most Popular Varieties')
    })

    test('should display all 3 cheese cards', async ({ page }) => {
      const cheeseCards = page.locator('.cheese-card')
      await expect(cheeseCards).toHaveCount(3)
    })

    test('should display cheese information correctly', async ({ page }) => {
      const firstCheese = page.locator('.cheese-card').first()
      const name = firstCheese.locator('.cheese-name')
      const region = firstCheese.locator('.cheese-region')
      const description = firstCheese.locator('.cheese-description')
      const tags = firstCheese.locator('.cheese-tag')

      await expect(name).toHaveText('Allgäu Emmental')
      await expect(region).toHaveText('Bavaria')
      await expect(description).toBeVisible()
      await expect(tags).toHaveCount(3)
    })

    test('should be clickable and interactive', async ({ page }) => {
      const firstCheese = page.locator('.cheese-card').first()

      await expect(firstCheese).toHaveAttribute('role', 'button')
      await expect(firstCheese).toHaveAttribute('tabindex', '0')

      await firstCheese.click()
      // Click handler exists but doesn't navigate yet (TODO implementation)
    })
  })

  test.describe('CTA Section', () => {
    test('should display CTA section', async ({ page }) => {
      const ctaSection = page.locator('.cta-section')
      await expect(ctaSection).toBeVisible()
    })

    test('should display CTA content', async ({ page }) => {
      const title = page.locator('.cta-title')
      const description = page.locator('.cta-description')
      const button = page.locator('.cta-section .btn')

      await expect(title).toBeVisible()
      await expect(title).toContainText('Ready for Authentic')
      await expect(description).toContainText('free shipping on orders over €50')
      await expect(button).toHaveText('Shop Now')
    })

    test('should have clickable CTA button', async ({ page }) => {
      const button = page.locator('.cta-section .btn')
      await expect(button).toBeVisible()
      await button.click()
      // Click handler exists but doesn't navigate yet (TODO implementation)
    })
  })

  test.describe('Accessibility', () => {
    test('should have proper heading hierarchy', async ({ page }) => {
      const h1 = page.locator('h1')
      const h2s = page.locator('h2')

      await expect(h1).toHaveCount(1)
      await expect(h2s.first()).toBeVisible()
    })

    test('should have ARIA labels on feature icons', async ({ page }) => {
      const featureIcons = page.locator('.feature-icon')
      const firstIcon = featureIcons.first()

      await expect(firstIcon).toHaveAttribute('aria-label')
    })

    test('should support keyboard navigation on cheese cards', async ({ page }) => {
      const firstCheese = page.locator('.cheese-card').first()

      await firstCheese.focus()
      await expect(firstCheese).toBeFocused()

      await page.keyboard.press('Enter')
      // Should trigger click handler
    })

    test('should have focus indicators on interactive elements', async ({ page }) => {
      const exploreButton = page.locator('.hero-actions .btn-primary')

      await exploreButton.focus()
      await expect(exploreButton).toBeFocused()

      // Check that button has focus styles (outline)
      const outline = await exploreButton.evaluate((el) => {
        return window.getComputedStyle(el).outline
      })

      expect(outline).not.toBe('none')
    })

    test('should have descriptive button text', async ({ page }) => {
      const buttons = page.locator('button')

      for (const button of await buttons.all()) {
        const text = await button.textContent()
        expect(text?.trim().length).toBeGreaterThan(0)
      }
    })
  })

  test.describe('Responsive Design', () => {
    test('should be responsive on mobile viewport', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 })

      const hero = page.locator('.hero')
      const title = page.locator('.title-line')

      await expect(hero).toBeVisible()
      await expect(title).toBeVisible()
    })

    test('should be responsive on tablet viewport', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 })

      const featuresGrid = page.locator('.features-grid')
      await expect(featuresGrid).toBeVisible()
    })

    test('should be responsive on desktop viewport', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 })

      const cheeseGrid = page.locator('.cheese-grid')
      await expect(cheeseGrid).toBeVisible()
    })

    test('should stack hero content on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 })

      const hero = page.locator('.hero')
      const flexDirection = await hero.evaluate((el) => {
        return window.getComputedStyle(el).flexDirection
      })

      expect(flexDirection).toBe('column')
    })
  })

  test.describe('Visual Elements', () => {
    test('should display cave scene illustration', async ({ page }) => {
      const caveScene = page.locator('.cave-scene')
      await expect(caveScene).toBeVisible()
    })

    test('should display cheese protector animation', async ({ page }) => {
      const cheeseProtector = page.locator('.cheese-protector')
      await expect(cheeseProtector).toBeVisible()

      // Check that element has animation
      const animation = await cheeseProtector.evaluate((el) => {
        return window.getComputedStyle(el).animation
      })

      expect(animation).toContain('dwarfIdle')
    })
  })

  test.describe('User Interactions', () => {
    test('should handle multiple button clicks', async ({ page }) => {
      const exploreButton = page.locator('.hero-actions .btn-primary')

      // Explore button doesn't navigate (TODO implementation)
      // Test that it can be clicked multiple times without error
      await exploreButton.click()
      await exploreButton.click()
      await exploreButton.click()

      // Button should remain functional after multiple clicks
      await expect(exploreButton).toBeEnabled()
    })

    test('should highlight cheese cards on hover', async ({ page }) => {
      const firstCheese = page.locator('.cheese-card').first()

      await firstCheese.hover()
      await page.waitForTimeout(300)

      // Check for hover effect (border color change)
      const borderColor = await firstCheese.evaluate((el) => {
        return window.getComputedStyle(el).borderColor
      })

      expect(borderColor).not.toBe('transparent')
    })
  })

  test.describe('Performance', () => {
    test('should load all critical content within reasonable time', async ({ page }) => {
      const startTime = Date.now()
      await page.goto('/')

      const hero = page.locator('.hero')
      await expect(hero).toBeVisible()

      const loadTime = Date.now() - startTime
      expect(loadTime).toBeLessThan(3000) // Should load in under 3 seconds
    })

    test('should have smooth animations', async ({ page }) => {
      const title = page.locator('.title-line')

      // Check that animation duration is set
      const animationDuration = await title.evaluate((el) => {
        return window.getComputedStyle(el).animationDuration
      })

      expect(animationDuration).not.toBe('0s')
    })
  })
})
