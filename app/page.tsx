import { ChevronRight, Code, Palette, Database, Globe, Users, Zap, Star, ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';

// Data consolidation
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
    emails: ['hello@avelix.com', 'info@avelix.com'],
    phones: ['+62 812-3456-7890', '+62 856-7890-1234'],
    location: ['Tasikmalaya, Jawa Barat', 'Indonesia'],
    hours: ['Senin - Jumat: 09:00 - 18:00', 'Sabtu: 09:00 - 15:00', 'Minggu: Tutup'],
  },
  footer: {
    company: {
      name: 'Avelix',
      description: 'Digital studio yang menghadirkan solusi teknologi inovatif untuk membantu bisnis Anda berkembang di era digital.',
    },
    links: {
      services: [
        { name: 'Web Development', href: '#' },
        { name: 'Backend Development', href: '#' },
        { name: 'Frontend Development', href: '#' },
        { name: 'UI/UX Design', href: '#' },
      ],
      company: [
        { name: 'Tentang Kami', href: '#' },
        { name: 'Portfolio', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Kontak', href: '#' },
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
                <Button size="lg" className="w-full sm:w-auto flex items-center justify-center bg-[#336699] hover:bg-[#2a5580] text-white text-sm sm:text-base px-6 py-3">
                  Konsultasi Gratis
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-[#336699] text-[#336699] hover:bg-[#336699] hover:text-white text-sm sm:text-base px-6 py-3">
                  Lihat Portfolio
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-12 sm:py-16 md:py-20 bg-muted/30">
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
                      <Button variant="ghost" size="sm" className="p-0 h-auto text-[#336699] hover:text-[#2a5580] mt-4 justify-start text-sm">
                        Pelajari lebih lanjut
                        <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-12 sm:py-16 md:py-20">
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
        <section id="about" className="py-12 sm:py-16 md:py-20 bg-muted/30">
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
        <section id="contact" className="py-12 sm:py-16 md:py-20 bg-muted/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading badgeText="Hubungi Kami" title="Mari Berkolaborasi" description="Diskusikan kebutuhan proyek Anda dengan tim Avelix. Kami siap membantu mewujudkan ide digital Anda." />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              <div className="space-y-6 sm:space-y-8 order-2 lg:order-1">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-4 sm:mb-6">Hubungi Kami</h3>
                  <div className="space-y-4">
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Email</h4>
                        {data.contact.emails.map((email, index) => (
                          <p key={index} className="text-muted-foreground text-sm sm:text-base">
                            {email}
                          </p>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Telepon</h4>
                        {data.contact.phones.map((phone, index) => (
                          <p key={index} className="text-muted-foreground text-sm sm:text-base">
                            {phone}
                          </p>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-start space-x-3 sm:space-x-4">
                      <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#336699]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 sm:w-6 sm:h-6 text-[#336699]" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1 text-sm sm:text-base">Lokasi</h4>
                        {data.contact.location.map((loc, index) => (
                          <p key={index} className="text-muted-foreground text-sm sm:text-base">
                            {loc}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-4 text-sm sm:text-base">Jam Operasional</h4>
                  <div className="space-y-2 text-muted-foreground text-sm sm:text-base">
                    {data.contact.hours.map((hour, index) => (
                      <p key={index}>{hour}</p>
                    ))}
                  </div>
                </div>
              </div>
              {/* Contact Form */}
              <Card className="bg-gradient-to-br from-[#336699] to-[#4d7db3] border-0 text-white order-1 lg:order-2">
                <CardHeader>
                  <CardTitle className="text-xl sm:text-2xl text-white">Mulai Proyek Anda</CardTitle>
                  <CardDescription className="text-white/80 text-sm sm:text-base">Ceritakan tentang proyek yang ingin Anda kembangkan</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-white mb-2">
                        Nama Depan
                      </label>
                      <input id="firstName" type="text" className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base" placeholder="John" />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-white mb-2">
                        Nama Belakang
                      </label>
                      <input id="lastName" type="text" className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base" placeholder="Doe" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-white mb-2">
                      Email
                    </label>
                    <input id="email" type="email" className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-white mb-2">
                      Jenis Layanan
                    </label>
                    <select id="service" className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-white/30 text-sm sm:text-base">
                      <option value="" className="text-gray-900">
                        Pilih Layanan
                      </option>
                      {data.services.map((service, index) => (
                        <option key={index} value={service.title.toLowerCase().replace(/\s/g, '')} className="text-gray-900">
                          {service.title}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-white mb-2">
                      Pesan
                    </label>
                    <textarea id="message" rows={4} className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/30 resize-none text-sm sm:text-base" placeholder="Ceritakan tentang proyek Anda..."></textarea>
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
      </main>

      {/* WhatsApp Floating Button */}
      <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 bg-green-500 text-white p-3 sm:p-4 rounded-full shadow-lg hover:bg-green-600 transition-colors" aria-label="Chat via WhatsApp">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:w-6 sm:h-6">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
        </svg>
      </a>

      {/* Footer */}
      <footer className="bg-card border-t py-8 sm:py-12">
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
                <p>Email: {data.contact.emails[0]}</p>
                <p>Phone: {data.contact.phones[0]}</p>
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