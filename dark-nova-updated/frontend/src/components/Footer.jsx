import { Link } from "react-router-dom";
import { FaFacebook, FaTiktok, FaInstagram, FaYoutube } from 'react-icons/fa';
import logo from '../assets/takhleeqpublication.png';

const Footer = () => {
  return (
    <footer className="bg-[#FDF8F6] text-gray-700 pt-16 pb-8 border-t border-[#f1dada]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="space-y-4">
            <Link to="/">
              <img
                src={logo}
                alt="Takhleeq Logo"
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-gray-600 leading-relaxed">
              Your gateway to a world of stories, knowledge, and adventure.
              Find your next favorite book today.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#7A1F1F] uppercase tracking-wider">
              Explore
            </h3>
            <ul className="space-y-3">
              <li><Link to="/" className="footer-link">Home</Link></li>
              <li><Link to="/books" className="footer-link">Books</Link></li>
              <li><Link to="/about" className="footer-link">About Us</Link></li>
              <li><Link to="/tests" className="footer-link">Test</Link></li>
              <li><Link to="/examination" className="footer-link">Examination System</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#7A1F1F] uppercase tracking-wider">
              Support
            </h3>
            <ul className="space-y-3">
              <li><Link to="/contact" className="footer-link">Help Center</Link></li>
              <li><Link to="/privacy" className="footer-link">Privacy Policy</Link></li>
              <li><Link to="/terms" className="footer-link">Terms of Service</Link></li>
              <li><Link to="/shipping" className="footer-link">Shipping Info</Link></li>
            </ul>
          </div>

          {/* Newsletter / Social */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-[#7A1F1F] uppercase tracking-wider">
              Stay Connected
            </h3>
            <p className="text-gray-600 mb-4">
              Join our newsletter for updates and exclusive offers.
            </p>
            <div className="flex gap-2 mb-6">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white border border-[#f1dada] text-gray-700 px-4 py-2 rounded-xl w-full focus:outline-none focus:ring-1 focus:ring-[#A52A2A] focus:border-[#A52A2A] transition-all"
              />
              <button
                type="button"
                className="bg-gradient-to-r from-[#7A1F1F] to-[#A52A2A] text-white px-4 py-2 rounded-xl font-bold hover:opacity-90 transition-all"
              >
                Go
              </button>
            </div>

            <div className="flex gap-4 text-xl">
              <a href="https://www.facebook.com/share/1FYgiqSSLJ/" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaFacebook className="hover:text-[#A52A2A] transition-colors" />
              </a>
              <a href="https://www.tiktok.com/@takhleeqpublications?_r=1&_t=ZS-92STLhSJxRJ" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaTiktok className="hover:text-[#A52A2A] transition-colors" />
              </a>
              <a href="https://www.instagram.com/takhleeqpublicationslhr?igsh=bWJ6eHg3bHExMGdz" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaInstagram className="hover:text-[#A52A2A] transition-colors" />
              </a>
              <a href="https://m.youtube.com/%40TakhleeqPublications" target="_blank" rel="noopener noreferrer" className="social-icon">
                <FaYoutube className="hover:text-[#A52A2A] transition-colors" />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-[#f1dada] pt-8 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} Takhleeq Store. All rights reserved.
        </div>
      </div>

      {/* Tailwind utility classes */}
      <style>
        {`
          .footer-link {
            @apply text-gray-600 hover:text-[#A52A2A] transition-all hover:pl-2;
          }
        `}
      </style>
    </footer>
  );
};

export default Footer;