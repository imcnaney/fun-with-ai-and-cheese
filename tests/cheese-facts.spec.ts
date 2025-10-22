/**
 * Integration tests for Cheese Facts feature
 *
 * End-to-end tests for the cheese facts pages including navigation,
 * fact display, detail pages, accessibility, and user interactions
 * with English text throughout.
 */
import { test, expect } from '@playwright/test'

test.describe('Cheese Facts Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/cheese-facts')
  })

  test.describe('Page Load and SEO', () => {
    test('should load the cheese facts page successfully', async ({ page }) => {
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
    test('should display hero title "Fascinating Cheese Facts"', async ({ page }) => {
      const title = page.locator('.hero-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Fascinating Cheese Facts')
    })

    test('should display hero subtitle', async ({ page }) => {
      const subtitle = page.locator('.hero-subtitle')
      await expect(subtitle).toBeVisible()
      await expect(subtitle).toContainText('Discover the amazing world of cheese')
    })

    test('should display cheese illustration', async ({ page }) => {
      const illustration = page.locator('.cheese-illustration')
      await expect(illustration).toBeVisible()
      await expect(illustration).toHaveAttribute('role', 'img')
      await expect(illustration).toHaveAttribute('aria-label', 'Cheese illustration')
    })
  })

  test.describe('Facts Section', () => {
    test('should display section title "Did You Know?"', async ({ page }) => {
      const title = page.locator('.facts-section .section-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Did You Know?')
    })

    test('should display all 12 fact cards', async ({ page }) => {
      const factCards = page.locator('.fact-card')
      await expect(factCards).toHaveCount(12)
    })

    test('should display fact titles with English text', async ({ page }) => {
      const factTitles = page.locator('.fact-title')

      await expect(factTitles.nth(0)).toContainText('Ancient Tradition')
      await expect(factTitles.nth(1)).toContainText('Over 2,000 Varieties')
      await expect(factTitles.nth(2)).toContainText('Cheese as Power Source')
      await expect(factTitles.nth(3)).toContainText('Good for Teeth')
    })

    test('should display fact icons with aria-labels', async ({ page }) => {
      const icons = page.locator('.fact-icon')
      const firstIcon = icons.first()

      await expect(icons).toHaveCount(12)
      await expect(firstIcon).toHaveAttribute('role', 'img')
      await expect(firstIcon).toHaveAttribute('aria-label')
    })

    test('should display fact descriptions in English', async ({ page }) => {
      const descriptions = page.locator('.fact-description')
      const firstDesc = descriptions.first()

      await expect(descriptions).toHaveCount(12)
      await expect(firstDesc).toBeVisible()

      const text = await firstDesc.textContent()
      expect(text?.length ?? 0).toBeGreaterThan(20)
    })

    test('should display category labels in English', async ({ page }) => {
      const categories = page.locator('.fact-category')

      await expect(categories).toHaveCount(12)

      const categoryTexts = await categories.allTextContents()
      expect(categoryTexts).toContain('History')
      expect(categoryTexts).toContain('Culture')
      expect(categoryTexts).toContain('Science')
      expect(categoryTexts).toContain('Production')
    })

    test('should apply category-specific styling', async ({ page }) => {
      const historyCard = page.locator('.fact-card.category-history').first()
      const scienceCard = page.locator('.fact-card.category-science').first()

      await expect(historyCard).toBeVisible()
      await expect(scienceCard).toBeVisible()
    })

    test('should display "Learn More" buttons on all cards', async ({ page }) => {
      const learnMoreButtons = page.locator('.learn-more-btn')

      await expect(learnMoreButtons).toHaveCount(12)

      const buttonTexts = await learnMoreButtons.allTextContents()
      buttonTexts.forEach((text) => {
        expect(text).toContain('Learn More')
      })
    })

    test('should have aria-labels on Learn More buttons', async ({ page }) => {
      const learnMoreButtons = page.locator('.learn-more-btn')
      const firstButton = learnMoreButtons.first()

      const ariaLabel = await firstButton.getAttribute('aria-label')
      expect(ariaLabel).toBeTruthy()
      expect(ariaLabel).toContain('Learn more about')
    })

    test('should have hover effect on fact cards', async ({ page }) => {
      const firstCard = page.locator('.fact-card').first()

      const box1 = await firstCard.boundingBox()
      await firstCard.hover()
      await page.waitForTimeout(300)

      const box2 = await firstCard.boundingBox()

      expect(box2?.y).toBeLessThan(box1?.y ?? 0)
    })
  })

  test.describe('Statistics Section', () => {
    test('should display section title "Cheese by the Numbers"', async ({ page }) => {
      const title = page.locator('.stats-section .section-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Cheese by the Numbers')
    })

    test('should display all 6 statistic cards', async ({ page }) => {
      const statCards = page.locator('.stat-card')
      await expect(statCards).toHaveCount(6)
    })

    test('should display correct stat numbers', async ({ page }) => {
      const statNumbers = page.locator('.stat-number')

      await expect(statNumbers).toHaveCount(6)

      const numbers = await statNumbers.allTextContents()
      expect(numbers).toContain('7,200')
      expect(numbers).toContain('2,000+')
      expect(numbers).toContain('27.3 kg')
      expect(numbers).toContain('36')
      expect(numbers).toContain('$500')
      expect(numbers).toContain('4%')
    })

    test('should display correct stat labels in English', async ({ page }) => {
      const statLabels = page.locator('.stat-label')

      await expect(statLabels).toHaveCount(6)

      const labels = await statLabels.allTextContents()
      expect(labels).toContain('Years of Cheesemaking')
      expect(labels).toContain('Cheese Varieties Worldwide')
      expect(labels).toContain('Per Person/Year in Greece')
      expect(labels).toContain('Months Aging (Parmigiano)')
      expect(labels).toContain('Per Pound (Moose Cheese)')
      expect(labels).toContain('Stolen Per Year')
    })

    test('should have hover effect on stat cards', async ({ page }) => {
      const firstStat = page.locator('.stat-card').first()

      await firstStat.hover()
      await page.waitForTimeout(300)

      const transform = await firstStat.evaluate((el) => {
        return window.getComputedStyle(el).transform
      })

      expect(transform).not.toBe('none')
    })
  })

  test.describe('Fun Facts Section', () => {
    test('should display section title "Unbelievable but True!"', async ({ page }) => {
      const title = page.locator('.fun-facts-section .section-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Unbelievable but True!')
    })

    test('should display all 6 fun facts', async ({ page }) => {
      const funFacts = page.locator('.fun-fact-item')
      await expect(funFacts).toHaveCount(6)
    })

    test('should display fun fact icons', async ({ page }) => {
      const icons = page.locator('.fun-fact-icon')
      await expect(icons).toHaveCount(6)

      const firstIcon = icons.first()
      const iconText = await firstIcon.textContent()
      expect(iconText?.length ?? 0).toBeGreaterThan(0)
    })

    test('should display fun fact texts in English', async ({ page }) => {
      const texts = page.locator('.fun-fact-text')
      await expect(texts).toHaveCount(6)

      const firstText = texts.first()
      const content = await firstText.textContent()
      expect(content?.length ?? 0).toBeGreaterThan(20)
    })

    test('should have hover effect on fun fact items', async ({ page }) => {
      const firstFunFact = page.locator('.fun-fact-item').first()

      const box1 = await firstFunFact.boundingBox()
      await firstFunFact.hover()
      await page.waitForTimeout(300)

      const box2 = await firstFunFact.boundingBox()

      expect(box2?.x).toBeGreaterThan(box1?.x ?? 0)
    })
  })

  test.describe('CTA Section', () => {
    test('should display CTA section', async ({ page }) => {
      const ctaSection = page.locator('.cta-section')
      await expect(ctaSection).toBeVisible()
    })

    test('should display CTA title "Ready to Discover More Cheese?"', async ({ page }) => {
      const title = page.locator('.cta-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Ready to Discover More Cheese?')
    })

    test('should display CTA description in English', async ({ page }) => {
      const description = page.locator('.cta-description')
      await expect(description).toBeVisible()
      await expect(description).toContainText('Return to the homepage')
    })

    test('should display "Back to Home" button', async ({ page }) => {
      const button = page.locator('.cta-section .btn')
      await expect(button).toBeVisible()
      await expect(button).toHaveText('Back to Home')
    })

    test('should have aria-label on Back to Home button', async ({ page }) => {
      const button = page.locator('.cta-section .btn')
      await expect(button).toHaveAttribute('aria-label', 'Back to homepage')
    })
  })

  test.describe('Navigation', () => {
    test('should navigate to home when Back to Home is clicked', async ({ page }) => {
      const button = page.locator('.cta-section .btn')
      await button.click()

      await expect(page).toHaveURL('/')
    })

    test('should navigate to fact detail when Learn More is clicked', async ({ page }) => {
      const firstLearnMore = page.locator('.learn-more-btn').first()
      await firstLearnMore.click()

      await expect(page).toHaveURL(/\/facts\/\d+/)
    })

    test('should navigate to correct fact detail page', async ({ page }) => {
      const learnMoreButtons = page.locator('.learn-more-btn')
      const thirdButton = learnMoreButtons.nth(2)

      await thirdButton.click()

      await expect(page).toHaveURL(/\/facts\/3/)
    })
  })

  test.describe('Scrolling and Visibility', () => {
    test('should scroll to statistics section', async ({ page }) => {
      const statsSection = page.locator('.stats-section')
      await statsSection.scrollIntoViewIfNeeded()

      await expect(statsSection).toBeInViewport()
    })

    test('should scroll to fun facts section', async ({ page }) => {
      const funFactsSection = page.locator('.fun-facts-section')
      await funFactsSection.scrollIntoViewIfNeeded()

      await expect(funFactsSection).toBeInViewport()
    })

    test('should scroll to CTA section', async ({ page }) => {
      const ctaSection = page.locator('.cta-section')
      await ctaSection.scrollIntoViewIfNeeded()

      await expect(ctaSection).toBeInViewport()
    })
  })

  test.describe('Accessibility', () => {
    test('should have proper heading hierarchy', async ({ page }) => {
      const h1 = page.locator('h1')
      const h2s = page.locator('h2')
      const h3s = page.locator('h3')

      await expect(h1).toHaveCount(1)
      await expect(h2s.first()).toBeVisible()
      await expect(h3s.first()).toBeVisible()
    })

    test('should have ARIA labels on all icons', async ({ page }) => {
      const factIcons = page.locator('.fact-icon')

      for (const icon of await factIcons.all()) {
        await expect(icon).toHaveAttribute('aria-label')
      }
    })

    test('should have ARIA labels on all buttons', async ({ page }) => {
      const learnMoreButtons = page.locator('.learn-more-btn')

      for (const button of await learnMoreButtons.all()) {
        const ariaLabel = await button.getAttribute('aria-label')
        expect(ariaLabel).toBeTruthy()
      }
    })

    test('should support keyboard navigation', async ({ page }) => {
      const firstButton = page.locator('.learn-more-btn').first()

      await firstButton.focus()
      await expect(firstButton).toBeFocused()
    })

    test('should have focus indicators on buttons', async ({ page }) => {
      const firstButton = page.locator('.learn-more-btn').first()

      await firstButton.focus()

      const outline = await firstButton.evaluate((el) => {
        return window.getComputedStyle(el).outline
      })

      expect(outline).not.toBe('none')
    })
  })

  test.describe('Responsive Design', () => {
    test('should be responsive on mobile viewport', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 })

      const hero = page.locator('.facts-hero')
      const title = page.locator('.hero-title')

      await expect(hero).toBeVisible()
      await expect(title).toBeVisible()
    })

    test('should be responsive on tablet viewport', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 })

      const factsGrid = page.locator('.facts-grid')
      await expect(factsGrid).toBeVisible()
    })

    test('should be responsive on desktop viewport', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 })

      const statsGrid = page.locator('.stats-grid')
      await expect(statsGrid).toBeVisible()
    })

    test('should display fact cards in single column on mobile', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 })

      const factsGrid = page.locator('.facts-grid')
      const gridColumns = await factsGrid.evaluate((el) => {
        return window.getComputedStyle(el).gridTemplateColumns
      })

      expect(gridColumns).toBeTruthy()
    })
  })

  test.describe('Visual Elements and Animations', () => {
    test('should have hero section with gradient background', async ({ page }) => {
      const hero = page.locator('.facts-hero')

      const background = await hero.evaluate((el) => {
        return window.getComputedStyle(el).background
      })

      expect(background).toContain('gradient')
    })

    test('should have floating animation on cheese illustration', async ({ page }) => {
      const illustration = page.locator('.cheese-illustration')

      const animation = await illustration.evaluate((el) => {
        return window.getComputedStyle(el).animation
      })

      expect(animation).toContain('float')
    })
  })

  test.describe('User Interactions', () => {
    test('should handle multiple button clicks', async ({ page }) => {
      const firstButton = page.locator('.learn-more-btn').first()

      await firstButton.click()
      await page.goBack()

      await expect(firstButton).toBeVisible()
      await expect(firstButton).toBeEnabled()
    })

    test('should maintain state after navigation', async ({ page }) => {
      const statsSection = page.locator('.stats-section')
      await statsSection.scrollIntoViewIfNeeded()

      const firstButton = page.locator('.learn-more-btn').first()
      await firstButton.click()
      await page.goBack()

      await expect(page).toHaveURL('/cheese-facts')
    })
  })
})

