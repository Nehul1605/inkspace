import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="py-16 bg-white min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#78716c] hover:text-[#c25e36] mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1c1917] font-serif-display mb-6">
          Terms of Service
        </h1>
        <div className="prose text-sm text-[#57534e] space-y-4 leading-relaxed">
          <p>
            Welcome to InkSpace. By accessing or using our platform to read or publish stories, you agree to these Terms of Service.
          </p>
          <h2 className="text-lg font-bold text-[#1c1917] font-serif-display pt-4">Content Guidelines</h2>
          <p>
            We celebrate respectful, thoughtful, and creative expression. Harassment, hateful conduct, and malicious spam are strictly prohibited.
          </p>
          <h2 className="text-lg font-bold text-[#1c1917] font-serif-display pt-4">Author Ownership</h2>
          <p>
            You own all content you write on InkSpace. By posting, you grant InkSpace a non-exclusive license to display your article to our community.
          </p>
        </div>
      </div>
    </div>
  );
}

