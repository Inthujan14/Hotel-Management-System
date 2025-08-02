# Animated Image Gallery

A beautiful, responsive image gallery built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features smooth animations, lightbox functionality, and modern UI design.

## Features

- 🎨 **Beautiful Animations**: Smooth hover effects, scale animations, and page transitions
- 📱 **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- 🔍 **Lightbox View**: Full-screen image viewer with navigation controls
- ⌨️ **Keyboard Navigation**: Use arrow keys and Escape to navigate
- 🎯 **Modern UI**: Glass morphism effects, gradients, and modern design patterns
- ⚡ **Performance Optimized**: Next.js Image component for optimal loading
- 🎭 **Framer Motion**: Professional-grade animations and transitions

## Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Beautiful icons

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd image-gallery
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### Basic Gallery

The gallery automatically displays images in a responsive grid. Click on any image to open the lightbox view.

### Customizing Images

To add your own images, edit the `images` array in `src/components/ImageGallery.tsx`:

```typescript
const images = [
  {
    id: 1,
    src: 'your-image-url.jpg',
    alt: 'Image description',
    title: 'Image Title',
    description: 'Image description'
  },
  // Add more images...
];
```

### Keyboard Controls

- **Arrow Left/Right**: Navigate between images in lightbox
- **Escape**: Close lightbox
- **Click**: Open/close lightbox

### Features

#### Gallery Grid
- Responsive grid layout (1 column on mobile, 2 on tablet, 3 on desktop)
- Hover animations with scale and image zoom effects
- Glass morphism card design
- Staggered animation entrance

#### Lightbox
- Full-screen image viewer
- Navigation buttons (previous/next)
- Image counter
- Download and share buttons
- Smooth transitions and animations

#### Animations
- Page load animations with staggered entrance
- Hover effects on gallery items
- Smooth lightbox transitions
- Button hover animations

## Customization

### Styling
The gallery uses Tailwind CSS classes. You can customize the appearance by modifying the classes in the components.

### Animation Timing
Adjust animation durations and delays in the Framer Motion components:

```typescript
transition={{ 
  duration: 0.5,
  delay: index * 0.1 
}}
```

### Adding More Features
- Image lazy loading
- Image categories/filtering
- Slideshow mode
- Touch gestures for mobile
- Image zoom functionality

## Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
└── components/
    └── ImageGallery.tsx     # Main gallery component
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Other Platforms

The project can be deployed to any platform that supports Next.js:

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Support

If you have any questions or need help, please open an issue on GitHub.
