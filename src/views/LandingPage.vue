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
        <div class="cave-scene" role="img" aria-label="Cheese cave with friendly welcoming guardian">
          <!-- Cave entrance -->
          <div class="cave-entrance">
            <div class="cave-shadow"></div>
          </div>

          <!-- Cheese protector guardian (Mario-style!) -->
          <div class="cheese-protector">
            <div class="mario-cap">
              <div class="cap-m-logo">M</div>
            </div>
            <div class="protector-face">
              <div class="protector-eye protector-eye-left"></div>
              <div class="protector-eye protector-eye-right"></div>
              <div class="protector-nose"></div>
              <div class="protector-smile"></div>
            </div>
            <div class="mario-mustache"></div>
            <div class="mario-body">
              <div class="mario-overalls"></div>
              <div class="mario-shirt"></div>
              <div class="overall-straps"></div>
              <div class="overall-button overall-button-left"></div>
              <div class="overall-button overall-button-right"></div>
            </div>
            <div class="mario-glove mario-glove-left"></div>
            <div class="mario-glove mario-glove-right"></div>
          </div>

          <!-- Cave rocks and details -->
          <div class="cave-rock cave-rock-1"></div>
          <div class="cave-rock cave-rock-2"></div>
          <div class="cave-rock cave-rock-3"></div>

          <!-- Welcome Buffet Table -->
          <div class="buffet-table" role="img" aria-label="Welcome buffet with cheese and refreshments">
            <!-- Table surface -->
            <div class="table-surface">
              <div class="table-cloth"></div>
            </div>
            <!-- Table legs -->
            <div class="table-leg table-leg-left"></div>
            <div class="table-leg table-leg-right"></div>

            <!-- Cheese platters and items -->
            <div class="buffet-item cheese-platter-1">
              <div class="cheese-wheel">🧀</div>
            </div>
            <div class="buffet-item cheese-platter-2">
              <div class="cheese-wedge">🧀</div>
            </div>
            <div class="buffet-item wine-bottle">🍷</div>
            <div class="buffet-item bread-basket">🥖</div>
            <div class="buffet-item fruit-bowl">🍇</div>
          </div>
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

