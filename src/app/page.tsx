"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  MapPin,
  Clock,
  Mail,
  Menu,
  X,
  Instagram,
  Users,
  User,
  Heart,
  Sparkles,
  Check,
  ChevronDown,
  Train,
  Car,
  Footprints,
  Globe
} from "lucide-react";

type Language = "bs" | "en";

const translations = {
  bs: {
    // Navigation
    nav: {
      about: "O nama",
      services: "Usluge",
      location: "Lokacija",
      contact: "Kontakt",
    },
    // Hero
    hero: {
      tagline: "Pilates Reformer",
      title: "Unaprijedite svoj trening pod vodstvom premium studija",
      subtitle: "Premium Reformer Pilates u srcu Sarajeva. Mjesto gdje se snaga, pokret i mir susreću.",
      cta: "Rezervišite trening",
      learnMore: "Saznajte više",
    },
    // About
    about: {
      label: "O nama",
      title: "Dobrodošli u Moon Reformer Pilates Studio",
      intro: "Mjesto gdje se snaga, pokret i mir susreću. Smješten u srcu Starog Grada u Sarajevu, u mirnom i inspirativnom okruženju idealnom za fokus, pokret i obnovu energije.",
      description: "Naš studio nastao je iz želje da klijentima ponudimo vrhunsko iskustvo reformer pilatesa, uz poseban naglasak na kvalitet, sigurnost i individualni pristup. Vjerujemo da najbolji rezultati dolaze iz manjih grupa, zato su naši treninzi dizajnirani tako da svakom polazniku omogućimo dovoljno prostora, pažnje i preciznih uputa.",
      instructors: "Stručni instruktori",
      instructorsDesc: "Iskusni profesionalci",
      care: "Personalizovana briga",
      careDesc: "Prilagođeno vašim potrebama",
      philosophyTitle: "Naša filozofija",
      philosophy: [
        "Preciznost u svakom pokretu",
        "Svjesna veza između tijela i daha",
        "Holistički pristup treningu",
        "Čistoća, red i lijep ambijent"
      ],
      poweredBy: "Powered by",
    },
    // Services
    services: {
      label: "Naše usluge",
      title: "Pilates Reformer treninzi",
      subtitle: "Dizajnirani za sve vaše potrebe",
      group: {
        title: "Grupni trening",
        ratio: "4:1 omjer za personalnu pažnju",
        dropIn: "Drop-in (1 čas)",
        sessions4: "4 časa",
        sessions8: "8 časova",
        sessions12: "12 časova",
      },
      friends: {
        title: "Grupni trening sa prijateljima",
        desc: "Fiksni termin, vaši prijatelji, maksimalno 4 osobe",
        sessions4: "4 časa",
        sessions8: "8 časova",
        sessions12: "12 časova",
      },
      private: {
        title: "Privatni časovi",
        desc: "Individualna instrukcija prilagođena vašim potrebama",
        dropIn: "Drop-in (1 čas)",
        sessions4: "4 časa",
        sessions8: "8 časova",
        sessions12: "12 časova",
      },
      duration: "Svi treninzi traju 50-60 minuta",
      premium: "Premium verzija dostupna",
      appBooking: "Rezervacije putem aplikacije",
      appBookingDesc: "Kada se upišete, sve treninge rezervišete putem besplatne mobilne aplikacije za jednostavno i fleksibilno upravljanje treninzima.",
    },
    // Location
    location: {
      label: "Posjetite nas",
      title: "Posjetite naš studio",
      subtitle: "Naš cilj je jednostavan: da svaki trening bude vaš mali bijeg, trenutak za sebe i korak bliže snažnijem, uspravnijem i zdravijem tijelu.",
      infoTitle: "Informacije o studiju",
      address: "Adresa",
      hours: "Radno vrijeme",
      hoursWeekdays: "Radni dani: 7:00 - 11:00 i 16:00 - 20:00",
      hoursSunday: "Nedjelja: 10:00 - 13:00",
      email: "Email",
      directionsTitle: "Kako doći do nas?",
      directionsIntro: "Studio se nalazi na adresi Mula Mustafa Bašeskije 17, na prvom spratu, u srcu Sarajeva, između Katedrale i pijace Markale.",
      byTram: "Tramvajem",
      byTramDesc: "Linijama 1, 2, 3 ili 5 vozite se do stanice Katedrala, 2 minute hoda do studija.",
      byCar: "Automobilom",
      byCarDesc: "Javni parkinzi u blizini: BBI Centar (10 min hoda) ili Parking Braća Mulić (2 min hoda).",
      onFoot: "Pješice",
      onFootDesc: "Smješten u srcu grada, lako dostupan pješice iz većine centralnih lokacija.",
    },
    // CTA
    cta: {
      title: "Počnite svoju avanturu",
      subtitle: "Spremni da transformišete svoje tijelo i um? Rezervišite svoj prvi trening.",
      contact: "Primamo upite i rezervacije putem Instagrama ili emaila:",
    },
    // Footer
    footer: {
      tagline: "Mjesto gdje se snaga, pokret i mir susreću.",
      rights: "© 2024 Moon Reformer Pilates. Sva prava zadržana.",
    },
  },
  en: {
    // Navigation
    nav: {
      about: "About",
      services: "Services",
      location: "Location",
      contact: "Contact",
    },
    // Hero
    hero: {
      tagline: "Pilates Reformer",
      title: "Elevate your practice under celestial guidance",
      subtitle: "Premium Reformer Pilates in the heart of Sarajevo. Where strength, movement, and tranquility meet.",
      cta: "Book Your Session",
      learnMore: "Learn More",
    },
    // About
    about: {
      label: "About Us",
      title: "Welcome to Moon Reformer Pilates Studio",
      intro: "A place where strength, movement and tranquility meet. Located in the heart of Sarajevo's Old Town, in a peaceful and inspiring environment ideal for focus, movement and energy renewal.",
      description: "Our studio was created out of a desire to offer our clients the ultimate reformer Pilates experience, with a special emphasis on quality, safety and an individual approach. We believe that the best results come from smaller groups, which is why our workouts are designed to provide each participant with enough space, attention and precise instructions.",
      instructors: "Expert Instructors",
      instructorsDesc: "Certified professionals",
      care: "Personalized Care",
      careDesc: "Tailored to your needs",
      philosophyTitle: "Our Philosophy",
      philosophy: [
        "Precision in every movement",
        "Mindful connection between body and breath",
        "Holistic approach to wellness",
        "Premium, serene environment"
      ],
      poweredBy: "Powered by",
    },
    // Services
    services: {
      label: "Our Services",
      title: "Premium Reformer Pilates",
      subtitle: "Sessions designed for every level",
      group: {
        title: "Group Training",
        ratio: "4:1 ratio for personalized attention",
        dropIn: "Drop-in (1 session)",
        sessions4: "4 sessions",
        sessions8: "8 sessions",
        sessions12: "12 sessions",
      },
      friends: {
        title: "Friends Group Training",
        desc: "Fixed timeslot, your friends, max 4 people",
        sessions4: "4 sessions",
        sessions8: "8 sessions",
        sessions12: "12 sessions",
      },
      private: {
        title: "Private Sessions",
        desc: "Personalized one-on-one instruction",
        dropIn: "Drop-in (1 session)",
        sessions4: "4 sessions",
        sessions8: "8 sessions",
        sessions12: "12 sessions",
      },
      duration: "All sessions last 50-60 minutes",
      premium: "Premium upgrade available",
      appBooking: "Book via Mobile App",
      appBookingDesc: "Once enrolled, you will book all your sessions through our mobile app for easy and flexible management of your workouts.",
    },
    // Location
    location: {
      label: "Visit Us",
      title: "Visit Our Studio",
      subtitle: "Our goal is simple: for every workout to be your little escape, a moment for yourself and a step closer to a stronger, more upright and healthier body.",
      infoTitle: "Studio Information",
      address: "Address",
      hours: "Studio Hours",
      hoursWeekdays: "Working days: 7:00 AM - 11:00 AM & 4:00 PM - 8:00 PM",
      hoursSunday: "Sunday: 10:00 AM - 1:00 PM",
      email: "Email",
      directionsTitle: "Getting Here",
      directionsIntro: "The studio is located at Mula Mustafa Bašeskije 17, on the first floor, in the heart of Sarajevo, between the Cathedral and Markale market.",
      byTram: "By Tram",
      byTramDesc: "Take lines 1, 2, 3 or 5 to the Cathedral station, 2-minute walk to the studio.",
      byCar: "By Car",
      byCarDesc: "Public parking nearby: BBI Center (10 min walk) or Parking Braća Mulić (2 min walk).",
      onFoot: "On Foot",
      onFootDesc: "Located in the heart of the city, easily walkable from most central locations.",
    },
    // CTA
    cta: {
      title: "Begin Your Journey",
      subtitle: "Ready to transform your body and mind? Book your first session today.",
      contact: "We accept inquiries and reservations via Instagram or email:",
    },
    // Footer
    footer: {
      tagline: "Elevating movement, inspiring transformation.",
      rights: "© 2024 Moon Reformer Pilates. All rights reserved.",
    },
  },
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

// Moon Logo component
const MoonLogo = ({ className = "", dark = false }: { className?: string; dark?: boolean }) => (
  <div className={`relative ${className}`}>
    <Image
      src="/moon-logo.png"
      alt="Moon Reformer Pilates"
      fill
      className={`object-contain ${dark ? "invert" : ""}`}
    />
  </div>
);

export default function HomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<Language>("bs");
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const t = translations[language];

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#services", label: t.nav.services },
    { href: "#location", label: t.nav.location },
  ];

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const toggleLanguage = () => {
    setLanguage(language === "bs" ? "en" : "bs");
    setLangMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 overflow-x-hidden">
      {/* Subtle background pattern */}
      <div className="fixed inset-0 pointer-events-none bg-dots-subtle opacity-50" />

      {/* Navigation */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-100"
      >
        <div className="container mx-auto px-4">
          <nav className="py-4">
            <div className="flex items-center justify-between">
              <Link href="/">
                <MoonLogo className="w-28 h-12" dark />
              </Link>
              
              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                  <button 
                    key={link.href}
                    onClick={() => scrollToSection(link.href)}
                    className="text-neutral-600 hover:text-neutral-900 transition-colors animated-underline text-sm tracking-wide"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              {/* Desktop Language Switcher & CTA */}
              <div className="hidden md:flex items-center gap-4">
                {/* Language Switcher */}
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-neutral-100 transition-colors text-sm"
                >
                  <Globe className="w-4 h-4 text-neutral-500" />
                  <span className="font-medium uppercase">{language}</span>
                </button>

                <a
                  href="https://instagram.com/moon.reformer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-moon text-white rounded-full text-sm font-medium hover:bg-moon-dark transition-colors"
                >
                  {t.nav.contact}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              {/* Mobile: Language + Hamburger */}
              <div className="flex md:hidden items-center gap-2">
                <button
                  onClick={toggleLanguage}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full hover:bg-neutral-100 transition-colors text-sm"
                >
                  <Globe className="w-4 h-4 text-neutral-500" />
                  <span className="font-medium uppercase text-xs">{language}</span>
                </button>
                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
                  aria-label="Open menu"
                >
                  <Menu className="w-6 h-6" />
                </button>
              </div>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] md:hidden"
          >
            <div 
              className="absolute inset-0 bg-white"
              onClick={() => setMobileMenuOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="relative h-full flex flex-col"
            >
              {/* Mobile Header */}
              <div className="container mx-auto px-4 pt-4">
                <div className="py-4 flex items-center justify-between">
                  <Link href="/" onClick={() => setMobileMenuOpen(false)}>
                    <MoonLogo className="w-28 h-12" dark />
                  </Link>
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 rounded-full hover:bg-neutral-100 transition-colors"
                    aria-label="Close menu"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              {/* Mobile Navigation Links */}
              <div className="flex-1 flex flex-col justify-center px-8">
                <nav className="space-y-2">
                  {navLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.2 + i * 0.1 }}
                    >
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="block py-4 text-4xl font-display font-medium text-neutral-900 hover:text-moon transition-colors"
                      >
                        {link.label}
                      </button>
                    </motion.div>
                  ))}
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.6 }}
                  className="mt-12"
                >
                  <a
                    href="https://instagram.com/moon.reformer"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-8 py-4 bg-moon text-white rounded-full font-medium text-lg hover:bg-moon-dark transition-colors"
                  >
                    {t.nav.contact}
                    <ArrowRight className="w-5 h-5" />
                  </a>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, delay: 0.7 }}
                className="px-8 pb-8 text-center"
              >
                <p className="text-neutral-500 text-sm">hello@moonpilates.ba</p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20">
        {/* Decorative elements */}
        <div className="absolute top-1/4 right-10 w-64 h-64 bg-moon/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-10 w-48 h-48 bg-sage-200/50 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial="initial"
            animate="animate"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            {/* Moon icon */}
            <motion.div variants={fadeInUp} className="mb-8">
              <MoonLogo className="w-48 h-16 mx-auto" dark />
            </motion.div>

            {/* Main headline */}
            <motion.p 
              variants={fadeInUp}
              className="text-moon tracking-[0.3em] uppercase text-sm mb-6"
            >
              {t.hero.tagline}
            </motion.p>

            <motion.h1 
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-medium leading-[1.1] tracking-tight mb-8"
            >
              {t.hero.title}
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-lg sm:text-xl text-neutral-600 max-w-2xl mx-auto mb-12"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* CTA buttons */}
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://instagram.com/moon.reformer"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-moon text-white rounded-full font-medium hover:bg-moon-dark transition-all hover:shadow-lg"
              >
                {t.hero.cta}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <button
                onClick={() => scrollToSection('#about')}
                className="group inline-flex items-center justify-center gap-2 px-8 py-4 border border-neutral-300 rounded-full font-medium hover:bg-neutral-50 transition-colors"
              >
                {t.hero.learnMore}
                <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <div className="w-6 h-10 rounded-full border-2 border-neutral-300 flex items-start justify-center p-2">
            <motion.div 
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 bg-moon rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 sm:py-32 bg-sage-50/50">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <span className="text-moon tracking-[0.2em] uppercase text-sm mb-4 block">{t.about.label}</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium mb-8">
              {t.about.title}
            </h2>
            <p className="text-lg text-neutral-600 leading-relaxed">
              {t.about.intro}
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto mb-20"
          >
            <p className="text-center text-neutral-600 leading-relaxed text-lg">
              {t.about.description}
            </p>
          </motion.div>

          {/* Features grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="p-8 bg-white rounded-2xl shadow-soft hover-lift"
            >
              <div className="w-14 h-14 rounded-full bg-moon/10 flex items-center justify-center mb-6">
                <Users className="w-7 h-7 text-moon" />
              </div>
              <h3 className="text-2xl font-display font-medium mb-3">{t.about.instructors}</h3>
              <p className="text-neutral-600">{t.about.instructorsDesc}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-8 bg-white rounded-2xl shadow-soft hover-lift"
            >
              <div className="w-14 h-14 rounded-full bg-moon/10 flex items-center justify-center mb-6">
                <Heart className="w-7 h-7 text-moon" />
              </div>
              <h3 className="text-2xl font-display font-medium mb-3">{t.about.care}</h3>
              <p className="text-neutral-600">{t.about.careDesc}</p>
            </motion.div>
          </div>

          {/* Philosophy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <div className="text-center mb-12">
              <h3 className="text-3xl font-display font-medium mb-4">{t.about.philosophyTitle}</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {t.about.philosophy.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex items-start gap-3 p-4"
                >
                  <Sparkles className="w-5 h-5 text-moon flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-700">{item}</span>
                </motion.div>
              ))}
            </div>

            {/* Powered by badge */}
            <div className="mt-16 text-center">
              <p className="text-sm text-neutral-400 mb-2">{t.about.poweredBy}</p>
              <p className="text-lg font-display font-medium text-moon">Bezdrob Transformation Program</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 sm:py-32">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-moon tracking-[0.2em] uppercase text-sm mb-4 block">{t.services.label}</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium mb-6">
              {t.services.title}
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              {t.services.subtitle}
            </p>
          </motion.div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* Group Training */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl border border-neutral-200 p-8 hover-lift"
            >
              <div className="w-12 h-12 rounded-full bg-moon/10 flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-moon" />
              </div>
              <h3 className="text-2xl font-display font-medium mb-2">{t.services.group.title}</h3>
              <p className="text-neutral-500 mb-8">{t.services.group.ratio}</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                  <span className="text-neutral-600">{t.services.group.dropIn}</span>
                  <span className="font-medium text-lg">50 BAM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                  <span className="text-neutral-600">{t.services.group.sessions4}</span>
                  <span className="font-medium text-lg">130 BAM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                  <span className="text-neutral-600">{t.services.group.sessions8}</span>
                  <span className="font-medium text-lg">230 BAM</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-neutral-600">{t.services.group.sessions12}</span>
                  <span className="font-medium text-lg">310 BAM</span>
                </div>
              </div>
            </motion.div>

            {/* Friends Group */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-moon text-white rounded-3xl p-8 hover-lift relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mb-6">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-display font-medium mb-2">{t.services.friends.title}</h3>
                <p className="text-white/70 mb-8">{t.services.friends.desc}</p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center py-3 border-b border-white/20">
                    <span className="text-white/80">{t.services.friends.sessions4}</span>
                    <span className="font-medium text-lg">150 BAM</span>
                  </div>
                  <div className="flex justify-between items-center py-3 border-b border-white/20">
                    <span className="text-white/80">{t.services.friends.sessions8}</span>
                    <span className="font-medium text-lg">280 BAM</span>
                  </div>
                  <div className="flex justify-between items-center py-3">
                    <span className="text-white/80">{t.services.friends.sessions12}</span>
                    <span className="font-medium text-lg">390 BAM</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Private Sessions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl border border-neutral-200 p-8 hover-lift"
            >
              <div className="w-12 h-12 rounded-full bg-moon/10 flex items-center justify-center mb-6">
                <User className="w-6 h-6 text-moon" />
              </div>
              <h3 className="text-2xl font-display font-medium mb-2">{t.services.private.title}</h3>
              <p className="text-neutral-500 mb-8">{t.services.private.desc}</p>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                  <span className="text-neutral-600">{t.services.private.dropIn}</span>
                  <span className="font-medium text-lg">60 BAM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                  <span className="text-neutral-600">{t.services.private.sessions4}</span>
                  <span className="font-medium text-lg">220 BAM</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                  <span className="text-neutral-600">{t.services.private.sessions8}</span>
                  <span className="font-medium text-lg">420 BAM</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-neutral-600">{t.services.private.sessions12}</span>
                  <span className="font-medium text-lg">600 BAM</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-neutral-600 mb-8">
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-moon" />
                <span>{t.services.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Check className="w-5 h-5 text-moon" />
                <span>{t.services.premium}</span>
              </div>
            </div>
            
            <div className="p-6 bg-sage-50 rounded-2xl">
              <p className="text-neutral-700">
                <span className="font-medium">{t.services.appBooking}:</span> {t.services.appBookingDesc}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-24 sm:py-32 bg-neutral-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-moon-light tracking-[0.2em] uppercase text-sm mb-4 block">{t.location.label}</span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium mb-6">
              {t.location.title}
            </h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              {t.location.subtitle}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Studio Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-display font-medium mb-6">{t.location.infoTitle}</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-moon/20 flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-moon-light" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{t.location.address}</p>
                      <p className="text-neutral-400">Mula Mustafa Bašeskije 17</p>
                      <p className="text-neutral-400">71000 Sarajevo</p>
                      <p className="text-neutral-400">Bosnia and Herzegovina</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-moon/20 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-moon-light" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{t.location.hours}</p>
                      <p className="text-neutral-400">{t.location.hoursWeekdays}</p>
                      <p className="text-neutral-400">{t.location.hoursSunday}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-moon/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-moon-light" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{t.location.email}</p>
                      <a href="mailto:hello@moonpilates.ba" className="text-moon-light hover:text-moon-lighter transition-colors">
                        hello@moonpilates.ba
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Getting Here */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-display font-medium mb-6">{t.location.directionsTitle}</h3>
                <p className="text-neutral-400 mb-8">
                  {t.location.directionsIntro}
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center flex-shrink-0">
                      <Train className="w-5 h-5 text-neutral-400" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{t.location.byTram}</p>
                      <p className="text-neutral-400 text-sm">{t.location.byTramDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center flex-shrink-0">
                      <Car className="w-5 h-5 text-neutral-400" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{t.location.byCar}</p>
                      <p className="text-neutral-400 text-sm">{t.location.byCarDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center flex-shrink-0">
                      <Footprints className="w-5 h-5 text-neutral-400" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{t.location.onFoot}</p>
                      <p className="text-neutral-400 text-sm">{t.location.onFootDesc}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 sm:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-sage-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-moon/5 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <MoonLogo className="w-40 h-12 mx-auto mb-8" dark />
            
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-medium mb-6">
              {t.cta.title}
            </h2>
            <p className="text-xl text-neutral-600 mb-4">
              {t.cta.subtitle}
            </p>
            <p className="text-neutral-500 mb-10">
              {t.cta.contact}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://instagram.com/moon.reformer"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 bg-neutral-900 text-white rounded-full font-medium hover:bg-neutral-800 transition-colors"
              >
                <Instagram className="w-5 h-5" />
                @moon.reformer
              </a>
              <a
                href="mailto:hello@moonpilates.ba"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-neutral-300 rounded-full font-medium hover:bg-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                hello@moonpilates.ba
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-neutral-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <MoonLogo className="w-24 h-8" dark />
              <div>
                <p className="font-display font-medium">Moon Reformer Pilates</p>
                <p className="text-sm text-neutral-500">{t.footer.tagline}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-neutral-500">
              <a href="mailto:hello@moonpilates.ba" className="hover:text-neutral-900 transition-colors">
                hello@moonpilates.ba
              </a>
              <span>•</span>
              <span>Mula Mustafa Bašeskije 17, Sarajevo</span>
            </div>
          </div>
          
          <div className="mt-8 pt-8 border-t border-neutral-100 text-center">
            <p className="text-sm text-neutral-400">
              {t.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
