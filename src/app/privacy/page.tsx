import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="py-16 bg-white min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-[#78716c] hover:text-[#c25e36] mb-8">
          <ArrowLeft className="w-4 h-4" />
          <span>Back to home</span>
        </Link>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1c1917] font-serif-display mb-6">
          Privacy Policy
        </h1>
        <div className="prose text-sm text-[#57534e] space-y-4 leading-relaxed">
          <p>
            At InkSpace, we respect your digital privacy. This platform does not sell personal reading habits or track users across external ad networks.
          </p>
          <h2 className="text-lg font-bold text-[#1c1917] font-serif-display pt-4">Data We Store</h2>
          <p>
            We store only the information required to provide your reading and writing experience: your profile name, email, published stories, bookmarks, and comments.
          </p>
          <h2 className="text-lg font-bold text-[#1c1917] font-serif-display pt-4">Your Rights</h2>
          <p>
            You retain 100% intellectual copyright over your written stories. You may edit, unpublish, or delete your stories at any time.
          </p>
        </div>
      </div>
    </div>
  );
}

