<template>
  <div class="fact-detail">
    <div v-if="factData" class="detail-container">
      <!-- Hero Section -->
      <section class="detail-hero">
        <button class="back-button" aria-label="Back to facts" @click="handleBack">← Back</button>
        <div class="hero-icon" role="img" :aria-label="factData.iconLabel">
          {{ factData.icon }}
        </div>
        <h1 class="hero-title">{{ factData.title }}</h1>
        <p class="hero-category">{{ factData.categoryLabel }}</p>
      </section>

      <!-- Content Section -->
      <section class="detail-content">
        <div class="content-intro">
          <p class="intro-text">{{ factData.description }}</p>
        </div>

        <div v-for="section in factData.sections" :key="section.id" class="content-section">
          <h2 class="section-title">{{ section.title }}</h2>
          <div v-for="paragraph in section.paragraphs" :key="paragraph" class="section-paragraph">
            {{ paragraph }}
          </div>
          <ul v-if="section.points" class="section-list">
            <li v-for="point in section.points" :key="point">{{ point }}</li>
          </ul>
        </div>

        <div v-if="factData.keyFacts" class="key-facts">
          <h2 class="section-title">Key Facts</h2>
          <div class="facts-grid">
            <div v-for="fact in factData.keyFacts" :key="fact.label" class="key-fact-card">
              <div class="fact-value">{{ fact.value }}</div>
              <div class="fact-label">{{ fact.label }}</div>
            </div>
          </div>
        </div>

        <div v-if="factData.citations" class="citations">
          <h2 class="section-title">Sources</h2>
          <ol class="citations-list">
            <li v-for="(citation, index) in factData.citations" :key="index" class="citation-item">
              {{ citation }}
            </li>
          </ol>
        </div>
      </section>

      <!-- Related Facts Section -->
      <section v-if="relatedFacts.length > 0" class="related-facts">
        <h2 class="section-title">Related Facts</h2>
        <div class="related-grid">
          <div
            v-for="related in relatedFacts"
            :key="related.id"
            class="related-card"
            role="button"
            tabindex="0"
            :aria-label="`Learn more about ${related.title}`"
            @click="navigateToFact(related.id)"
            @keydown.enter="navigateToFact(related.id)"
          >
            <div class="related-icon">{{ related.icon }}</div>
            <div class="related-title">{{ related.title }}</div>
          </div>
        </div>
      </section>
    </div>

    <div v-else class="not-found">
      <h1>Fact Not Found</h1>
      <p>The requested fact could not be found.</p>
      <button class="btn btn-primary" @click="handleBack">Back to Facts</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { factDetailsData } from '../data/factDetails'

/**
 * Interface for detailed fact data
 */
interface FactSection {
  id: number
  title: string
  paragraphs: string[]
  points?: string[]
}

interface KeyFact {
  value: string
  label: string
}

interface FactDetailData {
  id: number
  icon: string
  iconLabel: string
  title: string
  description: string
  category: string
  categoryLabel: string
  sections: FactSection[]
  keyFacts?: KeyFact[]
  citations?: string[]
}

const router = useRouter()
const route = useRoute()

/**
 * Get the current fact ID from the route
 */
const factId = computed(() => {
  const id = route.params.id
  return typeof id === 'string' ? parseInt(id, 10) : null
})

/**
 * Get the fact data based on the ID
 */
const factData = computed((): FactDetailData | null => {
  if (factId.value === null) return null
  return factDetailsData.find((f) => f.id === factId.value) ?? null
})

/**
 * Get related facts (same category, excluding current fact)
 */
const relatedFacts = computed(() => {
  if (!factData.value) return []
  return factDetailsData
    .filter((f) => f.category === factData.value?.category && f.id !== factData.value?.id)
    .slice(0, 3)
    .map((f) => ({
      id: f.id,
      icon: f.icon,
      title: f.title
    }))
})

/**
 * Navigate back to the facts page
 */
const handleBack = (): void => {
  router.push({ name: 'cheese-facts' })
}

/**
 * Navigate to another fact detail page
 */
const navigateToFact = (id: number): void => {
  router.push({ name: 'fact-detail', params: { id: id.toString() } })
}
</script>

