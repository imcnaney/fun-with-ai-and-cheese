<template>
  <div class="cheese-facts">
    <!-- Hero Section -->
    <section class="facts-hero">
      <div class="hero-content">
        <h1 class="hero-title">Fascinating Cheese Facts</h1>
        <p class="hero-subtitle">Discover the amazing world of cheese – from history to science</p>
      </div>
      <div class="cheese-illustration" role="img" aria-label="Cheese illustration">🧀</div>
    </section>

    <!-- Facts Grid -->
    <section class="facts-section">
      <h2 class="section-title">Did You Know?</h2>
      <div class="facts-grid">
        <article
          v-for="fact in cheeseFacts"
          :key="fact.id"
          class="fact-card"
          :class="`category-${fact.category}`"
        >
          <div class="fact-icon" role="img" :aria-label="fact.iconLabel">
            {{ fact.icon }}
          </div>
          <h3 class="fact-title">{{ fact.title }}</h3>
          <p class="fact-description">{{ fact.description }}</p>
          <div class="fact-footer">
            <span class="fact-category">{{ fact.categoryLabel }}</span>
            <button
              class="learn-more-btn"
              :aria-label="`Learn more about ${fact.title}`"
              @click="navigateToDetail(fact.id)"
            >
              Learn More →
            </button>
          </div>
        </article>
      </div>
    </section>

    <!-- Statistics Section -->
    <section class="stats-section">
      <h2 class="section-title">Cheese by the Numbers</h2>
      <div class="stats-grid">
        <div v-for="stat in statistics" :key="stat.id" class="stat-card">
          <div class="stat-number">{{ stat.number }}</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </section>

    <!-- Fun Facts Section -->
    <section class="fun-facts-section">
      <h2 class="section-title">Unbelievable but True!</h2>
      <div class="fun-facts-list">
        <div v-for="funFact in funFacts" :key="funFact.id" class="fun-fact-item">
          <div class="fun-fact-icon">{{ funFact.icon }}</div>
          <p class="fun-fact-text">{{ funFact.text }}</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <h2 class="cta-title">Ready to Discover More Cheese?</h2>
      <p class="cta-description">Return to the homepage and explore our cheese selection</p>
      <button class="btn btn-primary" aria-label="Back to homepage" @click="handleBackToHome">
        Back to Home
      </button>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'

/**
 * Interface for individual cheese facts
 */
interface CheeseFact {
  id: number
  icon: string
  iconLabel: string
  title: string
  description: string
  category: 'history' | 'science' | 'culture' | 'production'
  categoryLabel: string
}

/**
 * Interface for statistics
 */
interface Statistic {
  id: number
  number: string
  label: string
}

/**
 * Interface for fun facts
 */
interface FunFact {
  id: number
  icon: string
  text: string
}

const router = useRouter()

/**
 * Collection of fascinating cheese facts organized by category
 */
