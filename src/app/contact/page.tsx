'use client';

import { useState } from 'react';
import { Mail, MessageSquare, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && message) {
      setSubmitted(true);
      setTimeout(() => {
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <div className="py-12 sm:py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#faefe8] border border-[#f3ded2] text-[#44403c] text-xs font-semibold mb-3">
            <span className="w-2 h-2 rounded-full bg-[#c25e36]" />
            <span>Get in Touch</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-[#1c1917] tracking-tight font-serif-display">
            We’d love to hear from you.
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#57534e]">
            Have a question, feedback, editorial inquiry, or feature suggestion? Drop us a note.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-[#faf9f5] border border-[#f0eee9] space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#faefe8] flex items-center justify-center text-[#c25e36]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1c1917]">Editorial Inquiries</h3>
                  <p className="text-xs text-[#78716c]">editor@inkspace.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#faefe8] flex items-center justify-center text-[#c25e36]">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1c1917]">Community Discord</h3>
                  <p className="text-xs text-[#78716c]">discord.gg/inkspace</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#faefe8] flex items-center justify-center text-[#c25e36]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1c1917]">Location</h3>
                  <p className="text-xs text-[#78716c]">Global & Distributed Worldwide</p>
                </div>
              </div>
            </div>

            {/* FAQ Box */}
            <div className="p-6 rounded-3xl bg-[#faefe8]/60 border border-[#f3ded2] space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#c25e36]">
                Quick FAQ
              </h3>
              <div className="space-y-2 text-xs text-[#57534e]">
                <p>
                  <strong className="text-[#1c1917]">Can anyone write a blog?</strong> Yes! Both readers and administrators can write and publish articles directly.
                </p>
                <p>
                  <strong className="text-[#1c1917]">Is InkSpace free?</strong> 100% free for writers and readers alike.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-8 sm:p-10 rounded-3xl bg-white border border-[#f0eee9] shadow-sm space-y-4"
            >
              {submitted && (
                <div className="p-4 rounded-2xl bg-[#ecfdf5] border border-[#a7f3d0] flex items-center gap-3 text-xs text-[#065f46]">
                  <CheckCircle2 className="w-5 h-5 text-[#10b981] shrink-0" />
                  <span>Message delivered! Thank you for reaching out. We will get back to you shortly.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full p-3 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full p-3 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Publishing Partnership or Technical Support"
                  className="w-full p-3 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#78716c] mb-1.5">
                  Your Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what's on your mind..."
                  className="w-full p-3 rounded-xl border border-[#e7e5e4] focus:border-[#c25e36] text-sm outline-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1c1917] hover:bg-[#333] text-white text-xs font-semibold shadow-md transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

