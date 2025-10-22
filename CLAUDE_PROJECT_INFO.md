# Claude Project Information - Deutsche Käserei

## Project Overview

Deutsche Käserei is a Vue.js web application for selling premium German cheese to German customers. The application features a beautiful landing page showcasing German cheese culture and tradition.

## Key Technologies

- **Vue 3** with Composition API and `<script setup>` syntax
- **TypeScript** for type safety
- **Vite** for fast development and optimized builds
- **Pinia** for state management
- **Vue Router** for navigation
- **Vitest** for unit testing
- **Playwright** for integration testing
- **ESLint** and **Prettier** for code quality

## Available Commands

### Development

```bash
# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Testing

```bash
# Run unit tests (Vitest)
npm run test:unit

# Run integration tests (Playwright)
npm run test:integration

# Run all tests
npm test
```

### Code Quality

```bash
# Run ESLint and auto-fix issues
npm run lint

# Format code with Prettier
npm run format
```

## Project Structure

```
/Users/ianmcnaney/src/example/
├── src/
│   ├── assets/styles/          # Global CSS styles
│   ├── components/             # Reusable Vue components
│   ├── router/                 # Vue Router configuration
│   ├── stores/                 # Pinia stores
│   │   ├── cheese.ts          # Cheese catalog & cart management
│   │   └── __tests__/         # Store unit tests
│   ├── views/                  # Page components
│   │   ├── LandingPage.vue    # Main landing page
│   │   └── __tests__/         # View component tests
│   ├── App.vue                 # Root component
│   ├── main.ts                 # Application entry point
│   └── vite-env.d.ts          # Vite type definitions
├── tests/                      # Integration tests (Playwright)
├── index.html                  # HTML entry point
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
├── eslint.config.js           # ESLint configuration
├── playwright.config.ts       # Playwright configuration
├── .prettierrc                # Prettier configuration
└── package.json               # Project dependencies and scripts
```

## Architecture Decisions

### Component Structure

- **Views**: Page-level components in `src/views/`
- **Components**: Reusable components in `src/components/`
- **Composition API**: Using `<script setup>` for cleaner, more concise code

### State Management

- **Pinia stores** for global state (cheese catalog, favorites, cart)
- Store location: `src/stores/`
- Each store has comprehensive unit tests

### Routing

- **Vue Router** with history mode
- Routes defined in `src/router/index.ts`
- Currently implements landing page route

### Styling

- **Scoped styles** in Vue components
- **Global styles** in `src/assets/styles/main.css`
- **CSS custom properties** for theming (--color-primary, --color-secondary, etc.)
- **Responsive design** with mobile-first approach

### Testing Strategy

1. **Unit Tests** (Vitest):
   - Component logic testing
   - Store functionality testing
   - 51 tests with 100% pass rate

2. **Integration Tests** (Playwright):
   - End-to-end user flows
   - Cross-browser testing (Chrome, Firefox, Safari)
   - Accessibility checks
   - Responsive design validation

### Type Safety

- **Strict TypeScript** configuration
- **Interfaces** for all data structures
- **Type annotations** on all function parameters and returns
- **No explicit `any`** types allowed (ESLint rule)

## Code Quality Standards

### TypeScript Rules

- No explicit `any` types
- No non-null assertions in test files
- Strict mode enabled
- Unused locals/parameters not allowed

### Vue Best Practices

- Multi-word component names (except App)
- Required default props
- Required prop types
- Proper TypeScript interfaces for component props and emits

### Testing Standards

- Test files co-located with source in `__tests__/` directories
- Descriptive test names following "should ..." pattern
- Proper setup/teardown with Pinia
- Accessibility testing included

### Linting Rules

- No console.log in production code (warning)
- No debugger statements (warning)
- Prefer const over let
- Unused variables prefixed with `_` are allowed

## Current Features

### Landing Page (`src/views/LandingPage.vue`)

1. **Hero Section**
   - Title: "Deutsche Käserei"
   - Subtitle: "Tradition trifft Genuss"
   - Two CTA buttons: "Käse entdecken" and "Mehr erfahren"
   - Animated cheese illustration

2. **Features Section**
   - 4 feature cards highlighting:
     - 100% Handgefertigt (Handcrafted)
     - Regionale Milch (Regional milk)
     - Prämierte Qualität (Award-winning quality)
     - Schnelle Lieferung (Fast delivery)

3. **Cheese Showcase**
   - 3 featured cheeses:
     - Allgäuer Emmentaler (Bayern)
     - Harzer Käse (Harz)
     - Bergkäse (Alpenregion)
   - Each with description and tags

4. **CTA Section**
   - Final call-to-action
   - Free delivery promotion (50€+)

### Cheese Store (`src/stores/cheese.ts`)

- **Catalog management**: Get all cheeses, get by ID
- **Favorites**: Toggle favorites, check if favorited
- **Cart management**: Add/remove items, clear cart
- **Calculations**: Cart items count, cart total price

## Accessibility Features

- ARIA labels on all icons and interactive elements
- Keyboard navigation support (Tab, Enter)
- Proper heading hierarchy (h1, h2, h3)
- Focus indicators on interactive elements
- Role and tabindex attributes on clickable elements
- Descriptive button text

## Performance Optimizations

- Vite for fast HMR (Hot Module Replacement)
- CSS scoped to components to reduce global CSS
- Lazy loading prepared for future routes
- Optimized production builds with code splitting

## Next Steps / TODO

The following features are stubbed but not yet implemented:

1. **Navigation handlers** in LandingPage.vue:
   - `handleExploreClick()` - Navigate to cheese catalog
   - `handleLearnMoreClick()` - Navigate to about page
   - `handleCheeseClick()` - Navigate to cheese detail page
   - `handleShopNowClick()` - Navigate to shop page

2. **Additional pages**:
   - Cheese catalog page
   - Individual cheese detail pages
   - Shopping cart page
   - Checkout flow
   - About page

3. **Features**:
   - User authentication
   - Order processing
   - Payment integration
   - User account management

## Development Guidelines

1. **Always write tests** for new features (unit + integration)
2. **Run linting** before committing (`npm run lint`)
3. **Format code** with Prettier (`npm run format`)
4. **Update documentation** when adding features
5. **Follow TypeScript best practices** - no `any` types
6. **Use semantic HTML** and ARIA attributes
7. **Keep components focused** and single-responsibility
8. **Update comments** when modifying functions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Known Issues

None currently - all tests passing, build successful, no linting errors.

## Resources

- [Vue 3 Documentation](https://vuejs.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Pinia Documentation](https://pinia.vuejs.org/)
- [Vitest Documentation](https://vitest.dev/)
- [Playwright Documentation](https://playwright.dev/)