const cheeseFacts: CheeseFact[] = [
  {
    id: 1,
    icon: '🏛️',
    iconLabel: 'Historic building',
    title: 'Ancient Tradition',
    description:
      'The oldest traces of cheesemaking were found in Croatia and are about 7,200 years old. The oldest cheese ever discovered is 3,200 years old!',
    category: 'history',
    categoryLabel: 'History'
  },
  {
    id: 2,
    icon: '🌍',
    iconLabel: 'Globe',
    title: 'Over 2,000 Varieties',
    description:
      'There are over 2,000 different cheese varieties worldwide. Mozzarella is the most consumed cheese in the world, while Gouda is the most popular.',
    category: 'culture',
    categoryLabel: 'Culture'
  },
  {
    id: 3,
    icon: '⚡',
    iconLabel: 'Lightning bolt',
    title: 'Cheese as Power Source',
    description:
      'In Albertville, France, electricity is generated from Beaufort cheese! Bacteria are added to whey to produce biogas, generating 2,800 MWh/year.',
    category: 'science',
    categoryLabel: 'Science'
  },
  {
    id: 4,
    icon: '🦷',
    iconLabel: 'Tooth',
    title: 'Good for Teeth',
    description:
      'Cheese varieties like Mozzarella, Cheddar, Swiss, and American cheese help prevent cavities by stimulating saliva flow.',
    category: 'science',
    categoryLabel: 'Science'
  },
  {
    id: 5,
    icon: '🏭',
    iconLabel: 'Factory',
    title: 'First Cheese Factory',
    description:
      'The first cheese factory was founded in Switzerland in 1815. However, successful mass production began in 1851 in the United States.',
    category: 'history',
    categoryLabel: 'History'
  },
  {
    id: 6,
    icon: '🏦',
    iconLabel: 'Bank',
    title: 'Cheese as Collateral',
    description:
      'The Italian Credem Bank accepts Parmesan cheese as collateral for low-interest loans. About 430,000 Parmesan wheels worth over $200 million are stored in bank vaults!',
    category: 'culture',
    categoryLabel: 'Culture'
  },
  {
    id: 7,
    icon: '🕐',
    iconLabel: 'Clock',
    title: 'Long Aging',
    description:
      'Parmigiano-Reggiano can be aged for up to 36 months, developing a rich, complex flavor.',
    category: 'production',
    categoryLabel: 'Production'
  },
  {
    id: 8,
    icon: '🇬🇷',
    iconLabel: 'Greek flag',
    title: 'Biggest Cheese Lovers',
    description:
      'People in Greece are the largest cheese consumers worldwide. On average, each person consumes about 27.3 kg per year, with about ¾ being Feta cheese.',
    category: 'culture',
    categoryLabel: 'Culture'
  },
  {
    id: 9,
    icon: '🦌',
    iconLabel: 'Moose',
    title: 'Luxury Cheese',
    description:
      'Moose cheese from Sweden is sold to high-end restaurants for about $500 per pound. It is one of the most expensive cheese varieties in the world!',
    category: 'production',
    categoryLabel: 'Production'
  },
  {
    id: 10,
    icon: '🚨',
    iconLabel: 'Police siren',
    title: 'Most Stolen Food',
    description:
      "About 4% of the world's cheese supply is stolen every year, making cheese the most stolen food in the world!",
    category: 'culture',
    categoryLabel: 'Culture'
  },
  {
    id: 11,
    icon: '⚖️',
    iconLabel: 'Scale',
    title: 'Record Cheese',
    description:
      'The largest cheese ever made was a Cheddar weighing 56,850 pounds (approximately 25,787 kg), produced in 1989.',
    category: 'history',
    categoryLabel: 'History'
  },
  {
    id: 12,
    icon: '🔬',
    iconLabel: 'Microscope',
    title: 'Four Main Steps',
    description:
      'Cheesemaking involves four main steps: coagulation, draining, pressing, and aging. Each step influences the final texture and flavor.',
    category: 'production',
    categoryLabel: 'Production'
  }
]

/**
 * Key statistics about cheese
 */
const statistics: Statistic[] = [
  {
    id: 1,
    number: '7,200',
    label: 'Years of Cheesemaking'
  },
  {
    id: 2,
    number: '2,000+',
    label: 'Cheese Varieties Worldwide'
  },
  {
    id: 3,
    number: '27.3 kg',
    label: 'Per Person/Year in Greece'
  },
  {
    id: 4,
    number: '36',
    label: 'Months Aging (Parmigiano)'
  },
  {
    id: 5,
    number: '$500',
    label: 'Per Pound (Moose Cheese)'
  },
  {
    id: 6,
    number: '4%',
    label: 'Stolen Per Year'
  }
]

/**
 * Collection of fun and surprising cheese facts
 */
const funFacts: FunFact[] = [
  {
    id: 1,
    icon: '🎭',
    text: 'Cheese has existed for almost 4,000 years and is one of the oldest prepared foods in human history.'
  },
  {
    id: 2,
    icon: '💡',
    text: 'The holes in Swiss cheese are created by carbon dioxide bubbles released by bacteria during the aging process.'
  },
  {
    id: 3,
    icon: '🎨',
    text: 'Each cheese variety has its own unique bacterial culture that is responsible for its characteristic taste and smell.'
  },
  {
    id: 4,
    icon: '🌟',
    text: 'About 10 pounds (approximately 4.5 kg) of milk is needed to make one pound (approximately 450g) of cheese.'
  },
  {
    id: 5,
    icon: '🏆',
    text: 'The rind of some cheese varieties like Brie and Camembert is completely edible and contributes to the flavor.'
  },
  {
    id: 6,
    icon: '🔥',
    text: 'Cheese is naturally low in lactose, as most of the lactose is removed during the manufacturing process.'
  }
]