<style scoped>
.fact-detail {
  min-height: 100vh;
  background: linear-gradient(to bottom, var(--color-light) 0%, #fff 100%);
}

.detail-container {
  max-width: 900px;
  margin: 0 auto;
  padding: 2rem;
}

/* Hero Section */
.detail-hero {
  position: relative;
  text-align: center;
  padding: 3rem 2rem;
  background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
  border-radius: 12px;
  margin-bottom: 3rem;
}

.back-button {
  position: absolute;
  top: 1.5rem;
  left: 1.5rem;
  background: white;
  border: none;
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-dark);
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
}

.back-button:hover {
  background: var(--color-light);
  transform: translateX(-5px);
}

.back-button:focus {
  outline: 3px solid var(--color-dark);
  outline-offset: 2px;
}

.hero-icon {
  font-size: 5rem;
  margin-bottom: 1rem;
  animation: float 3s ease-in-out infinite;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: bold;
  color: var(--color-dark);
  margin-bottom: 0.5rem;
}

.hero-category {
  font-size: 1.125rem;
  color: var(--color-secondary);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 1px;
}

/* Content Section */
.detail-content {
  background: white;
  border-radius: 12px;
  padding: 3rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 3rem;
}

.content-intro {
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 2px solid var(--color-light);
}

.intro-text {
  font-size: 1.25rem;
  line-height: 1.8;
  color: var(--color-dark);
  font-style: italic;
}

.content-section {
  margin-bottom: 3rem;
}

.section-title {
  font-size: 1.75rem;
  font-weight: bold;
  color: var(--color-dark);
  margin-bottom: 1.5rem;
  padding-bottom: 0.5rem;
  border-bottom: 3px solid var(--color-primary);
}

.section-paragraph {
  font-size: 1.125rem;
  line-height: 1.8;
  color: #555;
  margin-bottom: 1.5rem;
}

.section-list {
  list-style: none;
  padding: 0;
  margin: 1.5rem 0;
}

.section-list li {
  font-size: 1.125rem;
  line-height: 1.8;
  color: #555;
  padding-left: 2rem;
  position: relative;
  margin-bottom: 1rem;
}

.section-list li::before {
  content: '🧀';
  position: absolute;
  left: 0;
}

/* Key Facts */
.key-facts {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid var(--color-light);
}

.facts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.key-fact-card {
  background: var(--color-light);
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  border: 2px solid var(--color-primary);
}

.fact-value {
  font-size: 2rem;
  font-weight: bold;
  color: var(--color-primary);
  margin-bottom: 0.5rem;
}

.fact-label {
  font-size: 0.875rem;
  color: var(--color-dark);
  font-weight: 600;
}

/* Citations */
.citations {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 2px solid var(--color-light);
}

.citations-list {
  list-style-position: outside;
  padding-left: 2rem;
  margin-top: 1.5rem;
}

.citation-item {
  font-size: 0.95rem;
  line-height: 1.8;
  color: #555;
  margin-bottom: 1rem;
  text-align: left;
  font-family: 'Georgia', 'Times New Roman', serif;
}

.citation-item:last-child {
  margin-bottom: 0;
}

/* Related Facts */
.related-facts {
  margin-top: 3rem;
}

.related-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 1.5rem;
}

.related-card {
  background: white;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.related-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 12px rgba(0, 0, 0, 0.15);
  border-color: var(--color-primary);
}

.related-card:focus {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

.related-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.related-title {
  font-size: 1.125rem;
  font-weight: 600;
  color: var(--color-dark);
}

/* Not Found */
.not-found {
  text-align: center;
  padding: 4rem 2rem;
}

.not-found h1 {
  font-size: 2.5rem;
  color: var(--color-dark);
  margin-bottom: 1rem;
}

.not-found p {
  font-size: 1.25rem;
  color: #555;
  margin-bottom: 2rem;
}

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

/* Animations */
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
  .detail-container {
    padding: 1rem;
  }

  .detail-hero {
    padding: 2rem 1rem;
  }

  .back-button {
    position: static;
    margin-bottom: 1rem;
  }

  .hero-title {
    font-size: 1.75rem;
  }

  .hero-icon {
    font-size: 3.5rem;
  }

  .detail-content {
    padding: 2rem 1.5rem;
  }

  .section-title {
    font-size: 1.5rem;
  }

  .section-paragraph,
  .section-list li {
    font-size: 1rem;
  }

  .facts-grid {
    grid-template-columns: 1fr;
  }

  .related-grid {
    grid-template-columns: 1fr;
  }
}
</style>
