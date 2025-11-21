# FLOW STATE

> **Hydration Evolved** — Premium hydration hardware engineered for velocity. Triple-insulated chassis with high-flow aperture.

A cutting-edge e-commerce experience showcasing premium water bottles through immersive 3D visuals, smooth animations, and a modern design system. Built with Next.js, React Three Fiber, and Tailwind CSS.

![FLOW STATE](https://img.shields.io/badge/FLOW-STATE-FF4500?style=for-the-badge&logo=react&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![React Three Fiber](https://img.shields.io/badge/React%20Three%20Fiber-9.4-000000?style=for-the-badge)

---

## 🚀 Features

- **Immersive 3D Experience**: Interactive 3D bottle models powered by React Three Fiber
- **Smooth Animations**: Fluid page transitions and micro-interactions with Framer Motion
- **Modern Design System**: Custom Tailwind CSS v4 theme with dark/light mode support
- **Responsive Layout**: Mobile-first design with adaptive navigation
- **Product Showcase**: Dynamic product catalog with 3D previews
- **Shopping Cart**: Full cart functionality with persistent state
- **SEO Optimized**: Comprehensive metadata, Open Graph, and Twitter cards
- **Performance**: Optimized rendering with code splitting and lazy loading

---

## 🛠️ Technologies

### Core Framework

- **[Next.js 16.0](https://nextjs.org/)** - React framework with App Router
- **[React 19.2](https://react.dev/)** - UI library
- **[TypeScript 5.0](https://www.typescriptlang.org/)** - Type safety

### 3D & Graphics

- **[React Three Fiber 9.4](https://docs.pmnd.rs/react-three-fiber)** - React renderer for Three.js
- **[Three.js 0.181](https://threejs.org/)** - 3D graphics library
- **[@react-three/drei 10.7](https://github.com/pmndrs/drei)** - Useful helpers for R3F

### Styling & UI

- **[Tailwind CSS 4.0](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion 12.23](https://www.framer.com/motion/)** - Animation library
- **[Lucide React 0.554](https://lucide.dev/)** - Icon library

### State & Utilities

- **[next-themes 0.4](https://github.com/pacocoursey/next-themes)** - Theme management
- **[Sonner 2.0](https://sonner.emilkowal.ski/)** - Toast notifications

---

## 📁 Project Structure

```
flow-state/
├── app/                    # Next.js app directory
│   ├── layout.tsx         # Root layout with metadata & fonts
│   ├── page.tsx           # Main application entry
│   ├── providers.tsx      # Theme & toast providers
│   └── globals.css        # Global styles & animations
├── components/
│   ├── ui/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Marquee.tsx
│   │   ├── ProductCard.tsx
│   │   └── ThemeToggle.tsx
│   ├── layout/            # Layout components
│   │   ├── NavBar.tsx
│   │   ├── Footer.tsx
│   │   ├── MobileNav.tsx
│   │   └── CartSheet.tsx
│   ├── pages/             # Page components
│   │   ├── HomePage.tsx
│   │   ├── ShopPage.tsx
│   │   ├── SciencePage.tsx
│   │   ├── StoryPage.tsx
│   │   └── TeamPage.tsx
│   ├── Overlay.tsx        # Main overlay orchestrator
│   ├── Scene.tsx          # 3D scene component
│   ├── DitherMaterial.tsx # Custom shader material
│   └── Sheet.tsx          # Sheet/drawer component
├── types/
│   └── index.ts           # TypeScript type definitions
├── utils/
│   ├── theme.ts           # Theme utility functions
│   └── shaders.ts         # GLSL shader code
└── public/                # Static assets
```

---

## 🎯 Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 20+)
- **npm**, **yarn**, **pnpm**, or **bun**

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/flow-state.git
cd flow-state

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
```

### Development

```bash
# Start development server
npm run dev
# or
yarn dev
# or
pnpm dev

# Open http://localhost:3000
```

### Build

```bash
# Create production build
npm run build
# or
yarn build
# or
pnpm build

# Start production server
npm start
# or
yarn start
# or
pnpm start
```

---

## 🎨 Design System

### Colors

- **Brand Orange**: `#FF4500` - Primary brand color
- **Brand Black**: `#050505` - Background dark
- **Brand Dark**: `#0a0a0a` - Secondary dark
- **Brand Gray**: `#202020` - Neutral gray
- **Brand Light**: `#e0e0e0` - Light text
- **Brand Accent**: `#ffa500` - Accent color

### Typography

- **Primary Font**: Space Grotesk (sans-serif)
- **Mono Font**: Space Mono (code/technical)

### Animations

- **Marquee**: Infinite scrolling text animation
- **Page Transitions**: Smooth fade and scale transitions
- **3D Interactions**: Hover effects and camera movements

---

## 📚 Key Concepts

### Component Architecture

The application follows a modular component structure:

1. **UI Components** (`components/ui/`) - Reusable, presentational components
2. **Layout Components** (`components/layout/`) - Structural components (NavBar, Footer, etc.)
3. **Page Components** (`components/pages/`) - Full page views
4. **Feature Components** - Domain-specific components (Scene, Overlay)

### 3D Rendering

- Uses React Three Fiber for declarative 3D scenes
- Custom shader materials for unique visual effects
- Optimized with instanced rendering for particles
- Dynamic camera controls based on active page

### State Management

- Local component state with React hooks
- Theme state managed by `next-themes`
- Cart state lifted to main app component
- No external state management library (kept simple)

---

## 🧠 Lessons Learnt

### 1. **Performance Optimization**

- **Code Splitting**: Page components are lazy-loaded
- **3D Optimization**: Instanced meshes for particle systems
- **Animation Performance**: Using `transform` and `opacity` for GPU-accelerated animations
- **Image Optimization**: Next.js Image component with proper sizing

### 2. **Type Safety**

TypeScript types for all components and data structures:

- Prevents runtime errors
- Improves IDE autocomplete
- Self-documenting code
- Easier refactoring

### 3. **Design System Consistency**

Centralized theme utilities (`utils/theme.ts`) ensure:

- Consistent styling across components
- Easy theme updates
- Dark/light mode support
- Reduced CSS duplication

### 4. **Accessibility Considerations**

- Semantic HTML elements
- ARIA labels where needed
- Keyboard navigation support
- Focus management

### 5. **Modern CSS with Tailwind v4**

- Using `@theme` directive for custom properties
- Custom animations with `@keyframes`
- Utility-first approach for rapid development
- Responsive design patterns

---

### Tailwind Configuration

Custom theme defined in `app/globals.css` using Tailwind v4's `@theme` directive.

### Next.js Configuration

See `next.config.ts` for build optimizations and image domains.

---

## 🚧 Future Enhancements

- [ ] Add product filtering and search
- [ ] Implement user authentication
- [ ] Add checkout flow integration
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Analytics integration
- [ ] Performance monitoring
- [ ] A/B testing framework
- [ ] Internationalization (i18n)
- [ ] Progressive Web App (PWA) support

---

## 📝 Requirements

### Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Targets

- **Lighthouse Score**: 90+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.5s
- **Cumulative Layout Shift**: < 0.1

### Accessibility

- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader support
- Color contrast ratios

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👥 Team

- **Alex V.** - Founder / Design
- **Elena R.** - Material Science
- **Marcus T.** - Engineering

---

## 🙏 Acknowledgments

- [Three.js](https://threejs.org/) for the 3D graphics library
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) for the React renderer
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Next.js](https://nextjs.org/) for the amazing React framework

---

**Vibe-coded 😂 with ❤️ by Oghenemarow Macaulay**

_Established 2025._
