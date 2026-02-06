import Link from 'next/link';
import { Sparkles, BookOpen, LayoutGrid, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-purple-500/30 rounded-full" />
            <Sparkles className="relative h-20 w-20 text-purple-400" />
          </div>
        </div>
        <h1 className="text-5xl font-bold text-white mb-4">
          Discover Your Path
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
          An interactive tarot card reading experience. Draw cards, explore meanings, 
          and journal your spiritual journey.
        </p>
        <Link
          href="/reading"
          className="inline-flex items-center gap-2 rounded-full bg-purple-600 px-8 py-4 text-lg font-semibold text-white transition-all hover:bg-purple-500 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
        >
          Start a Reading
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>

      {/* Feature Cards */}
      <div className="grid gap-6 md:grid-cols-3 w-full max-w-4xl">
        <FeatureCard
          icon={Sparkles}
          title="Interactive Readings"
          description="Experience immersive 3D card shuffling and drawing with multiple animation styles."
          href="/reading"
        />
        <FeatureCard
          icon={BookOpen}
          title="Reading Journal"
          description="Record your readings, add reflections, and track your spiritual insights over time."
          href="/journal"
        />
        <FeatureCard
          icon={LayoutGrid}
          title="Custom Spreads"
          description="Create your own unique card layouts or choose from classic spreads like Celtic Cross."
          href="/spreads"
        />
      </div>

      {/* Quick Stats */}
      <div className="mt-16 grid grid-cols-3 gap-8 text-center">
        <div>
          <div className="text-4xl font-bold text-purple-400">78</div>
          <div className="text-gray-500 text-sm">Cards in Deck</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-purple-400">5</div>
          <div className="text-gray-500 text-sm">Default Spreads</div>
        </div>
        <div>
          <div className="text-4xl font-bold text-purple-400">3</div>
          <div className="text-gray-500 text-sm">Shuffle Styles</div>
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
  href,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
  href: string;
}) {
  return (
    <Link
      href={href}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 transition-all hover:border-purple-500/50 hover:bg-white/10"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <Icon className="relative mb-4 h-10 w-10 text-purple-400" />
      <h3 className="relative mb-2 text-lg font-semibold text-white">{title}</h3>
      <p className="relative text-sm text-gray-400">{description}</p>
    </Link>
  );
}