test.describe('Fact Detail Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/facts/1')
  })

  test.describe('Page Load', () => {
    test('should load the fact detail page successfully', async ({ page }) => {
      await expect(page).toHaveURL(/\/facts\/1/)
    })

    test('should display detail container', async ({ page }) => {
      const container = page.locator('.detail-container')
      await expect(container).toBeVisible()
    })
  })

  test.describe('Hero Section', () => {
    test('should display Back button with correct text', async ({ page }) => {
      const backButton = page.locator('.back-button')
      await expect(backButton).toBeVisible()
      await expect(backButton).toContainText('Back')
    })

    test('should have aria-label "Back to facts" on Back button', async ({ page }) => {
      const backButton = page.locator('.back-button')
      await expect(backButton).toHaveAttribute('aria-label', 'Back to facts')
    })

    test('should display fact icon with aria-label', async ({ page }) => {
      const icon = page.locator('.hero-icon')
      await expect(icon).toBeVisible()
      await expect(icon).toHaveAttribute('role', 'img')
      await expect(icon).toHaveAttribute('aria-label')
    })

    test('should display fact title in English', async ({ page }) => {
      const title = page.locator('.hero-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Ancient Tradition')
    })

    test('should display category label "History"', async ({ page }) => {
      const category = page.locator('.hero-category')
      await expect(category).toBeVisible()
      await expect(category).toHaveText('History')
    })
  })

  test.describe('Content Section', () => {
    test('should display intro text in English', async ({ page }) => {
      const intro = page.locator('.intro-text')
      await expect(intro).toBeVisible()

      const text = await intro.textContent()
      expect(text?.length ?? 0).toBeGreaterThan(20)
    })

    test('should display content sections', async ({ page }) => {
      const sections = page.locator('.content-section')
      const count = await sections.count()
      expect(count).toBeGreaterThan(0)
    })

    test('should display section titles in English', async ({ page }) => {
      const sectionTitles = page.locator('.content-section .section-title')
      const firstTitle = sectionTitles.first()

      await expect(firstTitle).toBeVisible()

      const text = await firstTitle.textContent()
      expect(text?.length ?? 0).toBeGreaterThan(0)
    })

    test('should display section paragraphs', async ({ page }) => {
      const paragraphs = page.locator('.section-paragraph')
      const count = await paragraphs.count()
      expect(count).toBeGreaterThan(0)
    })
  })

  test.describe('Key Facts Section', () => {
    test('should display "Key Facts" section title', async ({ page }) => {
      const keyFactsSection = page.locator('.key-facts')
      await keyFactsSection.scrollIntoViewIfNeeded()

      const title = keyFactsSection.locator('.section-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Key Facts')
    })

    test('should display key fact cards', async ({ page }) => {
      const keyFactCards = page.locator('.key-fact-card')
      const count = await keyFactCards.count()
      expect(count).toBeGreaterThan(0)
    })

    test('should display fact values and labels', async ({ page }) => {
      const factValues = page.locator('.fact-value')
      const factLabels = page.locator('.fact-label')

      const valueCount = await factValues.count()
      const labelCount = await factLabels.count()

      expect(valueCount).toBeGreaterThan(0)
      expect(labelCount).toBeGreaterThan(0)
      expect(valueCount).toBe(labelCount)
    })
  })

  test.describe('Related Facts Section', () => {
    test('should display "Related Facts" section title', async ({ page }) => {
      const relatedSection = page.locator('.related-facts')
      await relatedSection.scrollIntoViewIfNeeded()

      const title = relatedSection.locator('.section-title')
      await expect(title).toBeVisible()
      await expect(title).toHaveText('Related Facts')
    })

    test('should display related fact cards', async ({ page }) => {
      const relatedCards = page.locator('.related-card')
      const count = await relatedCards.count()
      expect(count).toBeGreaterThan(0)
      expect(count).toBeLessThanOrEqual(3)
    })

    test('should have accessibility attributes on related cards', async ({ page }) => {
      const relatedCards = page.locator('.related-card')
      const firstCard = relatedCards.first()

      await expect(firstCard).toHaveAttribute('role', 'button')
      await expect(firstCard).toHaveAttribute('tabindex', '0')
      await expect(firstCard).toHaveAttribute('aria-label')
    })

    test('should display related fact icons and titles', async ({ page }) => {
      const relatedIcons = page.locator('.related-icon')
      const relatedTitles = page.locator('.related-title')

      const iconCount = await relatedIcons.count()
      const titleCount = await relatedTitles.count()

      expect(iconCount).toBeGreaterThan(0)
      expect(titleCount).toBeGreaterThan(0)
      expect(iconCount).toBe(titleCount)
    })
  })

  test.describe('Navigation from Detail Page', () => {
    test('should navigate back to cheese facts when Back is clicked', async ({ page }) => {
      const backButton = page.locator('.back-button')
      await backButton.click()

      await expect(page).toHaveURL('/cheese-facts')
    })

    test('should navigate to related fact when card is clicked', async ({ page }) => {
      const relatedCards = page.locator('.related-card')
      const count = await relatedCards.count()

      if (count > 0) {
        const firstCard = relatedCards.first()
        await firstCard.click()

        await expect(page).toHaveURL(/\/facts\/\d+/)
      }
    })

    test('should support keyboard navigation on related cards', async ({ page }) => {
      const relatedCards = page.locator('.related-card')
      const count = await relatedCards.count()

      if (count > 0) {
        const firstCard = relatedCards.first()
        await firstCard.focus()
        await expect(firstCard).toBeFocused()

        await page.keyboard.press('Enter')
        await expect(page).toHaveURL(/\/facts\/\d+/)
      }
    })
  })

  test.describe('Different Fact Details', () => {
    test('should display correct content for fact 2', async ({ page }) => {
      await page.goto('/facts/2')

      const title = page.locator('.hero-title')
      await expect(title).toHaveText('Over 2,000 Varieties')

      const category = page.locator('.hero-category')
      await expect(category).toHaveText('Culture')
    })

    test('should display correct content for fact 3', async ({ page }) => {
      await page.goto('/facts/3')

      const title = page.locator('.hero-title')
      await expect(title).toHaveText('Cheese as Power Source')

      const category = page.locator('.hero-category')
      await expect(category).toHaveText('Science')
    })

    test('should display correct content for fact 7', async ({ page }) => {
      await page.goto('/facts/7')

      const title = page.locator('.hero-title')
      await expect(title).toHaveText('Long Aging')

      const category = page.locator('.hero-category')
      await expect(category).toHaveText('Production')
    })
  })

  test.describe('Not Found State', () => {
    test('should display not found message for invalid fact ID', async ({ page }) => {
      await page.goto('/facts/999')

      const notFound = page.locator('.not-found')
      await expect(notFound).toBeVisible()
    })

    test('should display "Fact Not Found" heading', async ({ page }) => {
      await page.goto('/facts/999')

      const heading = page.locator('.not-found h1')
      await expect(heading).toBeVisible()
      await expect(heading).toHaveText('Fact Not Found')
    })

    test('should display not found description', async ({ page }) => {
      await page.goto('/facts/999')

      const description = page.locator('.not-found p')
      await expect(description).toBeVisible()
      await expect(description).toHaveText('The requested fact could not be found.')
    })

    test('should display "Back to Facts" button', async ({ page }) => {
      await page.goto('/facts/999')

      const button = page.locator('.not-found .btn')
      await expect(button).toBeVisible()
      await expect(button).toHaveText('Back to Facts')
    })

    test('should navigate back when not found button is clicked', async ({ page }) => {
      await page.goto('/facts/999')

      const button = page.locator('.not-found .btn')
      await button.click()

      await expect(page).toHaveURL('/cheese-facts')
    })
  })

  test.describe('Accessibility on Detail Page', () => {
    test('should have proper heading hierarchy', async ({ page }) => {
      const h1 = page.locator('h1')
      const h2s = page.locator('h2')

      await expect(h1).toHaveCount(1)
      await expect(h2s.first()).toBeVisible()
    })

    test('should have aria-label on back button', async ({ page }) => {
      const backButton = page.locator('.back-button')
      await expect(backButton).toHaveAttribute('aria-label')
    })

    test('should support keyboard navigation', async ({ page }) => {
      const backButton = page.locator('.back-button')

      await backButton.focus()
      await expect(backButton).toBeFocused()
    })
  })

  test.describe('Responsive Design on Detail Page', () => {
    test('should be responsive on mobile viewport', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 })

      const hero = page.locator('.detail-hero')
      const title = page.locator('.hero-title')

      await expect(hero).toBeVisible()
      await expect(title).toBeVisible()
    })

    test('should be responsive on tablet viewport', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 })

      const container = page.locator('.detail-container')
      await expect(container).toBeVisible()
    })

    test('should be responsive on desktop viewport', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 })

      const relatedGrid = page.locator('.related-grid')
      await expect(relatedGrid).toBeVisible()
    })
  })
})
