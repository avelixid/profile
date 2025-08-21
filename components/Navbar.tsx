'use client';

import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from './ui/button';
import { ArrowRight, ChevronRight, Menu, X } from 'lucide-react';

const menuItems = [
  { id: 'home', label: 'Beranda' },
  { id: 'services', label: 'Layanan' },
  { id: 'products', label: 'Produk' },
  { id: 'about', label: 'Tentang' },
  { id: 'contact', label: 'Kontak' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100;

      for (const item of menuItems) {
        const element = document.getElementById(item.id);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(item.id);
            break;
          }
        }
      }

      if (window.scrollY < 150) {
        setActiveSection('home');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md z-50 border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3 md:py-4">
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center space-x-2 focus:outline-none rounded-md p-1"
          >
            <div className="w-7 h-7 md:w-8 md:h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#336699' }}>
              <Image src="/logo.png" alt="Avelix Logo" width={28} height={28} className="rounded-lg md:w-8 md:h-h8" />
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

            {/* Mobile Menu */}
            <div className="lg:hidden">
              <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="sm" className="p-2 hover:bg-[#336699]/10">
                    {isMenuOpen ? (
                      <X className="h-5 w-5 text-[#336699]" />
                    ) : (
                      <Menu className="h-5 w-5 text-[#336699]" />
                    )}
                    <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[280px] sm:w-[320px] p-0">
                  <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b">
                      <div className="flex items-center space-x-2">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#336699' }}>
                          <Image src="/logo.png" alt="Avelix Logo" width={28} height={28} className="rounded-lg" />
                        </div>
                        <SheetTitle className="text-lg font-bold text-foreground">Avelix</SheetTitle>
                      </div>
                    </div>

                    {/* Description for Accessibility */}
                    <SheetDescription className="sr-only">Menu navigasi utama Avelix. Gunakan daftar di bawah untuk berpindah antar bagian halaman.</SheetDescription>

                    {/* Menu Items */}
                    <div className="flex flex-col flex-1 p-4 space-y-2">
                      {menuItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => scrollToSection(item.id)}
                          className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all duration-200 flex items-center justify-between group ${
                            activeSection === item.id
                              ? 'text-[#336699] bg-[#336699]/10 border border-[#336699]/20'
                              : 'text-muted-foreground hover:text-[#336699] hover:bg-[#336699]/5 border border-transparent'
                          }`}
                        >
                          <span>{item.label}</span>
                          <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${
                            activeSection === item.id ? 'text-[#336699]' : 'text-muted-foreground/50 group-hover:text-[#336699] group-hover:translate-x-1'
                          }`} />
                        </button>
                      ))}
                    </div>

                    {/* Bottom CTA */}
                    <div className="p-4 border-t bg-muted/30">
                      <Button className="w-full bg-[#336699] hover:bg-[#2a5580] text-white py-3 rounded-xl font-semibold" onClick={() => scrollToSection('contact')}>
                        <span>Mulai Proyek</span>
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                      <p className="text-xs text-muted-foreground text-center mt-2">
                        Siap membantu mewujudkan ide digital Anda
                      </p>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}