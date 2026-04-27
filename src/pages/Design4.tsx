import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useMotionTemplate } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Cpu,
  Globe,
  Layers,
  Box,
  Sparkles,
  Rocket,
  Target,
  Mail,
  Send,
  Menu,
  X,
  Play,
  Eye,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

// ============================================
// MODERN ABSTRACT BACKGROUND
// ============================================

const AbstractBackground = () => {
  const shapes = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    type: ['circle', 'square', 'triangle', 'line'][i % 4],
    size: Math.random() * 200 + 50,
    x: Math.random() * 100,
    y: Math.random() * 100,
    color: ['#FF0080', '#7B68EE', '#00D4FF', '#FFD23F', '#00FF88'][i % 5],
    rotation: Math.random() * 360,
  }));

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-zinc-950">
      {/* Gradient mesh animation */}
      <motion.div
        animate={{
          background: [
            'radial-gradient(circle at 20% 80%, #1a1a2e 0%, #0a0a0a 50%)',
            'radial-gradient(circle at 80% 20%, #1a1a2e 0%, #0a0a0a 50%)',
            'radial-gradient(circle at 50% 50%, #0f0f23 0%, #0a0a0a 50%)',
          ],
        }}
        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0"
      />

      {/* Floating abstract shapes */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className="absolute"
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: shape.size,
            height: shape.size,
          }}
          animate={{
            x: [0, Math.random() * 200 - 100, 0],
            y: [0, Math.random() * 200 - 100, 0],
            rotate: [shape.rotation, shape.rotation + 180, shape.rotation],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: Math.random() * 20 + 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {shape.type === 'circle' && (
            <div
              className="w-full h-full rounded-full blur-3xl"
              style={{ background: shape.color }}
            />
          )}
          {shape.type === 'square' && (
            <div
              className="w-full h-full blur-2xl"
              style={{ background: shape.color }}
            />
          )}
          {shape.type === 'triangle' && (
            <div
              className="w-full h-full blur-xl"
              style={{
                clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)',
                background: shape.color,
              }}
            />
          )}
          {shape.type === 'line' && (
            <div
              className="absolute top-1/2 left-0 right-0 h-1 blur-sm"
              style={{ background: shape.color }}
            />
          )}
        </motion.div>
      ))}

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:100px_100px]" />
    </div>
  );
};

// ============================================
// CURSOR FOLLOWER
// ============================================

const CursorFollower = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <motion.div
      className="fixed z-50 w-8 h-8 pointer-events-none hidden md:block"
      style={{
        x: useMotionTemplate`${mouseX} - 16px`,
        y: useMotionTemplate`${mouseY} - 16px`,
      }}
    >
      <div className="absolute inset-0 border-2 border-white/50 rounded-full" />
      <div className="absolute inset-2 bg-white/20 rounded-full" />
    </motion.div>
  );
};

