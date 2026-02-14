# 🌹 Rosa - A Digital Bloom

A visually stunning, portfolio-quality SVG rose rendered with React, Vite, and Framer Motion. Features rich gradients, layered petals, soft lighting effects, and smooth bloom animations.

## 🎨 Visual Features

- **Centered, large-scale rose** occupying most of the viewport
- **Rich color gradients**: Deep red, crimson, pink highlights, and golden center
- **Realistic petal layering**:
  - 8 outer petals with deep red gradients
  - 8 middle petals with crimson tones (offset rotation)
  - 6 inner petals with pink highlights
  - Central stamen with golden gradient
- **Depth and realism**:
  - SVG filters for soft shadows and glowing effects
  - Highlight spots on petals for light reflection
  - Ambient glow effect in background
- **Smooth animations**:
  - Breathing bloom effect (gentle scale pulsation)
  - Sequential petal reveal with staggered timing
  - Fade-in title overlay
- **Elegant dark gradient background** for contrast

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Step 1: Install Dependencies

```bash
npm install
```

This installs:

- `react` & `react-dom` - UI framework
- `framer-motion` - Animation library for smooth transitions
- `vite` - Fast build tool and dev server

### Step 2: Run Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:5173/`

### Step 3: Build for Production

```bash
npm run build
```

Optimized build output will be in the `dist/` directory.

## 📁 Project Structure

```
flowerxs/
├── src/
│   ├── components/
│   │   └── Rose.jsx           # Main rose SVG component
│   ├── App.jsx                # Root component
│   ├── index.css              # Global styles
│   └── main.jsx               # Entry point
├── package.json
└── vite.config.js
```

## 🎯 Technical Implementation

### Architecture

The rose is built using **pure SVG** integrated with React functional components, without external images or assets.

### Rose Construction (from outer to inner)

1. **Outer Petal Layer (8 petals)**
   - Uses `radialGradient` from bright red (#ff1744) to dark crimson (#5a0000)
   - Positioned with trigonometric calculations (`Math.cos`, `Math.sin`)
   - Each petal is a curved path using quadratic Bézier curves (`Q` command)
   - Animated with staggered delays for sequential bloom effect

2. **Middle Petal Layer (8 petals)**
   - Offset by 0.4 radians for natural overlap
   - Crimson gradient (#ff4569 → #a00000)
   - Smaller radius for depth perception

3. **Inner Petal Layer (6 petals)**
   - Tightest layer with pink highlights (#ffb3c1 → #c2185b)
   - Creates the rose's heart

4. **Center Stamen**
   - Golden radial gradient (#ffe135 → #ff6f00)
   - 12 small brown circles arranged in a circle for detail

5. **Stem & Leaves**
   - Green linear gradient (#2e7d32 → #0d3d13)
   - Path-based stem with cubic Bézier curve
   - Elliptical leaves with rotation transforms

### Lighting & Effects

- **SVG Filters**:
  - `feGaussianBlur` for glow effects
  - `feOffset` for soft shadows
  - `feMerge` for compositing layers

- **Gradients**: 6 custom gradients for different petal depths and the center

- **Ambient Glow**: CSS-based blurred circle behind the rose

### Animation Strategy

Using Framer Motion's `motion` components:

```javascript
<motion.svg
  initial={{ scale: 0.8, opacity: 0 }}
  animate={{ scale: [0.8, 1, 0.98, 1], opacity: 1 }}
  transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
>
```

- **Initial state**: 80% scale, invisible
- **Animation**: Breathing effect - scales between 98% and 100%
- **Petal animations**: Each layer has staggered `.1s` delays
- **Title overlay**: Fades in after 3 seconds

### Why This Approach?

**SVG over Canvas/CSS**:

- Scalable to any resolution without quality loss
- Easy to animate individual elements
- Better for complex gradients and filters
- SEO-friendly and accessible

**Inline styles over Tailwind**:

- After initial setup issues with PostCSS plugins in Tailwind v4
- Switched to inline styles for reliability
- No build configuration complexity
- Full control over every style property

## 🎨 Color Palette

```
Outer Petals: #ff1744 → #8b0000 (bright red to dark crimson)
Middle Petals: #ff4569 → #a00000 (crimson to deep red)
Inner Petals: #ffb3c1 → #c2185b (pink highlights to rose)
Center: #ffe135 → #ff6f00 (golden yellow to orange)
Stem/Leaves: #2e7d32 → #0d3d13 (forest green to dark green)
Background: #1a1a1a → #0a0a0a (dark gradient)
```

## 🎥 Demo

Once running, you'll see:

1. Rose petals bloom sequentially from outer to inner layers
2. Gentle breathing animation (infinite loop)
3. "Rosa - A DIGITAL BLOOM" title fades in
4. Soft ambient glow effect

## 🛠️ Technologies Used

- **React 19** - UI components
- **Vite 7** - Build tool and dev server
- **Framer Motion** - Declarative animations
- **SVG** - Scalable vector graphics
- **Pure CSS** - Styling and effects

## 📝 Notes

- No external images or assets required - everything is code-generated
- Fully responsive and scales to any screen size
- Optimized for performance with hardware-accelerated transforms
- Portfolio-ready quality

## 🎓 Learning Resources

- [MDN SVG Tutorial](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial)
- [Framer Motion Docs](https://www.framer.com/motion/)
- [SVG Paths Documentation](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Paths)

---

**Created as a creative coding exercise demonstrating SVG mastery, gradient design, and animation techniques.**
