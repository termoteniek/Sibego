import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Menu,
  X,
  ArrowRight,
  Star,
  Award,
  Users,
  Globe,
  Sparkles,
  Crown,
  Diamond,
  Mail,
  Phone,
  MapPin,
  Quote,
  ArrowUpRight,
  Code,
  Cloud,
  Database,
  Smartphone,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

// Elegant gradient background
const LuxuryBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    {/* Deep gradient base */}
    <motion.div
      animate={{
        background: [
          'linear-gradient(135deg, #0c0c0c 0%, #1a1a2e 50%, #0a0a0a 100%)',
          'linear-gradient(135deg, #0a0a0a 0%, #0c0c0c 50%, #1a1a2e 100%)',
        ],
      }}
      transition={{ duration: 30, repeat: Infinity, repeatType: "reverse" }}
      className="absolute inset-0"
    />

    {/* Golden decorative orb */}
    <motion.div
      animate={{
        scale: [1, 1.3, 1],
        opacity: [0.15, 0.25, 0.15],
      }}
      transition={{ duration: 15, repeat: Infinity }}
      className="absolute top-[-200px] right-[-200px] w-[800px] h-[800px] bg-gradient-to-br from-amber-500/10 via-yellow-500/5 to-transparent rounded-full blur-3xl"
    />

    {/* Purple decorative orb */}
    <motion.div
      animate={{
        scale: [1.3, 1, 1.3],
        opacity: [0.1, 0.2, 0.1],
      }}
      transition={{ duration: 18, repeat: Infinity }}
      className="absolute bottom-[-150px] left-[-150px] w-[600px] h-[600px] bg-gradient-to-tr from-purple-600/10 via-purple-500/5 to-transparent rounded-full blur-3xl"
    />

    {/* Subtle grain texture */}
    <div className="absolute inset-0 opacity-[0.03] bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNmZmYiLz48L3N2Zz4=')]" />
  </div>
);

