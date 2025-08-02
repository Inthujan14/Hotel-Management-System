import ImageGallery from '@/components/ImageGallery';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl md:text-6xl font-bold text-white text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Animated Image Gallery
        </h1>
        <p className="text-gray-300 text-center mb-12 text-lg">
          A beautiful, responsive image gallery with smooth animations
        </p>
        <ImageGallery />
      </div>
    </main>
  );
}
