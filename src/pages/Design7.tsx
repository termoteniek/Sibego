import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Box,
  Layers,
  Zap,
  Globe,
  Terminal,
  Code,
  Database,
  Shield,
  Smartphone,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

// ============================================
// BRUTALIST BACKGROUND
// ============================================

const BrutalistBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 bg-white">
      {/* Grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:100px_100px] opacity-20" />

      {/* Horizontal lines */}
      <motion.div
        animate={{ top: ['-100%', '200%'] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-x-0 h-px bg-black opacity-10"
      />

      {/* Scanning effect */}
      <motion.div
        animate={{ top: ['0%', '100%'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-x-0 h-2 bg-black/5"
      />
    </div>
  );
};

// ============================================
// NAVIGATION
// ============================================

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['WORK', 'SERVICES', 'ABOUT', 'CONTACT'];

  return (
    <nav
      className={`fixed top-10 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white border-b-2 border-black' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1920px] mx-auto px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-2"
          >
            <div className="w-12 h-12 bg-black flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="w-8 h-8 border-2 border-white rounded-full"
              />
            </div>
            <span className="text-2xl font-black tracking-tighter">
              SIBE<span className="font-light">GO</span>
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="px-4 py-2 text-sm font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
              >
                {link}
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-black text-white font-bold uppercase text-sm tracking-wider hover:bg-white hover:text-black hover:border-2 hover:border-black transition-all"
            >
              Start Project
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <button
            className="md:hidden p-2 border-2 border-black"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t-2 border-black"
          >
            <div className="px-8 py-8 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block px-4 py-3 text-xl font-black uppercase hover:bg-black hover:text-white transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// ============================================
// HERO SECTION
// ============================================

const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-8 pt-20">
      {/* Decorative elements */}
      <motion.div
        style={{ y }}
        className="absolute top-1/4 left-8 hidden lg:block"
      >
        <div className="w-64 h-64 border-4 border-black rounded-full flex items-center justify-center">
          <div className="w-48 h-48 bg-black rounded-full" />
        </div>
      </motion.div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 text-center max-w-6xl mx-auto"
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-6 py-3 border-2 border-black bg-white mb-8"
        >
          <div className="w-3 h-3 bg-black rounded-full animate-pulse" />
          <span className="text-sm font-bold uppercase tracking-widest">
            Available for new projects
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-black text-black mb-8 leading-[0.9] tracking-tighter"
        >
          <span className="block">DIGITAL</span>
          <span className="block">EXCELLENCE</span>
          <span className="block text-white bg-black px-4">REDEFINED</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xl md:text-2xl text-black max-w-2xl mx-auto mb-12 font-medium"
        >
          We craft bold digital experiences for brands that dare to be different.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, x: 10 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center space-x-4 px-10 py-5 bg-black text-white font-bold uppercase tracking-wider rounded-none hover:bg-white hover:text-black hover:border-2 hover:border-black transition-all"
          >
            <span>View Work</span>
            <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-2" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-5 bg-white text-black font-bold uppercase tracking-wider border-2 border-black hover:bg-black hover:text-white transition-all"
          >
            Contact Us
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <span className="text-xs font-bold uppercase tracking-widest mb-2">Scroll</span>
          <div className="w-1 h-12 bg-black" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// ============================================
// STATS SECTION
// ============================================

const StatsSection = () => {
  const stats = [
    { value: '250+', label: 'PROJECTS', sub: 'Delivered worldwide' },
    { value: '50+', label: 'CLIENTS', sub: 'Enterprise partners' },
    { value: '15+', label: 'YEARS', sub: 'Of excellence' },
    { value: '25+', label: 'AWARDS', sub: 'Industry recognition' },
  ];

  return (
    <section className="py-20 bg-black text-white">
      <div className="max-w-[1920px] mx-auto px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-white/20">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group cursor-pointer px-4"
            >
              <div className="text-5xl md:text-7xl font-black mb-2 tracking-tighter">
                {stat.value}
              </div>
              <div className="text-xl font-bold uppercase tracking-wider mb-1">
                {stat.label}
              </div>
              <div className="text-white/50 text-sm font-medium">
                {stat.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// SERVICES SECTION
// ============================================

const ServicesSection = () => {
  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Custom websites and web applications built with cutting-edge technologies.',
      number: '01',
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Native and cross-platform mobile applications for iOS and Android.',
      number: '02',
    },
    {
      icon: Layers,
      title: 'UI/UX Design',
      description: 'User-centric design that combines aesthetics with functionality.',
      number: '03',
    },
    {
      icon: Database,
      title: 'Backend Systems',
      description: 'Scalable server-side architecture and database solutions.',
      number: '04',
    },
    {
      icon: Shield,
      title: 'Security',
      description: 'Enterprise-grade security solutions and compliance frameworks.',
      number: '05',
    },
    {
      icon: Zap,
      title: 'Performance',
      description: 'Optimization services for speed, scalability, and reliability.',
      number: '06',
    },
  ];

  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-[1920px] mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center space-x-4 mb-4">
            <div className="h-1 w-20 bg-black" />
            <span className="font-mono text-sm">// SERVICES</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter">
            WHAT WE DO
          </h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-black">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="bg-white p-12 group cursor-pointer relative overflow-hidden"
            >
              {/* Number */}
              <div className="text-8xl font-black text-black/5 mb-4">
                {service.number}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 bg-black flex items-center justify-center mb-6 group-hover:bg-white group-hover:border-2 group-hover:border-black transition-all">
                <service.icon className="w-8 h-8 text-white group-hover:text-black transition-colors" />
              </div>

              {/* Title */}
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-black/70 leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Arrow */}
              <div className="flex items-center space-x-2 font-bold uppercase text-sm tracking-wider">
                <span>Learn More</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-2 group-hover:-translate-y-1" />
              </div>

              {/* Hover accent */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-black group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// WORK SECTION
// ============================================

const WorkSection = () => {
  const projects = [
    { title: 'NEON FINANCE', category: 'Fintech Platform', size: 'large' },
    { title: 'CYBER CORP', category: 'Corporate Identity', size: 'small' },
    { title: 'META SHOP', category: 'E-commerce', size: 'small' },
    { title: 'AI STUDIO', category: 'Machine Learning', size: 'large' },
  ];

  return (
    <section id="work" className="py-32 bg-black">
      <div className="max-w-[1920px] mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <div className="flex items-center space-x-4 mb-4">
              <div className="h-1 w-20 bg-white" />
              <span className="font-mono text-sm text-white/70">// WORK</span>
            </div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">
              SELECTED WORK
            </h2>
          </div>
          <motion.a
            href="#"
            whileHover={{ x: 10 }}
            className="flex items-center space-x-4 text-white font-bold uppercase tracking-wider hover:text-black/30 transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-6 h-6" />
          </motion.a>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className={`group cursor-pointer ${project.size === 'large' ? 'md:col-span-2' : ''}`}
            >
              <div className="relative bg-white aspect-video overflow-hidden">
                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <Box className="w-12 h-12 bg-black flex items-center justify-center">
                      <div className="w-4 h-4 border-2 border-white rounded-full" />
                    </Box>
                    <div className="w-12 h-12 border-2 border-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-6 h-6" />
                    </div>
                  </div>

                  <div>
                    <span className="inline-block px-4 py-2 bg-black text-white text-sm font-bold uppercase tracking-wider mb-4">
                      {project.category}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">
                      {project.title}
                    </h3>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// ABOUT SECTION
// ============================================

const AboutSection = () => {
  return (
    <section id="about" className="py-32 bg-white">
      <div className="max-w-[1920px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-1 w-20 bg-black" />
              <span className="font-mono text-sm">// ABOUT</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">
              WE ARE<br />
              SIBE<span className="font-light">GO</span>
            </h2>

            <p className="text-xl text-black/70 mb-6 leading-relaxed">
              A digital agency pushing boundaries and creating experiences that matter.
              We believe in bold design, clean code, and relentless innovation.
            </p>

            <p className="text-xl text-black/70 mb-10 leading-relaxed">
              Since 2009, we've partnered with visionary brands to transform their
              digital presence into something truly extraordinary.
            </p>

            {/* Values */}
            <div className="grid grid-cols-2 gap-8 mb-10">
              {[
                { label: 'PASSION', value: '100%' },
                { label: 'EXPERIENCE', value: '15+' },
                { label: 'TEAM SIZE', value: '50+' },
                { label: 'SATISFACTION', value: '99%' },
              ].map((item) => (
                <div key={item.label} className="border-2 border-black p-6">
                  <div className="text-4xl font-black mb-1">{item.value}</div>
                  <div className="text-sm font-bold uppercase tracking-wider text-black/60">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-4 px-8 py-4 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black hover:border-2 hover:border-black transition-all"
            >
              <span>Learn More</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>

          {/* Right - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Outer circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-4 border-black rounded-full"
              />

              {/* Middle circle */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 45, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-8 border-4 border-black rounded-full"
              />

              {/* Inner circle */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-16 border-4 border-black rounded-full"
              />

              {/* Center */}
              <div className="absolute inset-24 bg-black rounded-full flex items-center justify-center">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="w-16 h-16 border-4 border-white rounded-full"
                />
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-0 left-1/4 bg-white border-2 border-black p-4"
              >
                <Terminal className="w-6 h-6" />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-10 right-0 bg-white border-2 border-black p-4"
              >
                <Code className="w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// CONTACT SECTION
// ============================================

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 bg-black text-white">
      <div className="max-w-[1920px] mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center space-x-4 mb-6">
              <div className="h-1 w-20 bg-white" />
              <span className="font-mono text-sm text-white/70">// CONTACT</span>
            </div>

            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8">
              LET'S BUILD<br />
              SOMETHING<br />
              <span className="text-black bg-white px-4">EPIC</span>
            </h2>

            <p className="text-xl text-white/70 mb-12 leading-relaxed">
              Ready to start your next project? We're here to help.
              Drop us a message and let's create something amazing together.
            </p>

            {/* Contact Info */}
            <div className="space-y-8">
              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 border-2 border-white flex items-center justify-center">
                  <Mail className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider text-white/50 mb-1">
                    Email Us
                  </div>
                  <div className="text-2xl font-bold">hello@sibego.com</div>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 border-2 border-white flex items-center justify-center">
                  <Phone className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider text-white/50 mb-1">
                    Call Us
                  </div>
                  <div className="text-2xl font-bold">+1 (555) 123-4567</div>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="w-16 h-16 border-2 border-white flex items-center justify-center">
                  <MapPin className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-sm font-bold uppercase tracking-wider text-white/50 mb-1">
                    Visit Us
                  </div>
                  <div className="text-2xl font-bold">San Francisco, CA</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white p-12">
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 bg-black text-white placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-6 py-4 bg-black text-white placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-black"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full px-6 py-4 bg-black text-white placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-black"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider mb-2">
                  Message
                </label>
                <textarea
                  rows={4}
                  className="w-full px-6 py-4 bg-black text-white placeholder-black/50 focus:outline-none focus:ring-2 focus:ring-black resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-6 bg-black text-white font-bold uppercase tracking-wider hover:bg-white hover:text-black hover:border-2 hover:border-black transition-all flex items-center justify-center space-x-4"
              >
                <span>Send Message</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// FOOTER
// ============================================

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t-2 border-black pt-20 pb-12">
      <div className="max-w-[1920px] mx-auto px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-black flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-white rounded-full" />
              </div>
              <span className="text-2xl font-black tracking-tighter">
                SIBE<span className="font-light">GO</span>
              </span>
            </div>
            <p className="text-black/70 mb-6 max-w-sm">
              A digital agency crafting bold experiences for brands that dare to be different.
            </p>
            <div className="flex space-x-4">
              {['Tw', 'In', 'Fb', 'Ig'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-all font-bold text-sm"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-black uppercase tracking-wider mb-6">Sitemap</h4>
            <ul className="space-y-3">
              {['Home', 'Work', 'Services', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-black/70 hover:text-black hover:underline transition-all"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-black uppercase tracking-wider mb-6">Services</h4>
            <ul className="space-y-3">
              {['Web Development', 'Mobile Apps', 'UI/UX Design', 'Branding'].map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-black/70 hover:text-black hover:underline transition-all"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t-2 border-black flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-black/60 text-sm">
            © {currentYear} Sibego. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-black/60 hover:text-black transition-all text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-black/60 hover:text-black transition-all text-sm">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================

export function Design7() {
  return (
    <div className="min-h-screen bg-white">
      <DesignExitBar />
      <BrutalistBackground />
      <Navigation />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <WorkSection />
      <AboutSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
