import Link from 'next/link';
import Image from 'next/image';
import { Sparkles, BookOpen, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faefe8] border border-[#f3ded2] text-[#44403c] text-xs font-semibold mb-4">
            <span className="w-2 h-2 rounded-full bg-[#c25e36]" />
            <span>Our Origin & Philosophy</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1c1917] tracking-tight font-serif-display leading-tight">
            A sanctuary for stories, depth, and human curiosity.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-[#57534e] leading-relaxed">
            InkSpace was built on a simple conviction: in an internet crowded with algorithmic noise and ephemeral feeds, timeless writing and genuine thought still matter.
          </p>
        </div>

        {/* Story & Visual */}
        <div className="relative rounded-3xl overflow-hidden w-full h-[280px] sm:h-[360px] lg:h-[420px] mb-16 shadow-lg bg-[#f5f5f4]">
          <Image
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1400&h=700&fit=crop"
            alt="Collaborative workspace"
            width={1400}
            height={700}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-white max-w-xl">
            <h2 className="text-2xl font-bold font-serif-display">
              Where thinkers and creators meet.
            </h2>
            <p className="text-sm text-white/90 mt-1">
              Read across 8 diverse categories written by thousands of independent authors worldwide.
            </p>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          <div className="p-8 rounded-3xl bg-[#faf9f5] border border-[#f0eee9]">
            <div className="w-12 h-12 rounded-2xl bg-[#faefe8] flex items-center justify-center text-[#c25e36] mb-5">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#1c1917] font-serif-display mb-2">
              Depth Over Hype
            </h3>
            <p className="text-sm text-[#57534e] leading-relaxed">
              We reward thoughtful, well-researched insights rather than sensationalized clickbait. Stories worth reading take time to craft.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#faf9f5] border border-[#f0eee9]">
            <div className="w-12 h-12 rounded-2xl bg-[#faefe8] flex items-center justify-center text-[#c25e36] mb-5">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#1c1917] font-serif-display mb-2">
              Democratic Publishing
            </h3>
            <p className="text-sm text-[#57534e] leading-relaxed">
              Both everyday enthusiasts and seasoned editors have a voice. Anyone can publish a piece, build a following, and spark constructive dialogue.
            </p>
          </div>

          <div className="p-8 rounded-3xl bg-[#faf9f5] border border-[#f0eee9]">
            <div className="w-12 h-12 rounded-2xl bg-[#faefe8] flex items-center justify-center text-[#c25e36] mb-5">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#1c1917] font-serif-display mb-2">
              Warm Craftsmanship
            </h3>
            <p className="text-sm text-[#57534e] leading-relaxed">
              From our editorial serif typography to our terracotta palette, every pixel is calibrated for low eye fatigue and calm contemplation.
            </p>
          </div>
        </div>

        {/* Platform Numbers */}
        <div className="rounded-3xl bg-[#18181b] text-white p-8 sm:p-12 mb-20 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl sm:text-5xl font-bold font-serif-display text-[#c25e36]">10K+</div>
            <div className="text-xs sm:text-sm text-[#a1a1aa] mt-1 uppercase tracking-wider font-semibold">Active Readers</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-bold font-serif-display text-white">500+</div>
            <div className="text-xs sm:text-sm text-[#a1a1aa] mt-1 uppercase tracking-wider font-semibold">Curated Stories</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-bold font-serif-display text-white">45+</div>
            <div className="text-xs sm:text-sm text-[#a1a1aa] mt-1 uppercase tracking-wider font-semibold">Countries</div>
          </div>
          <div>
            <div className="text-4xl sm:text-5xl font-bold font-serif-display text-[#c25e36]">100%</div>
            <div className="text-xs sm:text-sm text-[#a1a1aa] mt-1 uppercase tracking-wider font-semibold">Community-Owned</div>
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center py-10 bg-[#faefe8] rounded-3xl p-8 border border-[#f3ded2]">
          <h2 className="text-3xl font-bold text-[#1c1917] font-serif-display mb-3">
            Ready to share your voice?
          </h2>
          <p className="text-sm text-[#57534e] max-w-md mx-auto mb-6">
            Join thousands of writers sharing their perspective today on InkSpace.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/write"
              className="px-7 py-3.5 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-sm font-semibold transition-all shadow-md"
            >
              Write Your First Story
            </Link>
            <Link
              href="/explore"
              className="px-7 py-3.5 rounded-full bg-white border border-[#d6d3d1] hover:border-[#c25e36] text-[#1c1917] hover:text-[#c25e36] text-sm font-semibold transition-all"
            >
              Explore Blogs
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

