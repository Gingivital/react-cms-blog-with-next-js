import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-5 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/">
              <a className="flex items-center gap-2 font-heading font-bold text-xl text-white mb-3">
                <span className="text-brand-400 text-2xl">✦</span>
                <span>SmileComeback</span>
              </a>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Helping you rediscover the confidence of a brilliant smile. Science-backed tips, honest product reviews, and real results.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/posts"><a className="hover:text-white transition-colors">Blog</a></Link></li>
              <li><Link href="/teeth-whitening"><a className="hover:text-white transition-colors">Teeth Whitening</a></Link></li>
              <li><Link href="/smile-quiz"><a className="hover:text-white transition-colors">Smile Quiz</a></Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Affiliate Disclosure</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>&copy; {year} SmileComeback. All rights reserved.</p>
          <p className="text-xs">
            Disclaimer: Results may vary. This site may contain affiliate links.
          </p>
        </div>
      </div>
    </footer>
  );
}
