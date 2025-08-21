'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { ArrowRight, Menu, X } from 'lucide-react';

const menuItems = [
  { id: 'home', label: 'Beranda' },
  { id: 'services', label: 'Layanan' },
  { id: 'products', label: 'Produk' },
  { id: 'about', label: 'Tentang' },
  { id: 'contact', label: 'Kontak' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;

      window.scrollTo({
        top: elementPosition,
        behavior: 'smooth',
      });
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;

      // Handle navbar shadow/blur effect
      if (scrollPosition > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Handle active section
      const sections = document.querySelectorAll('section, main');
      let currentActiveSection = 'home';
      sections.forEach(section => {
        const sectionTop = (section as HTMLElement).offsetTop;
        const sectionHeight = (section as HTMLElement).offsetHeight;
        if (scrollPosition + window.innerHeight / 2 >= sectionTop && scrollPosition + window.innerHeight / 2 < sectionTop + sectionHeight) {
          const sectionId = section.getAttribute('id');
          if (sectionId) {
            currentActiveSection = sectionId;
          }
        }
      });
      setActiveSection(currentActiveSection);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-background/80 backdrop-saturate-[180%] backdrop-blur-[20px] shadow-sm border-b' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 md:py-4">
            <button
              onClick={() => scrollToSection('home')}
              className="flex items-center space-x-2 focus:outline-none rounded-md p-1"
            >
              <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#336699' }}>
                <Image src="/logo.png" alt="Avelix Logo" width={28} height={28} className="rounded-lg md:w-8 md:h-8" />
              </div>
              <span className="text-lg md:text-xl font-bold text-foreground">Avelix</span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden lg:flex space-x-6 xl:space-x-8">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                    activeSection === item.id
                      ? 'text-[#336699] bg-[#336699]/10'
                      : 'text-muted-foreground hover:text-[#336699] hover:bg-[#336699]/5'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-2">
              {/* Desktop CTA Button */}
              <Button className="hidden lg:flex bg-[#336699] hover:bg-[#2a5580] text-white text-sm px-4 py-2" onClick={() => scrollToSection('contact')}>
                Mulai Proyek
              </Button>

              {/* Mobile Menu Trigger */}
              <div className="lg:hidden">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="p-2 hover:bg-[#336699]/10"
                  onClick={() => setIsMobileMenuOpen(true)}
                >
                  <Menu className="h-5 w-5 text-[#336699]" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`
        fixed top-0 right-0 h-full w-[280px] z-50
        bg-background/95 backdrop-saturate-[180%] backdrop-blur-[20px] shadow-lg
        flex flex-col transition-transform duration-500 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        {/* Header with Close Button */}
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#336699' }}>
              <Image src="/logo.png" alt="Avelix Logo" width={32} height={32} className="rounded-lg" />
            </div>
            <span className="text-xl font-bold text-foreground">Avelix</span>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="p-2 hover:bg-[#336699]/10" 
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X className="h-5 w-5 text-[#336699]" />
            <span className="sr-only">Close menu</span>
          </Button>
        </div>

        {/* Menu Items */}
        <div className="flex flex-col flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                activeSection === item.id
                  ? 'text-[#336699] bg-[#336699]/10 border border-[#336699]/20'
                  : 'text-foreground hover:text-[#336699] hover:bg-[#336699]/5 border border-transparent'
              }`}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="p-4 border-t bg-muted/30">
          <Button 
            className="w-full bg-[#336699] hover:bg-[#2a5580] text-white py-3 rounded-xl font-semibold" 
            onClick={() => scrollToSection('contact')}
          >
            <span>Mulai Proyek</span>
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
          <p className="text-xs text-muted-foreground text-center mt-2">
            Siap membantu mewujudkan ide digital Anda
          </p>
        </div>
      </div>
    </>
  );
}