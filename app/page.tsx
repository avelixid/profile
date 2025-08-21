import { Code, Palette, Database, Globe, Users, Zap, Star, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import Link from 'next/link';

const cleanNumber = (phone: string) => {
  // Remove spaces, +, and - characters and ensure it starts with 62
  const cleaned = phone.replace(/[\s\+\-]/g, '');
  return cleaned.startsWith('62') ? cleaned : cleaned.replace(/^0|^\+?62/, '62');
};

const data = {
  services: [
    { icon: Globe, title: 'Web Development', desc: 'Website kustom yang responsif, aman, dan scalable sesuai kebutuhan bisnis Anda.' },
    { icon: Database, title: 'Backend Development', desc: 'Server-side logic yang kuat, aman, dan dapat diintegrasikan dengan berbagai platform.' },
    { icon: Code, title: 'Frontend Development', desc: 'Antarmuka pengguna yang modern, interaktif, dan cepat dengan fokus pada UX yang powerful.' },
    { icon: Palette, title: 'UI/UX Design', desc: 'Riset, wireframing, dan prototyping untuk menghasilkan desain yang intuitif dan menarik.' },
  ],
  products: [
    {
      icon: Zap,
      title: 'SaaS Solutions',
      desc: 'Aplikasi berbasis cloud untuk mendukung kebutuhan bisnis seperti manajemen proyek, HR, dan tools kolaborasi.',
      bg: 'from-[#336699]/5 to-[#336699]/10',
      border: '#336699]/20',
      iconColor: '#336699',
    },
    {
      icon: Star,
      title: 'Internal Tools',
      desc: 'Produk yang awalnya dikembangkan untuk kebutuhan internal, kemudian dikembangkan untuk dipasarkan.',
      bg: 'from-[#4a8fcc]/5 to-[#4a8fcc]/10',
      border: '#4a8fcc]/20',
      iconColor: '#4a8fcc',
    },
    {
      icon: Users,
      title: 'Eksperimen Digital',
      desc: 'Aplikasi inovatif sebagai bagian dari Research & Development untuk solusi masa depan.',
      bg: 'from-[#5c99d9]/5 to-[#5c99d9]/10',
      border: '#5c99d9]/20',
      iconColor: '#5c99d9',
    },
  ],
  about: {
    points: [
      { title: 'Inovasi', desc: 'Selalu mengikuti teknologi terbaru dan menerapkannya dengan tepat' },
      { title: 'Kualitas', desc: 'Standar tinggi dalam desain, pengembangan, dan implementasi' },
      { title: 'Impact', desc: 'Fokus pada solusi yang benar-benar memberikan nilai tambah' },
    ],
    stats: [
      { value: '50+', label: 'Proyek Selesai' },
      { value: '98%', label: 'Kepuasan Klien' },
    ],
  },
  contact: {
    emails: ['avelixid@gmail.com'],
    phones: ['+62 852-1309-7595'],
    location: ['Ciamis, Jawa Barat', 'Indonesia'],
    hours: ['Senin - Jumat: 09:00 - 20:00', 'Sabtu: 09:00 - 15:00', 'Minggu: Tutup'],
  },
  footer: {
    company: {
      name: 'Avelix',
      description: 'Digital studio yang menghadirkan solusi teknologi inovatif untuk membantu bisnis Anda berkembang di era digital.',
    },
    links: {
      services: [
        { name: 'Web Development', href: '#services' },
        { name: 'Backend Development', href: '#services' },
        { name: 'Frontend Development', href: '#services' },
        { name: 'UI/UX Design', href: '#services' },
      ],
      company: [
        { name: 'Beranda', href: '#home' },
        { name: 'Layanan', href: '#services' },
        { name: 'Produk', href: '#products' },
        { name: 'Tentang Kami', href: '#about' },
        { name: 'Kontak', href: '#contact' },
      ],
    },
  },
};

const SectionHeading = ({ badgeText, title, description }: { badgeText: string; title: string; description: string }) => (
  <div className="text-center mb-12 sm:mb-16">
    <Badge variant="secondary" className="mb-4 bg-[#336699]/10 text-[#336699] text-xs sm:text-sm">
      {badgeText}
    </Badge>
    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4">{title}</h2>
    <p className="text-base sm:text-lg md:text-xl text-muted-foreground px-4 sm:px-0">{description}</p>
  </div>
);

export default function Home() {
  return (
    <>
      <main>
        {/* Hero Section */}
        <section id="home" className="pt-20 sm:pt-24 md:pt-32 pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
          <div className="max-w-7xl mx-auto w-full">
            <div className="text-center">
              <Badge variant="outline" className="mb-4 border-[#336699] text-[#336699] text-xs sm:text-sm">
                Digital Studio Terpercaya
              </Badge>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
                Digital Studio untuk{' '}
                <span className="bg-gradient-to-r from-[#336699] to-[#4d7db3] bg-clip-text text-transparent block sm:inline">Software Modern</span>
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-6 sm:mb-8 max-w-3xl mx-auto px-2 sm:px-0 leading-relaxed">
                Avelix menghadirkan solusi teknologi inovatif melalui layanan pengembangan software berkualitas dan produk digital yang berdampak nyata untuk bisnis Anda.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
                <Link href='#contact' className="w-full sm:w-auto flex items-center justify-center bg-[#336699] hover:bg-[#2a5580] text-white text-sm sm:text-base px-5 py-2 rounded-lg">
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
                {/* <Link href="/portfolio" className="w-full sm:w-auto border border-[#336699] text-[#336699] hover:bg-[#336699] hover:text-white text-sm sm:text-base px-5 py-2 rounded-lg">
                  Lihat Portfolio
                </Link> */}
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-24 md:py-28 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading badgeText="Layanan Kami" title="Layanan Avelix" description="Solusi teknologi lengkap untuk kebutuhan digital Anda" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {data.services.map((service, index) => (
                <div key={index}>
                  <Card className="hover:shadow-lg transition-all duration-300 hover:border-[#336699]/20 h-full flex flex-col">
                    <CardHeader className="pb-3">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center mb-2">
                        <service.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                      </div>
                      <CardTitle className="text-base sm:text-lg">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex flex-col flex-1 pt-0">
                      <CardDescription className="flex-1 text-sm sm:text-base leading-relaxed">{service.desc}</CardDescription>
                        {/* <Link href="#" className="inline-flex items-center text-[#336699] hover:text-[#2a5580] mt-4 text-sm">
                          Pelajari lebih lanjut
                          <ChevronRight className="w-4 h-4 ml-1" />
                        </Link> */}
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-24 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading badgeText="Produk Inovatif" title="Produk Avelix" description="Inovasi digital yang kami kembangkan untuk pasar" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {data.products.map((product, index) => (
                <div key={index} className="w-full">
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
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-24 md:py-28 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div className="order-2 lg:order-1">
                <Badge variant="secondary" className="mb-4 bg-[#336699]/10 text-[#336699] text-xs sm:text-sm">
                  Tentang Kami
                </Badge>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6">Tentang Avelix</h3>
                <p className="text-base sm:text-lg text-muted-foreground mb-6 leading-relaxed">
                  Avelix adalah digital studio yang menggabungkan kekuatan agency dan startup. Kami tidak hanya melayani klien, tapi juga membangun produk inovatif yang memberikan dampak nyata.
                </p>
                <div className="space-y-4 mb-8">
                  {data.about.points.map((point, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-[#336699] rounded-full mt-2 flex-shrink-0"></div>
                      <div>
                        <h4 className="font-semibold text-foreground text-sm sm:text-base">{point.title}</h4>
                        <p className="text-muted-foreground text-sm sm:text-base">{point.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                {/* <Link href="#" className="inline-flex items-center justify-center bg-[#336699] hover:bg-[#2a5580] text-white w-full sm:w-auto px-5 py-2 rounded-lg">
                  Pelajari Lebih Lanjut
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link> */}
              </div>
              <Card className="bg-gradient-to-br from-[#336699] to-[#4d7db3] border-0 text-white order-1 lg:order-2">
                <CardHeader>
                  <CardTitle className="text-xl sm:text-2xl text-white">Visi Kami</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/90 mb-6 text-sm sm:text-base leading-relaxed">
                    Menjadi digital studio yang mampu menghadirkan solusi teknologi inovatif, fungsional, dan berorientasi pada manusia.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    {data.about.stats.map((stat, index) => (
                      <div key={index} className="text-center">
                        <div className="text-2xl sm:text-3xl font-bold text-white">{stat.value}</div>
                        <div className="text-white/80 text-xs sm:text-sm">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-24 md:py-28 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading 
              badgeText="Hubungi Kami" 
              title="Mari Berkolaborasi" 
              description="Diskusikan kebutuhan proyek Anda dengan tim Avelix. Kami siap membantu mewujudkan ide digital Anda." 
            />
            
            <div className="flex flex-col items-center">
              <Card className="w-full max-w-4xl bg-gradient-to-br from-[#336699] to-[#4d7db3] text-white p-6 sm:p-10 border-0 shadow-xl">
                <CardHeader className="text-center p-0 mb-6">
                  <CardTitle className="text-2xl sm:text-3xl font-bold mb-2">
                    Punya ide proyek?
                  </CardTitle>
                  <CardDescription className="text-white/80 text-base sm:text-lg">
                    Jadwalkan panggilan untuk konsultasi gratis dan mari wujudkan ide Anda.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row justify-center gap-4 p-0">
                  <Button 
                    asChild
                    className="w-full sm:w-auto bg-white text-[#336699] hover:bg-gray-100 font-semibold text-base py-3 transition-colors"
                  >
                    <a href={`mailto:${data.contact.emails[0]}`}>
                      <Mail className="w-5 h-5 mr-2" />
                      Kirim Email
                    </a>
                  </Button>
                  <Button 
                    asChild
                    className="w-full sm:w-auto bg-transparent border border-white text-white hover:bg-white hover:text-green-500 font-semibold text-base py-3 transition-colors"
                  >
                    <a href={`https://wa.me/${cleanNumber(data.contact.phones[0])}`} target="_blank" rel="noopener noreferrer">
                      <Phone className="w-5 h-5 mr-2" />
                      Chat via WhatsApp
                    </a>
                  </Button>
                </CardContent>

              </Card>

              <div className="mt-16 text-center">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4">Informasi Tambahan</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 border border-[#336699]/20">
                      <Mail className="w-6 h-6 text-[#336699]" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Email</h4>
                    <a href={`mailto:${data.contact.emails[0]}`} className="text-muted-foreground hover:underline">
                      {data.contact.emails[0]}
                    </a>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 border border-[#336699]/20">
                      <Phone className="w-6 h-6 text-[#336699]" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Telepon</h4>
                    <a href={`https://wa.me/${cleanNumber(data.contact.phones[0])}`} className="text-muted-foreground hover:underline">
                      {data.contact.phones[0]}
                    </a>
                  </div>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-3 border border-[#336699]/20">
                      <MapPin className="w-6 h-6 text-[#336699]" />
                    </div>
                    <h4 className="font-semibold text-foreground mb-1">Lokasi</h4>
                    <p className="text-muted-foreground">{data.contact.location[0]}</p>
                    <p className="text-muted-foreground">{data.contact.location[1]}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* WhatsApp Floating Button */}
      <a href="https://wa.me/6285213097595" target="_blank" rel="noopener noreferrer" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-green-500 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors" aria-label="Chat via WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-6 sm:h-6">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div className="col-span-1 sm:col-span-2 md:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#336699' }}>
                  <Image src="/logo.png" alt="Avelix Logo" width={28} height={28} className="rounded-lg sm:w-8 sm:h-8" />
                </div>
                <span className="text-lg sm:text-xl font-bold text-foreground">{data.footer.company.name}</span>
              </div>
              <p className="text-muted-foreground mb-4 max-w-md text-sm sm:text-base leading-relaxed">{data.footer.company.description}</p>
              <div className="text-muted-foreground text-sm sm:text-base space-y-1">
                <p>Email: <a href={`mailto:${data.contact.emails[0]}`} className='text-muted-foreground hover:underline'>{data.contact.emails[0]}</a></p>
                <p>Phone: <a href={`https://wa.me/${cleanNumber(data.contact.phones[0])}`} className="text-muted-foreground hover:underline">{data.contact.phones[0]}</a></p>
              </div>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-foreground">Layanan</h4>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                {data.footer.links.services.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="hover:text-[#336699] transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-foreground">Perusahaan</h4>
              <ul className="space-y-2 text-muted-foreground text-sm sm:text-base">
                {data.footer.links.company.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="hover:text-[#336699] transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 sm:mt-12 pt-6 sm:pt-8 text-center text-muted-foreground text-xs sm:text-sm">
            <p>&copy; 2025 {data.footer.company.name}. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}