/**
 * Handles navigation back to the home page
 */
const handleBackToHome = (): void => {
  router.push({ name: 'home' })
}

/**
 * Navigates to the detail page for a specific fact
 */
const navigateToDetail = (factId: number): void => {
  router.push({ name: 'fact-detail', params: { id: factId.toString() } })
}
</script>

<style scoped>
/* Hero Section */
.cheese-facts {
  min-height: 100vh;
  background: linear-gradient(to bottom, var(--color-light) 0%, #fff 100%);
}

.facts-hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem 2rem;
  text-align: center;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
  color: var(--color-dark);
}

.hero-content {
  max-width: 800px;
  margin-bottom: 2rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 1rem;
  animation: fadeInDown 0.8s ease-out;
}

.hero-subtitle {
  font-size: 1.25rem;
  opacity: 0.9;
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.cheese-illustration {
  font-size: 6rem;
  animation: float 3s ease-in-out infinite;
}

/* Facts Section */
.facts-section {
  padding: 4rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.section-title {
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 3rem;
  color: var(--color-dark);
}

.facts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.fact-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease;
  border-top: 4px solid var(--color-primary);
}

.fact-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
}

.fact-card.category-history {
  border-top-color: #d4a574;
}

.fact-card.category-science {
  border-top-color: #6b9bd1;
}

.fact-card.category-culture {
  border-top-color: #c9a961;
}

.fact-card.category-production {
  border-top-color: #8b6f47;
}

.fact-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  text-align: center;
}

.fact-title {
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
  color: var(--color-dark);
}

.fact-description {
  font-size: 1rem;
  line-height: 1.6;
  color: #555;
  margin-bottom: 1rem;
  flex-grow: 1;
}

.fact-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  gap: 1rem;
}

.fact-category {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  background: var(--color-light);
  border-radius: 20px;
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-secondary);
}

.learn-more-btn {
  background: transparent;
  border: none;
  color: var(--color-primary);
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  padding: 0.5rem 0;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.learn-more-btn:hover {
  color: var(--color-secondary);
  transform: translateX(5px);
}

.learn-more-btn:focus {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
  border-radius: 4px;
}

/* Statistics Section */
.stats-section {
  padding: 4rem 2rem;
  background: var(--color-light);
  max-width: 1200px;
  margin: 0 auto;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 2rem;
}

.stat-card {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.stat-card:hover {
  transform: scale(1.05);
}

.stat-number {
  font-size: 3rem;
  font-weight: bold;
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.stat-label {
  font-size: 1rem;
  color: var(--color-dark);
  font-weight: 600;
}

/* Fun Facts Section */
.fun-facts-section {
  padding: 4rem 2rem;
  max-width: 1000px;
  margin: 0 auto;
}

.fun-facts-list {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.fun-fact-item {
  display: flex;
  align-items: flex-start;
  gap: 1.5rem;
  padding: 1.5rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.fun-fact-item:hover {
  transform: translateX(10px);
}

.fun-fact-icon {
  font-size: 2.5rem;
  flex-shrink: 0;
}

.fun-fact-text {
  font-size: 1.125rem;
  line-height: 1.6;
  color: var(--color-dark);
}

/* CTA Section */
.cta-section {
  padding: 4rem 2rem;
  text-align: center;
  background: linear-gradient(135deg, var(--color-secondary) 0%, var(--color-dark) 100%);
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

/* Button Styles */
.btn {
  padding: 1rem 2rem;
  font-size: 1.125rem;
  font-weight: 600;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-primary {
  background: var(--color-primary);
  color: var(--color-dark);
}

.btn-primary:hover {
  background: var(--color-accent);
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
}

.btn-primary:focus {
  outline: 3px solid white;
  outline-offset: 2px;
}

/* Animations */
@keyframes fadeInDown {
  from {
    opacity: 0;
    transform: translateY(-30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }

  .hero-subtitle {
    font-size: 1rem;
  }

  .cheese-illustration {
    font-size: 4rem;
  }

  .section-title {
    font-size: 2rem;
  }

  .facts-grid {
    grid-template-columns: 1fr;
  }

  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .stat-number {
    font-size: 2rem;
  }

  .fun-fact-item {
    flex-direction: column;
    text-align: center;
  }

  .cta-title {
    font-size: 1.75rem;
  }

  .cta-description {
    font-size: 1rem;
  }
}
</style>
