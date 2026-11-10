'use client';

import { useState } from 'react';
import { Mail, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && email.includes('@')) {
      setIsSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#1c1917] rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden shadow-2xl">
          
          {/* Subtle warm decorative glow */}
          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#c25e36]/20 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#faefe8]/10 blur-3xl pointer-events-none" />

          <div className="relative max-w-2xl mx-auto text-center space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-[#faefe8] text-xs font-semibold uppercase tracking-wider">
              <Mail className="w-3.5 h-3.5 text-[#c25e36]" />
              <span>The Sunday Dispatch</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-serif-display tracking-tight text-white">
              Essential reading, delivered every Sunday.
            </h2>

            <p className="text-sm sm:text-base text-[#d6d3d1] leading-relaxed">
              Join 10,000+ engineers, designers, and thoughtful creators. We curate the week’s three finest long-form essays and architectural case studies. Zero spam.
            </p>

            {isSubscribed ? (
              <div className="pt-4 animate-in fade-in">
                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#15803d]/30 border border-[#22c55e]/40 text-[#4ade80] text-sm font-semibold">
                  <CheckCircle className="w-4 h-4" />
                  <span>Welcome aboard! You will receive our next Sunday dispatch.</span>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-4 max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <div className="relative w-full">
                    <Mail className="w-4 h-4 text-[#78716c] absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address..."
                      className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/10 border border-white/20 text-white placeholder:text-[#a8a29e] text-sm focus:outline-none focus:border-[#c25e36] focus:bg-white/15 transition-all"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#c25e36] hover:bg-[#b0532e] text-white font-semibold text-sm transition-all shadow-lg shrink-0 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}

            <div className="pt-3 flex items-center justify-center gap-4 text-[11px] text-[#a8a29e]">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#22c55e]" />
                Unsubscribe anytime with 1 click
              </span>
              <span>•</span>
              <span>No promotional ads</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

