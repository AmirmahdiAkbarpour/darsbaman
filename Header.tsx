import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from './Router';

interface MegaMenuItem {
  title: string;
  href: string;
}

interface MenuItem {
  title: string;
  href?: string;
  megaMenu?: MegaMenuItem[];
}

const menuItems: MenuItem[] = [
  {
    title: 'آموزش',
    megaMenu: [
      { title: 'ریاضی', href: '/math' },
      { title: 'علوم', href: '/science' },
      { title: 'عربی', href: '/arabic' },
      { title: 'ادبیات', href: '/literature' },
      { title: 'زبان', href: '/language' },
      { title: 'شطرنج', href: '/chess' },
    ],
  },
  { title: 'تدریس خصوصی', href: '/private-teaching' },
  { title: 'مشاوره', href: '/consulting' },
  { title: 'فروشگاه', href: '/shop' },
  { title: 'تماس با ما', href: '/contact' },
  { title: 'درباره ما', href: '/about' },
];

export default function Header() {
  const [isDark, setIsDark] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [mobileExpandedMenu, setMobileExpandedMenu] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setMobileExpandedMenu(null);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? 'bg-background/80 backdrop-blur-xl shadow-lg border-border'
          : 'bg-background border-border shadow-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="text-2xl lg:text-3xl bg-gradient-to-br from-primary to-accent bg-clip-text text-transparent"
            >
              درس با من
            </motion.div>
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-1">
            {menuItems.map((item) => (
              <div
                key={item.title}
                className="relative"
                onMouseEnter={() => item.megaMenu && setActiveMegaMenu(item.title)}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                {item.href ? (
                  <Link
                    href={item.href}
                    className="px-4 py-2 rounded-lg hover:bg-secondary transition-all duration-300"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <button className="px-4 py-2 rounded-lg hover:bg-secondary transition-all duration-300 flex items-center gap-1">
                    {item.title}
                    {item.megaMenu && <ChevronDown className="w-4 h-4" />}
                  </button>
                )}

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {item.megaMenu && activeMegaMenu === item.title && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full right-0 mt-2 w-64 bg-white dark:bg-card rounded-xl shadow-2xl border border-border overflow-hidden"
                    >
                      <div className="p-4 grid grid-cols-2 gap-2">
                        {item.megaMenu.map((subItem) => (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            className="p-3 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-center"
                          >
                            {subItem.title}
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* Theme Toggle & Mobile Menu Button */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-full bg-secondary hover:bg-accent transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-5 h-5 text-primary" />
              ) : (
                <Moon className="w-5 h-5 text-primary" />
              )}
            </motion.button>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden overflow-hidden"
            >
              <nav className="py-4 space-y-2">
                {menuItems.map((item) => (
                  <div key={item.title}>
                    {item.href ? (
                      <Link
                        href={item.href}
                        className="block px-4 py-3 rounded-lg hover:bg-secondary transition-all"
                      >
                        {item.title}
                      </Link>
                    ) : (
                      <>
                        <button
                          onClick={() =>
                            setMobileExpandedMenu(
                              mobileExpandedMenu === item.title ? null : item.title
                            )
                          }
                          className="w-full flex items-center justify-between px-4 py-3 rounded-lg hover:bg-secondary transition-all"
                        >
                          <span>{item.title}</span>
                          <motion.div
                            animate={{ rotate: mobileExpandedMenu === item.title ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDown className="w-5 h-5" />
                          </motion.div>
                        </button>

                        <AnimatePresence>
                          {item.megaMenu && mobileExpandedMenu === item.title && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="mr-4 mt-2 space-y-1 bg-secondary rounded-lg p-2"
                            >
                              {item.megaMenu.map((subItem) => (
                                <Link
                                  key={subItem.href}
                                  href={subItem.href}
                                  className="block px-4 py-2 rounded-lg hover:bg-primary hover:text-primary-foreground transition-all"
                                >
                                  {subItem.title}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}
                  </div>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}