/* Cave Scene */
.cave-scene {
  position: relative;
  width: 450px;
  height: 450px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Cave Entrance */
.cave-entrance {
  position: absolute;
  width: 320px;
  height: 320px;
  background: linear-gradient(135deg, #2c1810 0%, #1a0f08 100%);
  border-radius: 50% 50% 45% 45% / 60% 60% 40% 40%;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  box-shadow:
    inset 0 20px 40px rgba(0, 0, 0, 0.8),
    0 10px 30px rgba(0, 0, 0, 0.4);
  z-index: 1;
}

.cave-shadow {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(
    ellipse at center,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.6) 70%,
    rgba(0, 0, 0, 0.9) 100%
  );
  border-radius: inherit;
}

/* Cave Rocks */
.cave-rock {
  position: absolute;
  background: linear-gradient(135deg, #6b5d4f 0%, #4a3f35 100%);
  border-radius: 40% 60% 60% 40%;
  box-shadow: 2px 4px 8px rgba(0, 0, 0, 0.3);
  z-index: 2;
}

.cave-rock-1 {
  width: 80px;
  height: 70px;
  top: 20%;
  left: 10%;
  transform: rotate(-15deg);
}

.cave-rock-2 {
  width: 100px;
  height: 85px;
  top: 15%;
  right: 8%;
  transform: rotate(20deg);
}

.cave-rock-3 {
  width: 90px;
  height: 75px;
  bottom: 15%;
  left: 8%;
  transform: rotate(10deg);
}

/* Cheese Protector - Dwarf Guardian */
.cheese-protector {
  position: absolute;
  width: 160px;
  height: 200px;
  bottom: 22%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 3;
  animation: dwarfIdle 5s ease-in-out infinite;
}

@keyframes dwarfIdle {
  0%,
  100% {
    transform: translateX(-50%) translateY(0);
  }
  25% {
    transform: translateX(-50%) translateY(-5px);
  }
  75% {
    transform: translateX(-50%) translateY(-2px);
  }
}

/* Mario Red Cap */
.mario-cap {
  position: absolute;
  width: 75px;
  height: 45px;
  top: -5px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #ff0000 0%, #cc0000 100%);
  border-radius: 50% 50% 20% 20%;
  box-shadow:
    0 3px 6px rgba(0, 0, 0, 0.4),
    inset 0 2px 4px rgba(255, 100, 100, 0.3);
  border: 2px solid #aa0000;
  z-index: 3;
}

/* Cap brim */
.mario-cap::before {
  content: '';
  position: absolute;
  width: 80px;
  height: 15px;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #cc0000 0%, #990000 100%);
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.4);
}

/* M Logo on cap */
.cap-m-logo {
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  font-size: 24px;
  font-weight: bold;
  font-family: Arial, sans-serif;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

/* Dwarf Face */
.protector-face {
  position: absolute;
  width: 60px;
  height: 50px;
  top: 30px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #f5d6ba 0%, #e8c4a0 100%);
  border-radius: 50%;
  z-index: 2;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
}

/* Happy Eyes */
.protector-eye {
  position: absolute;
  width: 8px;
  height: 8px;
  top: 15px;
  background: #2c1810;
  border-radius: 50%;
  animation: eyeSparkle 3s ease-in-out infinite;
}

.protector-eye-left {
  left: 14px;
}

.protector-eye-right {
  right: 14px;
}

/* Eye sparkle animation */
@keyframes eyeSparkle {
  0%,
  100% {
    box-shadow: 0 0 4px rgba(255, 255, 255, 0.3);
  }
  50% {
    box-shadow: 0 0 8px rgba(255, 255, 255, 0.6);
  }
}

/* Happy smile with eye crinkles */
.protector-eye::after {
  content: '';
  position: absolute;
  width: 12px;
  height: 6px;
  top: -3px;
  left: -2px;
  border-top: 2px solid #2c1810;
  border-radius: 50%;
  opacity: 0.4;
}

/* Mario's big nose */
.protector-nose {
  position: absolute;
  width: 18px;
  height: 22px;
  bottom: 18px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #f5c6a0 0%, #e8b490 100%);
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.2);
}

/* Big welcoming smile */
.protector-smile {
  position: absolute;
  width: 28px;
  height: 12px;
  bottom: 6px;
  left: 50%;
  transform: translateX(-50%);
  border: 2px solid #654321;
  border-top: none;
  border-radius: 0 0 50% 50% / 0 0 100% 100%;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
}

/* Rosy cheeks */
.protector-face::before,
.protector-face::after {
  content: '';
  position: absolute;
  width: 12px;
  height: 8px;
  top: 22px;
  background: radial-gradient(circle, rgba(255, 150, 150, 0.5) 0%, transparent 70%);
  border-radius: 50%;
}

.protector-face::before {
  left: 3px;
}

.protector-face::after {
  right: 3px;
}

/* Mario's Iconic Mustache */
.mario-mustache {
  position: absolute;
  width: 50px;
  height: 16px;
  top: 65px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #2c1810 0%, #1a0f08 100%);
  border-radius: 50% 50% 70% 70% / 50% 50% 80% 80%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  z-index: 2;
}

/* Mustache left wing */
.mario-mustache::before {
  content: '';
  position: absolute;
  width: 28px;
  height: 18px;
  bottom: 2px;
  left: -8px;
  background: linear-gradient(135deg, #2c1810 0%, #1a0f08 100%);
  border-radius: 70% 30% 60% 40% / 50% 50% 50% 50%;
  box-shadow: -1px 2px 3px rgba(0, 0, 0, 0.4);
  transform: rotate(-8deg);
}

/* Mustache right wing */
.mario-mustache::after {
  content: '';
  position: absolute;
  width: 28px;
  height: 18px;
  bottom: 2px;
  right: -8px;
  background: linear-gradient(135deg, #2c1810 0%, #1a0f08 100%);
  border-radius: 30% 70% 40% 60% / 50% 50% 50% 50%;
  box-shadow: 1px 2px 3px rgba(0, 0, 0, 0.4);
  transform: rotate(8deg);
}

/* Mario Body Container */
.mario-body {
  position: absolute;
  width: 90px;
  height: 100px;
  top: 70px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2;
}

/* Red Shirt */
.mario-shirt {
  position: absolute;
  width: 85px;
  height: 55px;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #e60000 0%, #c00000 100%);
  border-radius: 12px 12px 8px 8px;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.4);
  border: 2px solid #b00000;
}

/* Shirt sleeves */
.mario-shirt::before,
.mario-shirt::after {
  content: '';
  position: absolute;
  width: 22px;
  height: 35px;
  top: 8px;
  background: linear-gradient(135deg, #e60000 0%, #c00000 100%);
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  border: 2px solid #b00000;
}

.mario-shirt::before {
  left: -12px;
  transform: rotate(-5deg);
}

.mario-shirt::after {
  right: -12px;
  transform: rotate(5deg);
}

/* Blue Denim Overalls */
.mario-overalls {
  position: absolute;
  width: 80px;
  height: 60px;
  top: 35px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #2b5fd6 0%, #1e4db8 100%);
  border-radius: 8px 8px 12px 12px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.4);
  border: 2px solid #1a3d8f;
  z-index: 3;
}

/* Overall pockets */
.mario-overalls::before {
  content: '';
  position: absolute;
  width: 30px;
  height: 20px;
  top: 25px;
  left: 50%;
  transform: translateX(-50%);
  background: linear-gradient(135deg, #2555c0 0%, #1a3d8f 100%);
  border-radius: 4px 4px 8px 8px;
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.3);
  border: 1px solid #1a3d8f;
}

/* Overall Suspender Straps */
.overall-straps {
  position: absolute;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  z-index: 4;
}

.overall-straps::before,
.overall-straps::after {
  content: '';
  position: absolute;
  width: 12px;
  height: 65px;
  top: -10px;
  background: linear-gradient(135deg, #2b5fd6 0%, #1e4db8 100%);
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  border: 2px solid #1a3d8f;
}

.overall-straps::before {
  left: 15px;
  transform: rotate(-5deg);
}

.overall-straps::after {
  right: 15px;
  transform: rotate(5deg);
}

/* Overall Yellow Buttons on Straps */
.overall-button {
  position: absolute;
  width: 10px;
  height: 10px;
  top: 15px;
  background: radial-gradient(circle, #ffcc00 0%, #d4a500 100%);
  border-radius: 50%;
  box-shadow:
    0 2px 4px rgba(0, 0, 0, 0.4),
    inset 0 1px 2px rgba(255, 255, 255, 0.4);
  border: 2px solid #b38700;
  z-index: 5;
}

.overall-button-left {
  left: 20px;
}

.overall-button-right {
  right: 20px;
}

/* Mario's White Gloves */
.mario-glove {
  position: absolute;
  width: 28px;
  height: 32px;
  top: 90px;
  background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
  border-radius: 45% 45% 50% 50% / 40% 40% 60% 60%;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.3);
  border: 2px solid #e0e0e0;
  z-index: 3;
}

.mario-glove-left {
  left: -8px;
  transform: rotate(-10deg);
}

.mario-glove-right {
  right: -8px;
  transform: rotate(10deg);
}

/* Glove thumb */
.mario-glove::before {
  content: '';
  position: absolute;
  width: 12px;
  height: 16px;
  top: 8px;
  background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
  border-radius: 50%;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  border: 2px solid #e0e0e0;
}

.mario-glove-left::before {
  left: -6px;
  transform: rotate(-20deg);
}

.mario-glove-right::before {
  right: -6px;
  transform: rotate(20deg);
}

/* Welcome Buffet Table */
.buffet-table {
  position: absolute;
  bottom: 5%;
  right: 12%;
  width: 180px;
  height: 120px;
  z-index: 2;
}

/* Table Surface */
.table-surface {
  position: absolute;
  bottom: 50px;
  left: 0;
  width: 100%;
  height: 12px;
  background: linear-gradient(135deg, #8b7355 0%, #6b5d4f 100%);
  border-radius: 4px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
}

/* Table Cloth */
.table-cloth {
  position: absolute;
  top: -6px;
  left: 50%;
  transform: translateX(-50%);
  width: 110%;
  height: 18px;
  background: linear-gradient(135deg, #f5f5dc 0%, #e8e8d0 100%);
  border-radius: 8px 8px 0 0;
  box-shadow:
    0 2px 4px rgba(0, 0, 0, 0.2),
    inset 0 1px 2px rgba(255, 255, 255, 0.3);
}

/* Table Legs */
.table-leg {
  position: absolute;
  bottom: 0;
  width: 10px;
  height: 50px;
  background: linear-gradient(180deg, #8b7355 0%, #6b5d4f 100%);
  border-radius: 2px;
  box-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.table-leg-left {
  left: 15%;
}

.table-leg-right {
  right: 15%;
}

/* Buffet Items */
.buffet-item {
  position: absolute;
  bottom: 62px;
  font-size: 2rem;
  animation: buffetItemFloat 3s ease-in-out infinite;
}

@keyframes buffetItemFloat {
  0%,
  100% {
    transform: translateY(0) scale(1);
  }
  50% {
    transform: translateY(-4px) scale(1.05);
  }
}

/* Cheese Platters */
.cheese-platter-1 {
  left: 10%;
  animation-delay: 0s;
}

.cheese-platter-2 {
  left: 35%;
  animation-delay: 0.5s;
}

.cheese-wheel,
.cheese-wedge {
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

/* Wine Bottle */
.wine-bottle {
  right: 30%;
  animation-delay: 1s;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

/* Bread Basket */
.bread-basket {
  right: 10%;
  animation-delay: 1.5s;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

/* Fruit Bowl */
.fruit-bowl {
  left: 60%;
  animation-delay: 2s;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
  font-size: 1.5rem;
  bottom: 64px;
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

  .cave-scene {
    width: 300px;
    height: 300px;
  }

  .cave-entrance {
    width: 220px;
    height: 220px;
  }

  .cheese-protector {
    width: 120px;
    height: 150px;
    bottom: 18%;
  }

  .mario-cap {
    width: 56px;
    height: 34px;
    top: -4px;
  }

  .mario-cap::before {
    width: 60px;
    height: 11px;
  }

  .cap-m-logo {
    font-size: 18px;
    top: 8px;
  }

  .protector-face {
    width: 45px;
    height: 38px;
    top: 22px;
  }

  .protector-nose {
    width: 14px;
    height: 17px;
  }

  .mario-mustache {
    width: 38px;
    height: 12px;
    top: 49px;
  }

  .mario-mustache::before,
  .mario-mustache::after {
    width: 21px;
    height: 14px;
  }

  .mario-body {
    width: 68px;
    height: 75px;
    top: 52px;
  }

  .mario-shirt {
    width: 64px;
    height: 41px;
  }

  .mario-shirt::before,
  .mario-shirt::after {
    width: 17px;
    height: 26px;
  }

  .mario-overalls {
    width: 60px;
    height: 45px;
  }

  .mario-overalls::before {
    width: 22px;
    height: 15px;
  }

  .overall-straps::before,
  .overall-straps::after {
    width: 9px;
    height: 49px;
    top: -8px;
  }

  .overall-button {
    width: 7px;
    height: 7px;
    top: 11px;
  }

  .mario-glove {
    width: 21px;
    height: 24px;
    top: 68px;
  }

  .mario-glove::before {
    width: 9px;
    height: 12px;
  }

  .cave-rock-1 {
    width: 60px;
    height: 52px;
  }

  .cave-rock-2 {
    width: 75px;
    height: 64px;
  }

  .cave-rock-3 {
    width: 68px;
    height: 56px;
  }

  .buffet-table {
    width: 120px;
    height: 80px;
    bottom: 8%;
    right: 8%;
  }

  .table-surface {
    bottom: 35px;
    height: 8px;
  }

  .table-cloth {
    height: 12px;
  }

  .table-leg {
    width: 7px;
    height: 35px;
  }

  .buffet-item {
    font-size: 1.3rem;
    bottom: 43px;
  }

  .fruit-bowl {
    font-size: 1rem;
    bottom: 44px;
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
