import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img
              src="https://static.readdy.ai/image/981a8c8a6036ca02d524b31dac52c569/cc6548edfc4d725ee84880db442965fa.png"
              alt="PROTAGONIST."
              className="h-20 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                isActive('/')
                  ? 'text-primary'
                  : isScrolled
                  ? 'text-gray-700 hover:text-primary'
                  : 'text-white hover:text-primary'
              }`}
            >
              Home
            </Link>
            <Link
              to="/services"
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                isActive('/services')
                  ? 'text-primary'
                  : isScrolled
                  ? 'text-gray-700 hover:text-primary'
                  : 'text-white hover:text-primary'
              }`}
            >
              Services
            </Link>
            <Link
              to="/about"
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                isActive('/about')
                  ? 'text-primary'
                  : isScrolled
                  ? 'text-gray-700 hover:text-primary'
                  : 'text-white hover:text-primary'
              }`}
            >
              About
            </Link>
            <Link
              to="/blog"
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                isActive('/blog')
                  ? 'text-primary'
                  : isScrolled
                  ? 'text-gray-700 hover:text-primary'
                  : 'text-white hover:text-primary'
              }`}
            >
              Blog
            </Link>
            <Link
              to="/contact"
              className={`text-sm font-medium transition-colors whitespace-nowrap ${
                isActive('/contact')
                  ? 'text-primary'
                  : isScrolled
                  ? 'text-gray-700 hover:text-primary'
                  : 'text-white hover:text-primary'
              }`}
            >
              Contact
            </Link>
            <a
              href="https://lin.ee/oEhBlzd"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-sage-500 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-sage-600 transition-colors whitespace-nowrap flex items-center space-x-2"
            >
              <i className="ri-line-fill text-base"></i>
              <span>LINE で無料相談</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 cursor-pointer"
            aria-label="メニュー"
          >
            <div className="w-6 h-5 flex items-center justify-center">
              <i
                className={`text-2xl ${
                  isScrolled ? 'text-gray-700' : 'text-white'
                } ${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`}
              ></i>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-4 bg-white rounded-lg shadow-lg">
            <div className="flex flex-col space-y-4 px-6 py-4">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm font-medium ${
                  isActive('/') ? 'text-primary' : 'text-gray-700'
                }`}
              >
                Home
              </Link>
              <Link
                to="/services"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm font-medium ${
                  isActive('/services') ? 'text-primary' : 'text-gray-700'
                }`}
              >
                Services
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm font-medium ${
                  isActive('/about') ? 'text-primary' : 'text-gray-700'
                }`}
              >
                About
              </Link>
              <Link
                to="/blog"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm font-medium ${
                  isActive('/blog') ? 'text-primary' : 'text-gray-700'
                }`}
              >
                Blog
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm font-medium ${
                  isActive('/contact') ? 'text-primary' : 'text-gray-700'
                }`}
              >
                Contact
              </Link>
              <a
                href="https://lin.ee/oEhBlzd"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sage-500 text-white px-6 py-2.5 rounded-full text-sm font-medium text-center whitespace-nowrap"
              >
                <i className="ri-line-fill mr-2"></i>
                LINE で無料相談
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;