<template>
  <div class="landing-page">
    <header class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          <span class="title-line">German Cheese Shop</span>
          <span class="title-subtitle">Tradition Meets Flavor</span>
        </h1>
        <p class="hero-description">
          Discover Germany's finest cheeses – from creamy Allgäu Emmental to tangy Harz cheese.
          Every bite tells a story of artisan craftsmanship and regional tradition.
        </p>
        <div class="hero-actions">
          <button class="btn btn-primary" @click="handleExploreClick">Explore Cheeses</button>
          <button class="btn btn-secondary" @click="handleLearnMoreClick">Learn More</button>
        </div>
      </div>
      <div class="hero-image">
        <div class="cheese-illustration">
          <div class="cheese-wheel"></div>
          <div class="cheese-slice"></div>
        </div>
      </div>
    </header>

    <section class="features">
      <div class="container">
        <h2 class="section-title">Why German Cheese Shop?</h2>
        <div class="features-grid">
          <div v-for="feature in features" :key="feature.id" class="feature-card">
            <div class="feature-icon" :aria-label="feature.iconLabel">
              {{ feature.icon }}
            </div>
            <h3 class="feature-title">{{ feature.title }}</h3>
            <p class="feature-description">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="cheese-showcase">
      <div class="container">
        <h2 class="section-title">Our Most Popular Varieties</h2>
        <div class="cheese-grid">
          <div
            v-for="cheese in cheeses"
            :key="cheese.id"
            class="cheese-card"
            tabindex="0"
            role="button"
            :aria-label="`Learn more about ${cheese.name}`"
            @click="handleCheeseClick(cheese.id)"
            @keydown.enter="handleCheeseClick(cheese.id)"
          >
            <div class="cheese-card-header">
              <h3 class="cheese-name">{{ cheese.name }}</h3>
              <span class="cheese-region">{{ cheese.region }}</span>
            </div>
            <p class="cheese-description">{{ cheese.description }}</p>
            <div class="cheese-tags">
              <span v-for="tag in cheese.tags" :key="tag" class="cheese-tag">
                {{ tag }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="cta-section">
      <div class="container">
        <h2 class="cta-title">Ready for Authentic German Cheese?</h2>
        <p class="cta-description">Order today and enjoy free shipping on orders over €50</p>
        <button class="btn btn-large btn-primary" @click="handleShopNowClick">Shop Now</button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
/**
 * LandingPage component
 *
 * Main landing page showcasing German cheese products with hero section,
 * features, cheese showcase, and call-to-action sections.
 * Implements accessibility best practices with proper ARIA labels and keyboard navigation.
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'

interface Feature {
  id: number
  icon: string
  iconLabel: string
  title: string
  description: string
}

interface Cheese {
  id: number
  name: string
  region: string
  description: string
  tags: string[]
}

const features = ref<Feature[]>([
  {
    id: 1,
    icon: '🧀',
    iconLabel: 'Cheese icon',
    title: '100% Handcrafted',
    description: 'Every cheese is made according to traditional recipes by master cheesemakers.'
  },
  {
    id: 2,
    icon: '🌾',
    iconLabel: 'Wheat icon',
    title: 'Regional Milk',
    description:
      'We only use fresh milk from local farms with controlled organic farming practices.'
  },
  {
    id: 3,
    icon: '⭐',
    iconLabel: 'Star icon',
    title: 'Award-Winning Quality',
    description: 'Multiple awards from international cheese competitions.'
  },
  {
    id: 4,
    icon: '🚚',
    iconLabel: 'Delivery truck icon',
    title: 'Fast Delivery',
    description: 'Freshly packaged and delivered to your home within 24 hours.'
  }
])

const cheeses = ref<Cheese[]>([
  {
    id: 1,
    name: 'Allgäu Emmental',
    region: 'Bavaria',
    description: 'Mild, nutty cheese with characteristic holes. Perfect for cheese fondue.',
    tags: ['Mild', 'Nutty', 'Traditional']
  },
  {
    id: 2,
    name: 'Harz Cheese',
    region: 'Harz Mountains',
    description: 'Tangy sour milk cheese with low fat content. A true classic.',
    tags: ['Tangy', 'High Protein', 'Regional']
  },
  {
    id: 3,
    name: 'Mountain Cheese',
    region: 'Alpine Region',
    description: 'Aromatic hard cheese with long aging period. Ideal for shaving over pasta.',
    tags: ['Aromatic', 'Hard', 'Premium']
  }
])

/**
 * Handles explore button click
 * Navigates user to cheese catalog
 */
const handleExploreClick = (): void => {
  // TODO: Navigate to cheese catalog
}

const router = useRouter()

/**
 * Handles learn more button click
 * Navigates to the cheese facts page
 */
const handleLearnMoreClick = (): void => {
  router.push({ name: 'cheese-facts' })
}

/**
 * Handles individual cheese card click
 * @param _cheeseId - The ID of the clicked cheese
 */
const handleCheeseClick = (_cheeseId: number): void => {
  // TODO: Navigate to cheese detail page
}

/**
 * Handles shop now button click in CTA section
 * Navigates to main shop page
 */
const handleShopNowClick = (): void => {
  // TODO: Navigate to shop page
}
</script>

<style scoped>
.landing-page {
  width: 100%;
  overflow-x: hidden;
}

/* Hero Section */
.hero {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 90vh;
  padding: 4rem 2rem;
  background: linear-gradient(135deg, var(--color-light) 0%, #f5e6d3 100%);
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 60%;
  height: 150%;
  background: radial-gradient(circle, rgba(212, 165, 116, 0.1) 0%, transparent 70%);
  animation: float 20s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

.hero-content {
  flex: 1;
  max-width: 600px;
  z-index: 1;
}

.hero-title {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.title-line {
  font-size: 4rem;
  font-weight: 700;
  color: var(--color-secondary);
  animation: slideInLeft 0.8s ease-out;
}

.title-subtitle {
  font-size: 1.5rem;
  font-weight: 400;
  color: var(--color-accent);
  animation: slideInLeft 0.8s ease-out 0.2s backwards;
}

@keyframes slideInLeft {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.hero-description {
  font-size: 1.125rem;
  line-height: 1.8;
  color: var(--color-dark);
  margin-bottom: 2rem;
  animation: fadeIn 0.8s ease-out 0.4s backwards;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.hero-actions {
  display: flex;
  gap: 1rem;
  animation: fadeIn 0.8s ease-out 0.6s backwards;
}

.btn {
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-primary {
  background: var(--color-secondary);
  color: var(--color-light);
}

.btn-primary:hover {
  background: var(--color-dark);
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(44, 24, 16, 0.2);
}

.btn-primary:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.btn-secondary {
  background: transparent;
  color: var(--color-secondary);
  border: 2px solid var(--color-secondary);
}

.btn-secondary:hover {
  background: var(--color-secondary);
  color: var(--color-light);
  transform: translateY(-2px);
}

.btn-secondary:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

.hero-image {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
}

.cheese-illustration {
  position: relative;
  width: 400px;
  height: 400px;
}

.cheese-wheel {
  position: absolute;
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
  border-radius: 50%;
  top: 50px;
  left: 50px;
  animation: spin 30s linear infinite;
  box-shadow: 0 20px 60px rgba(212, 165, 116, 0.4);
}

.cheese-wheel::before {
  content: '';
  position: absolute;
  width: 40px;
  height: 40px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  top: 30%;
  left: 25%;
}

.cheese-wheel::after {
  content: '';
  position: absolute;
  width: 30px;
  height: 30px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  top: 50%;
  left: 60%;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.cheese-slice {
  position: absolute;
  width: 0;
  height: 0;
  border-left: 150px solid transparent;
  border-right: 150px solid transparent;
  border-bottom: 200px solid var(--color-accent);
  top: 0;
  left: 0;
  opacity: 0.8;
  animation: bounce 3s ease-in-out infinite;
}

@keyframes bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Features Section */
.features {
  padding: 6rem 2rem;
  background: white;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 2.5rem;
  text-align: center;
  color: var(--color-secondary);
  margin-bottom: 3rem;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.feature-card {
  padding: 2rem;
  background: var(--color-light);
  border-radius: 12px;
  text-align: center;
  transition: all 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-title {
  font-size: 1.25rem;
  color: var(--color-secondary);
  margin-bottom: 0.75rem;
}

.feature-description {
  color: var(--color-dark);
  line-height: 1.6;
}

/* Cheese Showcase Section */
.cheese-showcase {
  padding: 6rem 2rem;
  background: linear-gradient(180deg, white 0%, var(--color-light) 100%);
}

.cheese-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.cheese-card {
  padding: 2rem;
  background: white;
  border-radius: 12px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cheese-card:hover {
  border-color: var(--color-accent);
  transform: translateY(-4px);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
}

.cheese-card:focus {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
  border-color: var(--color-accent);
}

.cheese-card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.cheese-name {
  font-size: 1.5rem;
  color: var(--color-secondary);
}

.cheese-region {
  font-size: 0.875rem;
  color: var(--color-accent);
  padding: 0.25rem 0.75rem;
  background: rgba(212, 165, 116, 0.1);
  border-radius: 12px;
}

.cheese-description {
  color: var(--color-dark);
  line-height: 1.6;
  margin-bottom: 1rem;
}

.cheese-tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.cheese-tag {
  font-size: 0.75rem;
  padding: 0.25rem 0.75rem;
  background: var(--color-secondary);
  color: white;
  border-radius: 12px;
}

/* CTA Section */
.cta-section {
  padding: 6rem 2rem;
  background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-dark) 100%);
  text-align: center;
  color: white;
}

.cta-title {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.cta-description {
  font-size: 1.25rem;
  margin-bottom: 2rem;
  opacity: 0.9;
}

.btn-large {
  padding: 1.25rem 3rem;
  font-size: 1.125rem;
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero {
    flex-direction: column;
    text-align: center;
    padding: 2rem 1rem;
  }

  .hero-content {
    max-width: 100%;
  }

  .title-line {
    font-size: 2.5rem;
  }

  .title-subtitle {
    font-size: 1.25rem;
  }

  .hero-actions {
    flex-direction: column;
  }

  .cheese-illustration {
    width: 300px;
    height: 300px;
  }

  .cheese-wheel {
    width: 200px;
    height: 200px;
  }

  .section-title {
    font-size: 2rem;
  }

  .features-grid,
  .cheese-grid {
    grid-template-columns: 1fr;
  }
}
</style>
