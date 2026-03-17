import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-[#2C2C2C] text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <img
              src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/0ecd8cbb0dbdf78e999c148e784475ff.png"
              alt="PROTAGONIST."
              className="h-20 w-auto mb-6"
            />
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              バリ島・セブ島留学で、人生の主人公になる。
              あなたの新しい一歩を全力でサポートします。
            </p>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-sm font-bold mb-5 text-white">サービス</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.protagonist-ryugaku.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  バリ島留学
                </a>
              </li>
              <li>
                <Link
                  to="/cebu-coming-soon"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  セブ島留学
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Column */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold mb-5 text-white">会社情報</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/about"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold mb-5 text-white">法的情報</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/legal/privacy"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/terms"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  特定商取引法に基づく表記
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/disclaimer"
                  className="text-white/60 hover:text-white text-sm transition-colors cursor-pointer"
                >
                  免責事項
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0">
            <p className="text-white/50 text-xs">
              © 2025 PROTAGONIST. All rights reserved.
            </p>
            <a
              href="https://readdy.ai/?ref=logo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/50 hover:text-white/70 text-xs transition-colors cursor-pointer"
            >
              Website Builder
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
