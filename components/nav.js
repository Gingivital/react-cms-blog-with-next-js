import { useState } from "react";
import Link from "next/link";

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 shadow-small">
      <div className="container mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-heading font-bold text-xl text-brand-600">
              <span className="text-2xl">✦</span>
              <span>SmileComeback</span>
            </a>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/posts">
              <a className="text-gray-600 font-medium hover:text-brand-600 transition-colors">Blog</a>
            </Link>
            <Link href="/teeth-whitening">
              <a className="text-gray-600 font-medium hover:text-brand-600 transition-colors">Teeth Whitening</a>
            </Link>
            <Link href="/smile-quiz">
              <a className="text-gray-600 font-medium hover:text-brand-600 transition-colors">Smile Quiz</a>
            </Link>
            <Link href="/teeth-whitening">
              <a className="btn-primary text-sm py-2 px-5">Get Whiter Teeth</a>
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-5 py-4 flex flex-col gap-4">
          <Link href="/posts">
            <a className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Blog</a>
          </Link>
          <Link href="/teeth-whitening">
            <a className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Teeth Whitening</a>
          </Link>
          <Link href="/smile-quiz">
            <a className="text-gray-700 font-medium" onClick={() => setMenuOpen(false)}>Smile Quiz</a>
          </Link>
          <Link href="/teeth-whitening">
            <a className="btn-primary text-sm text-center" onClick={() => setMenuOpen(false)}>Get Whiter Teeth</a>
          </Link>
        </div>
      )}
    </header>
  );
}