// ============================================
// NAVIGATION
// ============================================

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = ['Work', 'Services', 'About', 'Agency', 'Contact'];

  return (
    <nav
      className={`fixed top-10 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled ? 'py-4' : 'py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="relative"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-6 h-6 bg-zinc-950 rounded-full"
                />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">
                SIBE<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">GO</span>
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link}
                href={`#${link.toLowerCase()}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className="px-4 py-2 text-sm font-medium text-white/70 hover:text-white transition-all relative group"
              >
                {link}
                <span className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1" />
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden md:block">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-white text-zinc-950 font-semibold text-sm rounded-full hover:bg-purple-400 transition-colors"
            >
              Start Project
            </motion.button>
          </div>

          {/* Mobile Menu */}
          <button
            className="md:hidden p-2"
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
            className="md:hidden bg-zinc-950/95 backdrop-blur-xl border-t border-white/10"
          >
            <div className="px-6 py-8 space-y-4">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block px-4 py-3 text-lg font-medium text-white hover:bg-white/5 rounded-lg transition-all"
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

  const floatingElements = [
    { icon: Zap, delay: 0, x: 'left-20', y: 'top-1/4', color: 'text-yellow-400' },
    { icon: Cpu, delay: 0.5, x: 'right-20', y: 'top-1/3', color: 'text-purple-400' },
    { icon: Layers, delay: 1, x: 'left-10', y: 'bottom-1/3', color: 'text-cyan-400' },
    { icon: Sparkles, delay: 1.5, x: 'right-10', y: 'bottom-1/4', color: 'text-pink-400' },
  ];

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-[7.5rem] lg:px-8">
      {/* Floating icons */}
      {floatingElements.map((el, i) => (
        <motion.div
          key={i}
          className={`absolute ${el.x} ${el.y} hidden lg:block`}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.15, scale: 1 }}
          transition={{ delay: el.delay, duration: 0.5 }}
        >
          <el.icon className={`w-32 h-32 ${el.color}`} />
        </motion.div>
      ))}

      <motion.div style={{ y, opacity }} className="relative z-10 text-center max-w-5xl mx-auto">
        {/* Animated badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-2 h-2 bg-green-400 rounded-full"
          />
          <span className="text-xs font-medium text-white/80 tracking-wide">
            AVAILABLE FOR NEW PROJECTS
          </span>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-5xl md:text-7xl lg:text-9xl font-bold text-white mb-6 tracking-tight"
        >
          <span className="block">We Build</span>
          <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
            Digital Future
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-12"
        >
          A digital agency crafting cutting-edge experiences for forward-thinking brands.
          We blend creativity with technology to create something extraordinary.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
            className="group flex items-center space-x-3 px-8 py-4 bg-white text-zinc-950 font-semibold rounded-full hover:bg-purple-400 transition-colors"
          >
            <span>View Our Work</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-3 px-8 py-4 bg-transparent border-2 border-white/20 text-white font-semibold rounded-full hover:border-white/40 hover:bg-white/5 transition-all"
          >
            <Play className="w-5 h-5" />
            <span>Watch Showreel</span>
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
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center"
        >
          <span className="text-xs text-white/40 mb-2">SCROLL</span>
          <div className="w-px h-12 bg-gradient-to-b from-purple-400 to-transparent" />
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
    { value: '200+', label: 'Projects Delivered', gradient: 'from-purple-400 to-pink-400' },
    { value: '50+', label: 'Happy Clients', gradient: 'from-pink-400 to-cyan-400' },
    { value: '10+', label: 'Years Experience', gradient: 'from-cyan-400 to-yellow-400' },
    { value: '25+', label: 'Awards Won', gradient: 'from-yellow-400 to-purple-400' },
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
              className="text-center group cursor-pointer"
            >
              <div className={`text-5xl md:text-6xl font-bold bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent mb-2`}>
                {stat.value}
              </div>
              <div className="text-white/50 text-sm font-medium tracking-wide uppercase">
                {stat.label}
              </div>
              <div className="h-px w-0 bg-gradient-to-r from-purple-400 to-pink-400 mx-auto group-hover:w-full transition-all duration-500" />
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
      description: 'Creating immersive web experiences using the latest technologies and frameworks.',
      color: 'from-purple-400 to-purple-600',
      hoverColor: 'bg-purple-400',
    },
    {
      icon: Zap,
      title: 'UI/UX Design',
      description: 'Designing intuitive and beautiful interfaces that users love to interact with.',
      color: 'from-pink-400 to-pink-600',
      hoverColor: 'bg-pink-400',
    },
    {
      icon: Cpu,
      title: 'AI Solutions',
      description: 'Integrating artificial intelligence to create smarter, more efficient solutions.',
      color: 'from-cyan-400 to-cyan-600',
      hoverColor: 'bg-cyan-400',
    },
    {
      icon: Layers,
      title: 'Brand Identity',
      description: 'Crafting unique brand identities that resonate with your target audience.',
      color: 'from-yellow-400 to-yellow-600',
      hoverColor: 'bg-yellow-400',
    },
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <span className="text-purple-400 font-mono text-sm">// WHAT WE DO</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 mb-6">
            Services We Offer
          </h2>
          <p className="text-white/60 text-lg max-w-2xl">
            We provide comprehensive digital solutions to help your business thrive in the modern world.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative p-8 bg-zinc-900/50 backdrop-blur-sm border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:border-white/20">
                {/* Gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                {/* Number */}
                <div className="absolute top-6 right-6 text-8xl font-bold text-white/5 group-hover:text-white/10 transition-colors">
                  0{index + 1}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-white mb-3 relative z-10">{service.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed relative z-10">
                  {service.description}
                </p>

                {/* Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight className="w-6 h-6 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// WORK/PORTFOLIO SECTION
// ============================================

const WorkSection = () => {
  const projects = [
    { title: 'Neon Finance', category: 'Fintech App', size: 'large', gradient: 'from-purple-500 to-pink-500' },
    { title: 'Cyber Security', category: 'Web Platform', size: 'small', gradient: 'from-cyan-500 to-blue-500' },
    { title: 'Meta Commerce', category: 'E-commerce', size: 'small', gradient: 'from-pink-500 to-orange-500' },
    { title: 'AI Assistant', category: 'Machine Learning', size: 'large', gradient: 'from-yellow-500 to-orange-500' },
  ];

  return (
    <section id="work" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="text-cyan-400 font-mono text-sm">// OUR WORK</span>
            <h2 className="text-4xl md:text-6xl font-bold text-white mt-4">
              Featured Projects
            </h2>
          </div>
          <motion.a
            href="#"
            whileHover={{ x: 5 }}
            className="flex items-center space-x-2 text-white/60 hover:text-white transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className={`group cursor-pointer ${project.size === 'large' ? 'md:col-span-2' : ''}`}
            >
              <div className="relative overflow-hidden rounded-3xl bg-zinc-900 aspect-video">
                {/* Gradient Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />

                {/* Animated Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full bg-[radial-gradient(circle,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" style={{ backgroundSize: '50px 50px' }} />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center">
                      <Box className="w-6 h-6 text-white" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ArrowUpRight className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-white/80">
                      {project.category}
                    </span>
                    <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                  </div>
                </div>

                {/* Hover Gradient Border */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-white/10 group-hover:ring-white/30 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// PROCESS SECTION
// ============================================

const ProcessSection = () => {
  const steps = [
    { title: 'Discovery', description: 'Understanding your vision and goals', icon: Target },
    { title: 'Strategy', description: 'Planning the perfect approach', icon: Layers },
    { title: 'Design', description: 'Creating stunning visuals', icon: Eye },
    { title: 'Development', description: 'Building with precision', icon: Cpu },
    { title: 'Launch', description: 'Deploying to the world', icon: Rocket },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-pink-400 font-mono text-sm">// OUR PROCESS</span>
          <h2 className="text-4xl md:text-6xl font-bold text-white mt-4">
            How We Work
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-4">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group text-center"
            >
              {/* Icon */}
              <div className="relative mx-auto mb-6">
                <div className="w-20 h-20 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center mx-auto group-hover:border-purple-400/50 transition-colors">
                  <step.icon className="w-8 h-8 text-white" />
                </div>
                {/* Connecting line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 w-6 h-px bg-white/10" />
                )}
              </div>

              {/* Content */}
              <h3 className="text-white font-semibold mb-2">{step.title}</h3>
              <p className="text-white/40 text-sm">{step.description}</p>

              {/* Hover effect */}
              <div className="h-px w-0 mx-auto bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-8 transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// TESTIMONIALS SECTION
// ============================================

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "The team transformed our vision into reality. Their attention to detail and creativity is unmatched.",
      author: "Alex Thompson",
      role: "CEO, TechStart",
      avatar: "AT",
    },
    {
      quote: "Working with Sibego was a game-changer for our business. Highly recommended!",
      author: "Sarah Chen",
      role: "Founder, DesignCo",
      avatar: "SC",
    },
  ];

  return (
    <section className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, x: index === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="relative p-8 rounded-3xl bg-zinc-900/50 backdrop-blur-sm border border-white/10 overflow-hidden"
            >
              {/* Gradient accent */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400" />

              <div className="flex items-start gap-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-white">{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="text-white/80 text-lg leading-relaxed mb-4">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <div className="text-white font-medium">{testimonial.author}</div>
                    <div className="text-white/40 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// CTA SECTION
// ============================================

const CTASection = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative p-12 md:p-20 rounded-[3rem] overflow-hidden text-center"
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 via-zinc-900 to-zinc-950" />

          {/* Animated gradient orbs */}
          <motion.div
            animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-0 left-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ scale: [1.5, 1, 1.5], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-400/20 rounded-full blur-3xl"
          />

          {/* Content */}
          <div className="relative z-10">
            <motion.h2
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
            >
              Ready to Start
              <span className="block bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Your Project?
              </span>
            </motion.h2>

            <p className="text-white/60 text-lg max-w-xl mx-auto mb-10">
              Let's collaborate and create something extraordinary together. Your vision, our expertise.
            </p>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-white text-zinc-950 font-bold text-lg rounded-full hover:bg-purple-400 transition-colors shadow-lg shadow-purple-400/20"
            >
              Get In Touch
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// CONTACT SECTION
// ============================================

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-cyan-400 font-mono text-sm">// CONTACT</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 mb-6">
              Let's Build Something
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                Amazing Together
              </span>
            </h2>
            <p className="text-white/60 text-lg mb-10">
              Have a project in mind? We'd love to hear about it. Drop us a message and we'll get back to you as soon as possible.
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-purple-400" />
                </div>
                <div>
                  <div className="text-white/40 text-sm">Email</div>
                  <div className="text-white">hello@sibego.com</div>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <Globe className="w-5 h-5 text-cyan-400" />
                </div>
                <div>
                  <div className="text-white/40 text-sm">Website</div>
                  <div className="text-white">www.sibego.com</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-8 rounded-3xl bg-zinc-900/50 backdrop-blur-sm border border-white/10"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-mono text-white/40 mb-2">{'<Name />'}</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-zinc-950/50 border border-white/10 rounded-xl text-white focus:border-purple-400 focus:outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-white/40 mb-2">{'<Email />'}</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-zinc-950/50 border border-white/10 rounded-xl text-white focus:border-purple-400 focus:outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono text-white/40 mb-2">{'<Subject />'}</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 bg-zinc-950/50 border border-white/10 rounded-xl text-white focus:border-purple-400 focus:outline-none transition-all"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-white/40 mb-2">{'<Message />'}</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-zinc-950/50 border border-white/10 rounded-xl text-white focus:border-purple-400 focus:outline-none transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-purple-400 to-cyan-400 text-zinc-950 font-bold text-sm rounded-xl hover:shadow-lg hover:shadow-purple-400/20 transition-all flex items-center justify-center space-x-2"
              >
                <span>SEND MESSAGE</span>
                <Send className="w-4 h-4" />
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
    <footer className="py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 bg-zinc-950 rounded-full" />
              </div>
              <span className="text-xl font-bold text-white">
                SIBE<span className="text-purple-400">GO</span>
              </span>
            </div>
            <p className="text-white/50 text-sm max-w-md">
              A digital agency pushing boundaries and creating experiences that matter. Let's build the future together.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Sitemap</h4>
            <ul className="space-y-2">
              {['Home', 'Work', 'Services', 'About', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-white/40 text-sm hover:text-purple-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-white font-semibold mb-4">Social</h4>
            <div className="flex space-x-3">
              {['Tw', 'Li', 'Ig', 'Drib'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-purple-400 hover:text-zinc-950 transition-all"
                >
                  <span className="text-xs font-bold text-white/60 hover:text-zinc-950">{social}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {currentYear} Sibego. All rights reserved.
          </p>
          <div className="flex items-center space-x-2">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-green-400 rounded-full"
            />
            <span className="text-white/30 text-sm">Available for new projects</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// MAIN COMPONENT
// ============================================

export function Design4() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <DesignExitBar />
      <AbstractBackground />
      <CursorFollower />
      <Navigation />
      <HeroSection />
      <StatsSection />
      <ServicesSection /> 
      <WorkSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
}
