import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-dark border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🔥</span>
              <span className="text-xl font-black tracking-tight">
                <span className="fire-text">FIREKID</span>
                <span className="text-white">PLAYZ</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Your one-stop shop for the hottest products. Quality you can trust, prices you&apos;ll love.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-sm text-gray-400 hover:text-fire-400 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-sm text-gray-400 hover:text-fire-400 transition-colors">
                  Categories
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="text-sm text-gray-400 hover:text-fire-400 transition-colors">
                  Reviews
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-sm font-semibold text-gray-200 uppercase tracking-wider mb-4">Powered By</h3>
            <p className="text-sm text-gray-400">
              Content managed with{' '}
              <a
                href="https://www.cosmicjs.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fire-400 hover:text-fire-300 transition-colors"
              >
                Cosmic
              </a>
              . Built with{' '}
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-fire-400 hover:text-fire-300 transition-colors"
              >
                Next.js
              </a>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-brand-border text-center">
          <p className="text-sm text-gray-500">
            &copy; {currentYear} Firekidplayz. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}