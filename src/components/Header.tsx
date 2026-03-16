import { useState, useEffect } from 'react';
import { Menu, X, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-scroll';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: '지급률', to: 'rates' },
    { name: '진행절차', to: 'process' },
    { name: '정책미납해결', to: 'solutions' },
    { name: '리얼후기', to: 'reviews' },
    { name: '자주묻는질문', to: 'faq' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto max-w-6xl px-5 h-[64px] flex items-center justify-between">
        <Link
          to="hero"
          smooth={true}
          duration={500}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="text-2xl font-black text-kakao-brown tracking-tighter">
            세모<span className="text-kakao-yellow">페이</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.to}
              smooth={true}
              duration={500}
              offset={-64}
              className="px-4 py-2 text-[15px] font-[600] text-[#333333] hover:text-[#3C1E1E] hover:bg-gray-50 rounded-lg transition-all cursor-pointer"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <button
            onClick={() => window.dispatchEvent(new CustomEvent('open-chat'))}
            className="bg-[#3C1E1E] hover:bg-[#2A1515] text-[#FEE500] px-5 py-2.5 rounded-full text-[14px] font-bold transition-colors shadow-md flex items-center gap-2 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" /> 실시간 상담하기
          </button>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden z-[99999] p-2 focus:outline-none"
          aria-label="메뉴 열기"
        >
          {isMobileMenuOpen ? (
            <X className="w-8 h-8 text-[#191919]" />
          ) : (
            <Menu className="w-8 h-8 text-[#191919]" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-b border-gray-100 absolute w-full shadow-xl overflow-hidden top-full left-0"
          >
            <nav className="flex flex-col p-5 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  offset={-64}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="mobile-link block p-3 rounded-xl hover:bg-gray-50 text-[16px] font-bold text-[#333333] cursor-pointer"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
