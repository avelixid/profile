'use client';
import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import { motion } from 'framer-motion';
import { ChevronRight, Code, Palette, Database, Globe, Users, Zap, Star, ArrowRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import Image from 'next/image';

const AvelixLandingPage = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Reduced offset for mobile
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
      const sections = ['home', 'services', 'products', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100; // Adjusted for mobile

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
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

  const menuItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'services', label: 'Layanan' },
    { id: 'products', label: 'Produk' },
    { id: 'about', label: 'Tentang' },
    { id: 'contact', label: 'Kontak' },
  ];

  const services = [
    { icon: Globe, title: 'Web Development', desc: 'Website kustom yang responsif, aman, dan scalable sesuai kebutuhan bisnis Anda.' },
    { icon: Database, title: 'Backend Development', desc: 'Server-side logic yang kuat, aman, dan dapat diintegrasikan dengan berbagai platform.' },
    { icon: Code, title: 'Frontend Development', desc: 'Antarmuka pengguna yang modern, interaktif, dan cepat dengan fokus pada UX yang powerful.' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Riset, wireframing, dan prototyping untuk menghasilkan desain yang intuitif dan menarik.' },
  ];

  const products = [
    { 
      icon: Zap, 
      title: 'SaaS Solutions', 
      desc: 'Aplikasi berbasis cloud untuk mendukung kebutuhan bisnis seperti manajemen proyek, HR, dan tools kolaborasi.', 
      bg: 'from-[#336699]/5 to-[#336699]/10', 
      border: '#336699]/20', 
      iconColor: '#336699'
    },
    { 
      icon: Star, 
      title: 'Internal Tools', 
      desc: 'Produk yang awalnya dikembangkan untuk kebutuhan internal, kemudian dikembangkan untuk dipasarkan.', 
      bg: 'from-[#4a8fcc]/5 to-[#4a8fcc]/10', 
      border: '#4a8fcc]/20', 
      iconColor: '#4a8fcc'
    },
    { 
      icon: Users, 
      title: 'Eksperimen Digital', 
      desc: 'Aplikasi inovatif sebagai bagian dari Research & Development untuk solusi masa depan.', 
      bg: 'from-[#5c99d9]/5 to-[#5c99d9]/10', 
      border: '#5c99d9]/20', 
      iconColor: '#5c99d9'
    },
  ]

  // Simple fade-in and slide-up animation variants
  const fadeIn = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  // Stagger container for a subtle delay effect on children
  const staggerContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  // Variants for each item in a staggered list
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/95 backdrop-blur-md z-50 border-b shadow-sm">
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
              <Button className="hidden lg:flex bg-[#336699] hover:bg-[#2a5580] text-white text-sm px-4 py-2">
                Mulai Proyek
              </Button>

              {/* Mobile Menu Button */}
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
                        <Button className="w-full bg-[#336699] hover:bg-[#2a5580] text-white py-3 rounded-xl font-semibold">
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

      {/* Hero Section */}
      <section id="home" className="pt-20 sm:pt-24 md:pt-32 pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          <div className="text-center">
            <motion.div variants={fadeIn} initial="initial" animate="animate">
              <Badge variant="outline" className="mb-4 border-[#336699] text-[#336699] text-xs sm:text-sm">
                Digital Studio Terpercaya
              </Badge>
            </motion.div>
            <motion.h1 
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-tight"
              variants={fadeIn} 
              initial="initial" 
              animate="animate" 
              transition={{ ...fadeIn.animate.transition, delay: 0.2 }}
            >
              Digital Studio untuk
              <motion.span 
                className="bg-gradient-to-r from-[#336699] to-[#4d7db3] bg-clip-text text-transparent block sm:inline"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                {' '}Software Modern
              </motion.span>
            </motion.h1>
            <motion.p 
              className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto px-2 sm:px-0 leading-relaxed"
              variants={fadeIn} 
              initial="initial" 
              animate="animate" 
              transition={{ ...fadeIn.animate.transition, delay: 0.6 }}
            >
              Avelix menghadirkan solusi teknologi inovatif melalui layanan pengembangan software berkualitas 
              dan produk digital yang berdampak nyata untuk bisnis Anda.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0"
              variants={fadeIn} 
              initial="initial" 
              animate="animate" 
              transition={{ ...fadeIn.animate.transition, delay: 0.8 }}
            >
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:w-auto flex items-center justify-center bg-[#336699] hover:bg-[#2a5580] text-white text-sm sm:text-base px-6 py-3">
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full sm:w-auto">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-[#336699] text-[#336699] hover:bg-[#336699] hover:text-white text-sm sm:text-base px-6 py-3">
                  Lihat Portfolio
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <Badge variant="secondary" className="mb-4 bg-[#336699]/10 text-[#336699] text-xs sm:text-sm">Layanan Kami</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">Layanan Avelix</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4 sm:px-0">Solusi teknologi lengkap untuk kebutuhan digital Anda</p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div key={index} variants={itemVariants} whileHover={{ y: -5 }} transition={{ duration: 0.2 }}>
                <Card className="hover:shadow-lg transition-all duration-300 hover:border-[#336699]/20 h-full flex flex-col">
                  <CardHeader className="pb-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center mb-2">
                      <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                    </div>
                    <CardTitle className="text-base sm:text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-1 pt-0">
                    <CardDescription className="flex-1 text-sm sm:text-base leading-relaxed">{service.desc}</CardDescription>
                    <Button variant="ghost" size="sm" className="p-0 h-auto text-[#336699] hover:text-[#2a5580] mt-4 justify-start text-sm">
                      Pelajari lebih lanjut
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-12 sm:py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <Badge variant="secondary" className="mb-4 bg-[#336699]/10 text-[#336699] text-xs sm:text-sm">Produk Inovatif</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">Produk Avelix</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4 sm:px-0">Inovasi digital yang kami kembangkan untuk pasar</p>
          </div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
            variants={staggerContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            {products.map((product, index) => (
              <motion.div 
                key={index} 
                variants={itemVariants}
                whileHover={{ scale: 1.02 }} 
                transition={{ duration: 0.2 }} 
                className="w-full"
              >
                <Card className={`bg-gradient-to-br ${product.bg} border-${product.border} h-full flex flex-col hover:shadow-lg transition-all duration-300`}>
                  <CardHeader className="pb-3">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center mb-2" style={{ backgroundColor: `${product.iconColor}1A` }}>
                      <product.icon className="w-5 h-5 sm:w-6 sm:h-6" style={{ color: product.iconColor }} />
                    </div>
                    <CardTitle className="text-base sm:text-lg">{product.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow pt-0">
                    <CardDescription className="text-sm sm:text-base leading-relaxed">{product.desc}</CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="order-2 lg:order-1">
              <Badge variant="secondary" className="mb-4 bg-[#336699]/10 text-[#336699] text-xs sm:text-sm">Tentang Kami</Badge>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">Tentang Avelix</h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
                Avelix adalah digital studio yang menggabungkan kekuatan agency dan startup. Kami tidak hanya 
                melayani klien, tapi juga membangun produk inovatif yang memberikan dampak nyata.
              </p>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#336699] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm sm:text-base">Inovasi</h4>
                    <p className="text-muted-foreground text-sm sm:text-base">Selalu mengikuti teknologi terbaru dan menerapkannya dengan tepat</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#336699] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm sm:text-base">Kualitas</h4>
                    <p className="text-muted-foreground text-sm sm:text-base">Standar tinggi dalam desain, pengembangan, dan implementasi</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-[#336699] rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-foreground text-sm sm:text-base">Impact</h4>
                    <p className="text-muted-foreground text-sm sm:text-base">Fokus pada solusi yang benar-benar memberikan nilai tambah</p>
                  </div>
                </div>
              </div>

              <Button className="bg-[#336699] hover:bg-[#2a5580] text-white w-full sm:w-auto">
                Pelajari Lebih Lanjut
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            
            <Card className="bg-gradient-to-br from-[#336699] to-[#4d7db3] border-0 text-white order-1 lg:order-2">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl text-white">Visi Kami</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-white/90 mb-6 text-sm sm:text-base leading-relaxed">
                  Menjadi digital studio yang mampu menghadirkan solusi teknologi inovatif, fungsional, 
                  dan berorientasi pada manusia.
                </p>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">50+</div>
                    <div className="text-white/80 text-xs sm:text-sm">Proyek Selesai</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl sm:text-3xl font-bold text-white">98%</div>
                    <div className="text-white/80 text-xs sm:text-sm">Kepuasan Klien</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 md:py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <Badge variant="secondary" className="mb-4 bg-[#336699]/10 text-[#336699] text-xs sm:text-sm">Hubungi Kami</Badge>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">Mari Berkolaborasi</h2>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto px-4 sm:px-0 leading-relaxed">
              Diskusikan kebutuhan proyek Anda dengan tim Avelix. Kami siap membantu mewujudkan ide digital Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Info */}
            <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Hubungi Kami</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Email</h4>
                      <p className="text-muted-foreground text-sm sm:text-base">hello@avelix.com</p>
                      <p className="text-muted-foreground text-sm sm:text-base">info@avelix.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Telepon</h4>
                      <p className="text-muted-foreground text-sm sm:text-base">+62 812-3456-7890</p>
                      <p className="text-muted-foreground text-sm sm:text-base">+62 856-7890-1234</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Star className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Lokasi</h4>
                      <p className="text-muted-foreground text-sm sm:text-base">Tasikmalaya, Jawa Barat</p>
                      <p className="text-muted-foreground text-sm sm:text-base">Indonesia</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-4 text-sm sm:text-base">Jam Operasional</h4>
                <div className="space-y-2 text-muted-foreground text-sm sm:text-base">
                  <p>Senin - Jumat: 09:00 - 18:00</p>
                  <p>Sabtu: 09:00 - 15:00</p>
                  <p>Minggu: Tutup</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-gradient-to-br from-[#336699] to-[#4d7db3] border-0 text-white order-1 lg:order-2">
              <CardHeader>
                <CardTitle className="text-xl sm:text-2xl text-white">Mulai Proyek Anda</CardTitle>
                <CardDescription className="text-white/80 text-sm sm:text-base">
                  Ceritakan tentang proyek yang ingin Anda kembangkan
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Nama Depan</label>
                    <input 
                      type="text" 
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white mb-2">Nama Belakang</label>
                    <input 
                      type="text" 
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base"
                      placeholder="Doe"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-white mb-2">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Jenis Layanan</label>
                  <select className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base">
                    <option value="" className="text-gray-900">Pilih Layanan</option>
                    <option value="web" className="text-gray-900">Web Development</option>
                    <option value="backend" className="text-gray-900">Backend Development</option>
                    <option value="frontend" className="text-gray-900">Frontend Development</option>
                    <option value="uiux" className="text-gray-900">UI/UX Design</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-white mb-2">Pesan</label>
                  <textarea 
                    rows={4}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none text-sm sm:text-base"
                    placeholder="Ceritakan tentang proyek Anda..."
                  ></textarea>
                </div>

                <Button className="w-full bg-white text-[#336699] hover:bg-white/90 font-semibold text-sm sm:text-base py-2 sm:py-3">
                  Kirim Pesan
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* WhatsApp Floating Button */}
      <motion.a
        href="https://wa.me/6281234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-green-500 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Chat via WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="sm:w-6 sm:h-6"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </motion.a>

      {/* Footer */}
      <footer className="bg-card border-t py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="col-span-1 sm:col-span-2 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#336699' }}>
                  <Image src="/logo.png" alt="Avelix Logo" width={28} height={28} className="rounded-lg sm:w-8 sm:h-8" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-foreground">Avelix</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md text-sm sm:text-base leading-relaxed">
                Digital studio yang menghadirkan solusi teknologi inovatif untuk membantu bisnis Anda berkembang di era digital.
              </p>
              <div className="text-muted-foreground text-sm sm:text-base space-y-1">
                <p>Email: hello@avelix.com</p>
                <p>Phone: +62 xxx-xxxx-xxxx</p>
              </div>
            </div>
            
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-foreground">Layanan</h4>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                <li><a href="#" className="hover:text-[#336699] transition-colors">Web Development</a></li>
                <li><a href="#" className="hover:text-[#336699] transition-colors">Backend Development</a></li>
                <li><a href="#" className="hover:text-[#336699] transition-colors">Frontend Development</a></li>
                <li><a href="#" className="hover:text-[#336699] transition-colors">UI/UX Design</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-foreground">Perusahaan</h4>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                <li><a href="#" className="hover:text-[#336699] transition-colors">Tentang Kami</a></li>
                <li><a href="#" className="hover:text-[#336699] transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-[#336699] transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-[#336699] transition-colors">Kontak</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-muted-foreground text-xs sm:text-sm">
            <p>&copy; 2025 Avelix. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AvelixLandingPage;