import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Menu,
  X,
  Sparkles,
  ArrowUpRight,
  Palette,
  Zap,
  Heart,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Share2,
  AtSign,
  Link2,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

// Flowing gradient background that animates continuously
const FlowingBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* Animated base gradient */}
      <motion.div
        animate={{
          background: [
            'linear-gradient(135deg, #1a0a2e 0%, #16213e 50%, #0f3460 100%)',
            'linear-gradient(135deg, #0f3460 0%, #1a0a2e 50%, #16213e 100%)',
            'linear-gradient(135deg, #16213e 0%, #0f3460 50%, #1a0a2e 100%)',
          ],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0"
      />

      {/* Large flowing orbs */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 100, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-gradient-to-r from-purple-600/40 via-pink-600/40 to-orange-600/40 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, -100, 50, 0],
          y: [0, 100, -50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-[-20%] right-[-10%] w-[700px] h-[700px] bg-gradient-to-r from-cyan-600/40 via-blue-600/40 to-purple-600/40 rounded-full blur-3xl"
      />

      <motion.div
        animate={{
          x: [0, 50, -100, 0],
          y: [0, -100, 50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-[40%] left-[30%] w-[600px] h-[600px] bg-gradient-to-r from-rose-600/30 via-orange-600/30 to-yellow-600/30 rounded-full blur-3xl"
      />

      {/* Subtle noise texture for depth */}
      <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIiIGJhc2VGcmVxdWVuY3k9IjAuNSIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IndoaXRlIi8+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iYmxhY2siIG9wYWNpdHk9IjAuMDUiLz48L3N2Zz4=')]"
      />
    </div>
  );
};

// Floating decorative particles
const FloatingParticles = () => {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 6 + 2,
    duration: Math.random() * 15 + 10,
    delay: Math.random() * 5,
    colors: [
      'from-pink-500 to-rose-500',
      'from-purple-500 to-violet-500',
      'from-orange-500 to-amber-500',
      'from-cyan-500 to-blue-500',
      'from-emerald-500 to-teal-500',
    ][Math.floor(Math.random() * 5)],
  }));

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={`absolute rounded-full bg-gradient-to-br ${particle.colors} opacity-60`}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, Math.random() * 60 - 30, 0],
            opacity: [0.4, 1, 0.4],
            scale: [1, 1.5, 1],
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

// Navigation component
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
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-10 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/10 backdrop-blur-xl border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <motion.div
              whileHover={{ rotate: 180, scale: 1.1 }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-purple-500/30">
                <motion.span
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-white font-black text-xl"
                >
                  S
                </motion.span>
              </div>
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 blur-lg"
              />
            </motion.div>
            <span className="text-2xl font-black tracking-tight text-white">
              SIBE<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400">GO</span>
            </span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="px-5 py-2 rounded-full font-medium text-sm text-white/80 hover:text-white transition-all relative overflow-hidden group"
              >
                <span className="relative z-10">{link.name}</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-orange-500/20 scale-x-0 origin-left"
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -15px rgba(236, 72, 153, 0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-3 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 text-white rounded-full font-semibold text-sm overflow-hidden"
            >
              <motion.div
                animate={{ x: [-100, 100] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
              <span className="relative z-10 flex items-center space-x-2">
                <span>Let's Talk</span>
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </span>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm"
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
            className="lg:hidden bg-gradient-to-b from-purple-900/95 to-pink-900/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-4 py-8 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-4 text-white hover:bg-white/10 rounded-xl font-medium transition-all"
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

// Hero section
const Hero = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[7.5rem]">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-3 rounded-full mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500 shadow-lg shadow-pink-500/50"
            />
            <span className="text-sm text-white/80 font-medium">Where Creativity Meets Technology</span>
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </motion.div>

          {/* Main Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[1.1] mb-8">
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Design That
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-orange-400"
            >
              Flows Naturally
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-white/60"
            >
              Into Your World
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-xl text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            We create digital experiences that breathe, flow, and captivate.
            Where bold color meets elegant design.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(236,72,153,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="relative group px-10 py-4 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 text-white rounded-full font-bold text-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center space-x-3">
                <span>Explore Our Work</span>
                <motion.span
                  animate={{ x: [0, 8, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.span>
              </span>
              <div className="absolute inset-0 bg-white/20 scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group px-10 py-4 bg-white/5 backdrop-blur-sm border border-white/20 text-white rounded-full font-bold text-lg"
            >
              <span className="flex items-center space-x-3">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500"
                />
                <span>View Portfolio</span>
              </span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div style={{ opacity }} className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="relative"
        >
          <div className="w-0.5 h-16 bg-gradient-to-b from-pink-500 via-purple-500 to-transparent rounded-full" />
          <motion.div
            animate={{ y: [-16, 16, -16] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-orange-500"
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Services section
const Services = () => {
  const services = [
    {
      icon: Palette,
      title: 'Creative Design',
      description: 'Visual experiences that tell your unique story',
      gradient: 'from-pink-500 to-rose-500',
      glow: 'shadow-pink-500/30',
    },
    {
      icon: Zap,
      title: 'Digital Energy',
      description: 'Powering your online presence with innovation',
      gradient: 'from-purple-500 to-violet-500',
      glow: 'shadow-purple-500/30',
    },
    {
      icon: Heart,
      title: 'User Love',
      description: 'Experiences crafted with empathy and care',
      gradient: 'from-orange-500 to-amber-500',
      glow: 'shadow-orange-500/30',
    },
    {
      icon: Sparkles,
      title: 'Brand Magic',
      description: 'Transforming identities into experiences',
      gradient: 'from-cyan-500 to-blue-500',
      glow: 'shadow-cyan-500/30',
    },
  ];

  return (
    <section id="services" className="py-32 relative overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-pink-400 font-bold tracking-widest uppercase text-sm">
            Our Craft
          </span>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mt-4 mb-6">
            Services That
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-orange-400"> Inspire</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Each service is a brushstroke in the masterpiece we create together
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 overflow-hidden cursor-pointer"
            >
              {/* Hover gradient */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

              {/* Animated glow orb */}
              <motion.div
                className={`absolute -right-10 -bottom-10 w-40 h-40 bg-gradient-to-br ${service.gradient} rounded-full blur-2xl opacity-0 group-hover:opacity-30 transition-opacity duration-500`}
              />

              {/* Content */}
              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-lg ${service.glow}`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {service.description}
                </p>

                <motion.div
                  className="mt-6 flex items-center text-pink-400 text-sm font-semibold"
                  whileHover={{ x: 5 }}
                >
                  <span>Discover</span>
                  <ArrowUpRight className="w-4 h-4 ml-2" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Portfolio section with flowing cards
const Portfolio = () => {
  const projects = [
    { title: 'Neon Dreams', category: 'Brand Identity', image: 'from-pink-600 to-purple-600' },
    { title: 'Ocean Flow', category: 'Web Design', image: 'from-cyan-600 to-blue-600' },
    { title: 'Sunset Boulevard', category: 'Art Direction', image: 'from-orange-600 to-rose-600' },
    { title: 'Electric Soul', category: 'Digital Experience', image: 'from-violet-600 to-fuchsia-600' },
    { title: 'Crystal Clear', category: 'UI/UX Design', image: 'from-teal-600 to-emerald-600' },
    { title: 'Midnight Jazz', category: 'Brand Strategy', image: 'from-indigo-600 to-purple-600' },
  ];

  return (
    <section id="portfolio" className="py-32 relative overflow-hidden">
      {/* Decorative flowing elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1200px] h-[1200px] border border-white/5 rounded-full pointer-events-none"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] border border-white/5 rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-orange-400 font-bold tracking-widest uppercase text-sm">
            Our Work
          </span>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mt-4 mb-6">
            Projects That
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400"> Shine</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Every project is a journey. Every design, a destination.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="group cursor-pointer"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-square">
                {/* Gradient background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.image}`} />

                {/* Hover overlay */}
                <motion.div
                  className="absolute inset-0 bg-black/40"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <motion.span
                    className="text-white/80 text-sm font-medium mb-2"
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                  >
                    {project.category}
                  </motion.span>
                  <h3 className="text-3xl font-black text-white">
                    {project.title}
                  </h3>
                  <motion.div
                    className="mt-4 flex items-center text-white/80 text-sm"
                    initial={{ opacity: 0, x: -10 }}
                    whileHover={{ opacity: 1, x: 0 }}
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="w-4 h-4 ml-2" />
                  </motion.div>
                </div>

                {/* Decorative circle */}
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// About section
const About = () => {
  const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '50+', label: 'Happy Clients' },
    { value: '12', label: 'Awards Won' },
    { value: '5', label: 'Years Together' },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Background orbs */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 right-0 w-[500px] h-[500px] bg-gradient-to-br from-pink-600/30 to-purple-600/30 rounded-full blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.4, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-gradient-to-br from-cyan-600/30 to-blue-600/30 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-cyan-400 font-bold tracking-widest uppercase text-sm">
              Our Story
            </span>
            <h2 className="text-5xl sm:text-6xl font-black text-white mt-4 mb-6">
              We Are The
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400"> Creators</span>
            </h2>
            <p className="text-lg text-white/60 mb-6 leading-relaxed">
              Born from a passion for color and movement, we're a collective of designers,
              developers, and dreamers who believe that digital experiences should feel alive.
            </p>
            <p className="text-lg text-white/60 mb-8 leading-relaxed">
              We don't just create websites — we craft emotional journeys that connect
              brands with their audiences on a deeper level.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center"
                >
                  <p className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400">
                    {stat.value}
                  </p>
                  <p className="text-white/60 text-sm mt-1">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right side - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Main decorative element */}
            <div className="relative aspect-square rounded-3xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-xl border border-white/10" />

              {/* Floating colored squares */}
              <div className="absolute inset-0 p-8">
                <div className="grid grid-cols-2 gap-4 h-full">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-full aspect-square bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl"
                  />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-full aspect-square bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl mt-8"
                  />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-full aspect-square bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl mt-4"
                  />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="w-full aspect-square bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl"
                  />
                </div>
              </div>

              {/* Rotating border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border-2 border-dashed border-white/20 rounded-3xl"
              />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-xl"
            >
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-orange-500 border-2 border-purple-900 flex items-center justify-center text-white text-sm font-bold"
                    >
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-white font-semibold">Creative Team</p>
                  <p className="text-white/60 text-sm">Dreamers & Doers</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Contact section
const Contact = () => {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 via-transparent to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-pink-400 font-bold tracking-widest uppercase text-sm">
            Get In Touch
          </span>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mt-4 mb-6">
            Let's Create
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400"> Magic</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Ready to bring your vision to life? Let's start a conversation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Mail, label: 'Email', value: 'hello@sibego.com' },
              { icon: Phone, label: 'Phone', value: '+1 (555) 987-6543' },
              { icon: MapPin, label: 'Location', value: 'Los Angeles, CA' },
            ].map((item, index) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, x: 5 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 cursor-pointer hover:bg-white/10 transition-all"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm mb-1">{item.label}</p>
                    <p className="text-white text-lg font-semibold">{item.value}</p>
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
            >
              <p className="text-white/60 text-sm mb-4">Follow Our Journey</p>
              <div className="flex space-x-3">
                {[
                  { icon: Share2, label: 'Social', href: '#' },
                  { icon: AtSign, label: 'Updates', href: '#' },
                  { icon: Link2, label: 'Connect', href: '#' },
                ].map((social) => (
                  <motion.a
                    key={social.label}
                    whileHover={{ scale: 1.1, y: -2 }}
                    href={social.href}
                    aria-label={social.label}
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-gradient-to-br hover:from-pink-500 hover:to-orange-500 hover:border-transparent transition-all"
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 lg:p-10"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Send us a message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white/80 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all placeholder-white/40 text-white"
                    placeholder="Jane"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white/80 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all placeholder-white/40 text-white"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-white/80 mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all placeholder-white/40 text-white"
                    placeholder="jane@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-white/80 mb-2">Subject</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all placeholder-white/40 text-white"
                    placeholder="Project inquiry"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-white/80 mb-2">Your Message</label>
                <textarea
                  rows={4}
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-xl focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 outline-none transition-all resize-none placeholder-white/40 text-white"
                  placeholder="Tell us about your project..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -15px rgba(236, 72, 153, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-gradient-to-r from-pink-500 via-purple-500 to-orange-500 text-white rounded-xl font-bold text-lg shadow-lg shadow-pink-500/20 hover:shadow-xl hover:shadow-pink-500/30 transition-all"
              >
                Send Message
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
  return (
    <footer className="bg-black/50 text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0 mb-12">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-pink-500 via-purple-500 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-white font-black text-xl">S</span>
            </div>
            <span className="text-2xl font-black">
              SIBE<span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-orange-400">GO</span>
            </span>
          </div>

          {/* Tagline */}
          <p className="text-white/60">
            Design that flows. Color that speaks.
          </p>

          {/* Copyright */}
          <p className="text-white/60 text-sm">
            © 2024 Sibego. All rights reserved.
          </p>
        </div>

        {/* Bottom links */}
        <div className="flex flex-wrap justify-center gap-6 pt-8 border-t border-white/10">
          <a href="#" className="text-white/60 hover:text-white transition-colors text-sm">Privacy Policy</a>
          <a href="#" className="text-white/60 hover:text-white transition-colors text-sm">Terms of Service</a>
          <a href="#" className="text-white/60 hover:text-white transition-colors text-sm">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
};

// Main component
export function Design5() {
  return (
    <div className="min-h-screen relative">
      <DesignExitBar />
      <FlowingBackground />
      <FloatingParticles />
      <Navigation />
      <Hero />
      <Services />
      <Portfolio />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