// Animated gold particles
const GoldParticles = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 10,
    duration: Math.random() * 10 + 10,
    size: Math.random() * 3 + 1,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-amber-300 to-yellow-500"
          style={{
            left: `${particle.x}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -150],
            opacity: [0, 0.8, 0],
            x: [0, Math.random() * 50 - 25, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Luxurious Navigation
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'About', href: '#about' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-10 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-black/80 backdrop-blur-xl border-b border-amber-500/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center space-x-3"
          >
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              className="relative"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
                <Crown className="w-6 h-6 text-black" />
              </div>
            </motion.div>
            <div>
              <span className="text-2xl font-light tracking-[0.3em] text-white">
                SIBE<span className="text-amber-400">GO</span>
              </span>
              <span className="block text-[10px] tracking-[0.5em] text-amber-400/80 uppercase">
                Premium Solutions
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="px-5 py-2 text-xs tracking-[0.2em] text-white/70 hover:text-amber-400 transition-all duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-400 to-yellow-500 group-hover:w-full transition-all duration-500" />
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative px-8 py-3 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
              <span className="relative text-xs font-bold tracking-[0.2em] text-black group-hover:text-white transition-colors">
                EXPLORE
              </span>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-white" />
            ) : (
              <Menu className="w-6 h-6 text-white" />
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
            className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-amber-500/10"
          >
            <div className="px-6 py-8 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 text-sm tracking-[0.2em] text-white/70 hover:text-amber-400 hover:bg-amber-500/5 rounded-lg transition-all"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

// Hero Section
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-[7.5rem] lg:px-8">
      <GoldParticles />

      {/* Animated decorative elements */}
      <motion.div style={{ y: y1 }} className="absolute top-1/4 left-10 hidden lg:block">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="w-32 h-32 border border-amber-500/10 rounded-full flex items-center justify-center"
        >
          <div className="w-20 h-20 border border-amber-500/20 rounded-full" />
        </motion.div>
      </motion.div>

      <motion.div style={{ y: y2 }} className="absolute bottom-1/4 right-10 hidden lg:block">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: 180 }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="w-40 h-40"
        >
          <Diamond className="w-full h-full text-amber-500/10" />
        </motion.div>
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-amber-500/10 border border-amber-500/20 mb-8"
        >
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs tracking-[0.3em] text-amber-400">PREMIUM DIGITAL EXPERIENCE</span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-white mb-6"
        >
          <span className="block">Crafting</span>
          <span className="bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 bg-clip-text text-transparent font-normal">
            Digital Luxury
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
        >
          We transform visions into extraordinary digital masterpieces. Experience the art of premium web development where elegance meets innovation.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all" />
            <div className="relative flex items-center space-x-2">
              <span className="text-sm font-bold tracking-[0.2em] text-black group-hover:text-white transition-colors">
                DISCOVER MORE
              </span>
              <ArrowRight className="w-4 h-4 text-black group-hover:text-white transition-colors" />
            </div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 text-sm font-bold tracking-[0.2em] text-white border border-white/20 hover:border-amber-400/50 hover:text-amber-400 transition-all"
          >
            WATCH SHOWREEL
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-amber-400 rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { value: '250+', label: 'Premium Projects', icon: Award },
    { value: '50+', label: 'Team Experts', icon: Users },
    { value: '15+', label: 'Years Excellence', icon: Crown },
    { value: '98%', label: 'Client Satisfaction', icon: Star },
  ];

  return (
    <section className="py-20 relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <stat.icon className="w-8 h-8 text-amber-400/50 mx-auto mb-4 group-hover:text-amber-400 transition-colors" />
              <div className="text-4xl md:text-5xl font-light text-white mb-2">{stat.value}</div>
              <div className="text-xs tracking-[0.2em] text-white/50">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: Code,
      title: 'Web Development',
      description: 'Crafting bespoke digital experiences with cutting-edge technologies and elegant design principles.',
      features: ['React & Next.js', 'Node.js Backend', 'Real-time Solutions'],
    },
    {
      icon: Smartphone,
      title: 'Mobile Apps',
      description: 'Building native and cross-platform mobile applications that deliver premium user experiences.',
      features: ['iOS & Android', 'React Native', 'Native Modules'],
    },
    {
      icon: Cloud,
      title: 'Cloud Solutions',
      description: 'Architecting scalable cloud infrastructure for modern enterprises and startups alike.',
      features: ['AWS & Azure', 'Serverless', 'DevOps Pipeline'],
    },
    {
      icon: Database,
      title: 'Data Engineering',
      description: 'Transforming raw data into actionable insights with sophisticated analytics solutions.',
      features: ['Big Data', 'Machine Learning', 'Real-time Analytics'],
    },
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-xs tracking-[0.3em] text-amber-400">OUR EXPERTISE</span>
          <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6">Premium Services</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Delivering exceptional digital solutions tailored to elevate your brand to new heights of sophistication.
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-amber-500/30 transition-all duration-500"
            >
              {/* Hover gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-400/20 to-yellow-500/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-amber-400" />
                </div>

                <h3 className="text-xl text-white mb-3 font-light">{service.title}</h3>
                <p className="text-white/50 text-sm mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-xs text-white/40">
                      <div className="w-1.5 h-1.5 bg-amber-400 rounded-full mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// About Section
const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-amber-500/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs tracking-[0.3em] text-amber-400">ABOUT US</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6">
              Redefining Digital
              <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent"> Excellence</span>
            </h2>
            <p className="text-white/60 mb-6 leading-relaxed">
              At Sibego, we believe that digital experiences should be as refined as they are functional. Our passion lies in creating solutions that captivate, engage, and inspire.
            </p>
            <p className="text-white/60 mb-8 leading-relaxed">
              With over 15 years of experience, we've partnered with visionary companies to transform their digital presence into something truly extraordinary.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div>
                <div className="text-3xl font-light text-amber-400">15+</div>
                <div className="text-xs text-white/40 tracking-[0.1em]">YEARS OF<br/>EXCELLENCE</div>
              </div>
              <div>
                <div className="text-3xl font-light text-amber-400">250+</div>
                <div className="text-xs text-white/40 tracking-[0.1em]">SUCCESSFUL<br/>PROJECTS</div>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center space-x-2 px-6 py-3 text-xs tracking-[0.2em] text-white border border-white/20 hover:border-amber-400 transition-all"
            >
              <span>LEARN MORE</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Decorative circles */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border border-amber-500/10 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 border border-amber-500/15 rounded-full"
              />

              {/* Central content */}
              <div className="absolute inset-16 bg-gradient-to-br from-amber-500/10 to-purple-500/10 rounded-full backdrop-blur-sm flex items-center justify-center">
                <Crown className="w-24 h-24 text-amber-400" />
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute top-0 left-1/4 px-4 py-2 bg-black/80 backdrop-blur rounded-lg border border-amber-500/20"
              >
                <Award className="w-5 h-5 text-amber-400" />
              </motion.div>

              <motion.div
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute bottom-10 right-0 px-4 py-2 bg-black/80 backdrop-blur rounded-lg border border-amber-500/20"
              >
                <Star className="w-5 h-5 text-amber-400" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Portfolio Section
const PortfolioSection = () => {
  const projects = [
    { title: 'Luxury E-commerce', category: 'Web Development', image: 'gradient-to-br from-purple-500/20 to-pink-500/20' },
    { title: 'Finance Dashboard', category: 'UI/UX Design', image: 'gradient-to-br from-blue-500/20 to-cyan-500/20' },
    { title: 'Hotel Booking App', category: 'Mobile Development', image: 'gradient-to-br from-amber-500/20 to-orange-500/20' },
    { title: 'Crypto Platform', category: 'Web Development', image: 'gradient-to-br from-green-500/20 to-emerald-500/20' },
    { title: 'Real Estate Portal', category: 'Full Stack', image: 'gradient-to-br from-red-500/20 to-rose-500/20' },
    { title: 'Healthcare System', category: 'Enterprise', image: 'gradient-to-br from-indigo-500/20 to-violet-500/20' },
  ];

  return (
    <section id="portfolio" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] text-amber-400">OUR WORK</span>
          <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6">Featured Projects</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            A showcase of our finest digital creations, each crafted with precision and passion.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="group cursor-pointer"
            >
              <div className={`relative aspect-video rounded-2xl bg-gradient-to-br ${project.image} overflow-hidden mb-4`}>
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                  <div className="w-16 h-16 rounded-full bg-amber-400/90 flex items-center justify-center">
                    <ArrowUpRight className="w-8 h-8 text-black" />
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-white text-lg mb-1">{project.title}</h3>
                  <p className="text-white/40 text-sm">{project.category}</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* View all button */}
        <div className="text-center mt-12">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center space-x-2 px-8 py-4 text-xs tracking-[0.2em] text-white border border-white/20 hover:border-amber-400 hover:text-amber-400 transition-all"
          >
            <span>VIEW ALL PROJECTS</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Sibego transformed our digital presence completely. Their attention to detail and commitment to excellence is unmatched in the industry.",
      author: "Michael Chen",
      role: "CEO, TechVision Inc.",
      avatar: "TC",
    },
    {
      quote: "The team delivered beyond our expectations. A true partner in innovation who understands the nuances of luxury branding.",
      author: "Sarah Williams",
      role: "Founder, Elegant Brands",
      avatar: "SW",
    },
    {
      quote: "Working with Sibego was an absolute pleasure. They brought our vision to life with incredible precision and creativity.",
      author: "David Martinez",
      role: "Director, Luxury Hotels Group",
      avatar: "DM",
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-amber-500/5 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Quote className="w-12 h-12 text-amber-400/30 mx-auto mb-6" />
          <span className="text-xs tracking-[0.3em] text-amber-400">TESTIMONIALS</span>
          <h2 className="text-4xl md:text-5xl font-light text-white mt-4">What They Say</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-2xl bg-white/5 border border-white/10"
            >
              <Quote className="w-6 h-6 text-amber-400/30 mb-4" />
              <p className="text-white/80 mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-yellow-500 flex items-center justify-center">
                  <span className="text-black font-bold text-sm">{testimonial.avatar}</span>
                </div>
                <div>
                  <div className="text-white text-sm font-medium">{testimonial.author}</div>
                  <div className="text-white/40 text-xs">{testimonial.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs tracking-[0.3em] text-amber-400">GET IN TOUCH</span>
            <h2 className="text-4xl md:text-5xl font-light text-white mt-4 mb-6">Let's Create Something Extraordinary</h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              Ready to elevate your digital presence? We'd love to hear about your project and explore how we can help bring your vision to life.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-white/40 text-xs tracking-[0.1em]">EMAIL US</div>
                  <div className="text-white">hello@sibego.com</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-white/40 text-xs tracking-[0.1em]">CALL US</div>
                  <div className="text-white">+1 (555) 123-4567</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <div className="text-white/40 text-xs tracking-[0.1em]">VISIT US</div>
                  <div className="text-white">San Francisco, CA</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-2xl bg-white/5 border border-white/10"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs tracking-[0.1em] text-white/40 mb-2">FIRST NAME</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-amber-400/50 focus:outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-xs tracking-[0.1em] text-white/40 mb-2">LAST NAME</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-amber-400/50 focus:outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs tracking-[0.1em] text-white/40 mb-2">EMAIL ADDRESS</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-amber-400/50 focus:outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.1em] text-white/40 mb-2">MESSAGE</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-black/50 border border-white/10 rounded-lg text-white focus:border-amber-400/50 focus:outline-none transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-black font-bold text-sm tracking-[0.2em] rounded-lg hover:shadow-lg hover:shadow-amber-500/20 transition-all"
              >
                SEND MESSAGE
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-lg flex items-center justify-center">
                <Crown className="w-5 h-5 text-black" />
              </div>
              <span className="text-xl font-light tracking-[0.2em] text-white">
                SIBE<span className="text-amber-400">GO</span>
              </span>
            </div>
            <p className="text-white/50 text-sm max-w-md">
              Crafting digital masterpieces that captivate and inspire. Your partner in premium web development and digital innovation.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-medium mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Portfolio', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/40 text-sm hover:text-amber-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white text-sm font-medium mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-amber-500/20 transition-all"
                >
                  <Globe className="w-4 h-4 text-white/60 hover:text-amber-400" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between">
          <p className="text-white/30 text-sm">
            © {currentYear} Sibego. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-white/30 text-sm hover:text-amber-400 transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/30 text-sm hover:text-amber-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App Component
export function Design3() {
  return (
    <div className="min-h-screen bg-black text-white">
      <DesignExitBar />
      <LuxuryBackground />
      <Navigation />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <AboutSection />
      <PortfolioSection />
      <TestimonialsSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
