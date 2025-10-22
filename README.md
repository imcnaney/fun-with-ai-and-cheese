# Deutsche Käserei - German Cheese Shop

A modern Vue.js web application for selling premium German cheese. Built with Vue 3, TypeScript, Vite, Pinia, and comprehensive testing.

## Features

- 🧀 **Fancy Landing Page** - Beautiful hero section with animations showcasing German cheese culture
- 🎨 **Modern Design** - Clean, responsive design with smooth animations and transitions
- 🛠️ **Built with Best Practices** - TypeScript, Vue 3 Composition API, Pinia state management
- ✅ **Fully Tested** - 51 unit tests with Vitest and integration tests with Playwright
- ♿ **Accessible** - ARIA labels, keyboard navigation, and semantic HTML
- 🎯 **Type-Safe** - Full TypeScript coverage with strict mode enabled

## Tech Stack

- **Framework**: Vue 3 with Composition API
- **Language**: TypeScript
- **Build Tool**: Vite
- **State Management**: Pinia
- **Routing**: Vue Router
- **Testing**: Vitest (unit) + Playwright (integration)
- **Code Quality**: ESLint + Prettier

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run unit tests
npm run test:unit

# Run integration tests
npm run test:integration

# Run all tests
npm test
```

### Code Quality

```bash
# Run ESLint
npm run lint

# Format code with Prettier
npm run format
```

## Project Structure

```
src/
├── assets/
│   └── styles/
│       └── main.css           # Global styles
├── components/                 # Reusable Vue components
├── router/
│   └── index.ts               # Vue Router configuration
├── stores/
│   ├── cheese.ts              # Pinia store for cheese catalog & cart
│   └── __tests__/             # Store unit tests
├── views/
│   ├── LandingPage.vue        # Main landing page
│   └── __tests__/             # View component tests
├── App.vue                    # Root component
├── main.ts                    # Application entry point
└── vite-env.d.ts             # Vite type definitions

tests/                          # Integration tests (Playwright)
```

## Features Overview

### Landing Page

The landing page showcases:

1. **Hero Section** - Compelling title, description, and call-to-action buttons
2. **Features Section** - Highlights of what makes Deutsche Käserei special
3. **Cheese Showcase** - Featured cheese products with tags and descriptions
4. **CTA Section** - Final call-to-action for users to start shopping

### State Management

The Pinia store (`src/stores/cheese.ts`) manages:

- Cheese catalog
- User favorites
- Shopping cart
- Cart calculations (items count, total price)

### Accessibility

- Proper ARIA labels on all interactive elements
- Keyboard navigation support (Tab, Enter)
- Semantic HTML structure
- Focus indicators
- Screen reader friendly

## Testing

### Unit Tests (51 tests)

- **Landing Page Component**: 21 tests covering rendering, interactions, accessibility
- **Cheese Store**: 30 tests covering state management, cart operations, calculations

All tests follow best practices with proper setup, teardown, and clear descriptions.

### Integration Tests

Playwright tests cover:

- Page load and SEO
- User interactions
- Responsive design
- Accessibility compliance
- Visual elements and animations
- Performance metrics

## Code Quality Standards

This project follows strict code quality standards:

- ✅ No explicit `any` types
- ✅ No non-null assertions (`!`) in test files
- ✅ Proper TypeScript interfaces for all data structures
- ✅ Comprehensive function documentation
- ✅ Consistent code formatting with Prettier
- ✅ ESLint rules for Vue, TypeScript, and best practices

## License

MIT

## Author

Built with Claude Code
