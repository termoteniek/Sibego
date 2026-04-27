import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  Menu,
  X,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Rocket,
  Target,
  Users,
  Award,
  Terminal,
  Star,
  ArrowUpRight,
  Play,
  Code,
  Cloud,
  Shield,
  Database,
  Smartphone,
  Globe,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  ArrowRight,
  Zap,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

// Animated gradient background
const GradientBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    <motion.div
      animate={{
        background: [
          'radial-gradient(circle at 20% 50%, #1e3a8a 0%, #0f172a 50%, #000000 100%)',
          'radial-gradient(circle at 80% 50%, #1e40af 0%, #0f172a 50%, #000000 100%)',
          'radial-gradient(circle at 50% 100%, #1e3a8a 0%, #0f172a 50%, #000000 100%)',
        ],
      }}
      transition={{ duration: 15, repeat: Infinity, repeatType: "reverse" }}
      className="absolute inset-0"
    />
    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-30" />
  </div>
);

// Animated floating particles
const ParticleField = () => {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 10 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-blue-400/20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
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
    { name: 'Solutions', href: '#solutions' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-10 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-2xl shadow-blue-900/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/30">
                <motion.span
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-white font-black text-2xl italic"
                >
                  S
                </motion.span>
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 rounded-xl bg-blue-500 blur-lg"
              />
            </motion.div>
            <span
              className={`text-2xl font-black tracking-tight ${
                isScrolled ? 'text-blue-900' : 'text-white'
              }`}
            >
              SIBE<span className="text-blue-400">GO</span>
            </span>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -2 }}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-all duration-300 relative overflow-hidden ${
                  isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-white/80 hover:text-white'
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                <motion.div
                  className="absolute inset-0 bg-blue-600/10 scale-x-0 origin-left"
                  whileHover={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-8 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold text-sm overflow-hidden"
            >
              <motion.div
                animate={{ x: [-10, 10, -10] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              />
              <span className="relative z-10 flex items-center space-x-2">
                <span>Get Started</span>
                <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              </span>
            </motion.button>
          </div>

          <button
            className="lg:hidden p-2 rounded-lg bg-white/10 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-700' : 'text-white'}`} />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/95 backdrop-blur-xl border-t"
          >
            <div className="px-4 py-8 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl font-medium transition-all"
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
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-[7.5rem]">
      {/* Animated background elements */}
      <motion.div style={{ y: y1 }} className="absolute top-40 right-20 w-72 h-72 bg-blue-600/30 rounded-full blur-3xl" />
      <motion.div style={{ y: y2 }} className="absolute bottom-40 left-20 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
      <ParticleField />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center space-x-3 bg-white/5 backdrop-blur-sm border border-white/10 px-6 py-3 rounded-full mb-8"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-2 h-2 bg-green-400 rounded-full shadow-lg shadow-green-400/50"
            />
            <span className="text-sm text-blue-100 font-medium">Pioneering the Future of Technology</span>
            <Sparkles className="w-4 h-4 text-yellow-400" />
          </motion.div>

          {/* Main headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[1.1] mb-8">
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              We Craft
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="bg-gradient-to-r from-blue-200 via-cyan-200 to-blue-200 bg-clip-text text-transparent bg-[length:200%_auto]"
            >
              Digital Excellence
            </motion.span>
            <br />
            <motion.span
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="text-blue-100/80"
            >
              For Visionary Brands
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="text-xl text-blue-100/70 max-w-3xl mx-auto mb-12 leading-relaxed"
          >
            Transform your vision into reality with cutting-edge technology solutions.
            From AI-powered applications to enterprise cloud infrastructure — we engineer
            the impossible.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px -12px rgba(37,99,235,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="relative group px-10 py-4 bg-white text-blue-900 rounded-full font-bold text-lg overflow-hidden"
            >
              <span className="relative z-10 flex items-center space-x-3">
                <span>Start Your Project</span>
                <motion.span
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ChevronRight className="w-5 h-5" />
                </motion.span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-100 to-white opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group relative px-10 py-4 bg-white/5 backdrop-blur-sm border border-white/20 text-white rounded-full font-bold text-lg overflow-hidden"
            >
              <span className="flex items-center space-x-3">
                <Play className="w-5 h-5 text-blue-400" />
                <span>Watch Showreel</span>
              </span>
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-16"
          >
            {[
              { value: '500+', label: 'Projects Delivered', icon: Rocket },
              { value: '50+', label: 'Enterprise Clients', icon: Users },
              { value: '99%', label: 'Client Satisfaction', icon: Star },
              { value: '24/7', label: 'Support Available', icon: Zap },
            ].map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -5 }}
                className="text-center"
              >
                <stat.icon className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <p className="text-4xl lg:text-5xl font-black text-white mb-2">{stat.value}</p>
                <p className="text-blue-200/60 text-sm font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        style={{ opacity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-white rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// Services section with horizontal scroll
const Services = () => {
  const services = [
    {
      icon: Terminal,
      title: 'Custom Software',
      subtitle: 'Development',
      description: 'Bespoke solutions engineered for your unique challenges',
      color: 'from-blue-500 to-cyan-500',
      gradient: 'bg-blue-500',
    },
    {
      icon: Cloud,
      title: 'Cloud Architecture',
      subtitle: 'Solutions',
      description: 'Scalable infrastructure on AWS, Azure & Google Cloud',
      color: 'from-purple-500 to-pink-500',
      gradient: 'bg-purple-500',
    },
    {
      icon: Shield,
      title: 'Cybersecurity',
      subtitle: 'Protection',
      description: 'Enterprise-grade security for mission-critical systems',
      color: 'from-green-500 to-emerald-500',
      gradient: 'bg-green-500',
    },
    {
      icon: Database,
      title: 'Data Intelligence',
      subtitle: 'Analytics',
      description: 'Transform data into actionable business insights',
      color: 'from-orange-500 to-red-500',
      gradient: 'bg-orange-500',
    },
    {
      icon: Smartphone,
      title: 'Mobile First',
      subtitle: 'Development',
      description: 'Native and cross-platform mobile experiences',
      color: 'from-pink-500 to-rose-500',
      gradient: 'bg-pink-500',
    },
    {
      icon: Globe,
      title: 'Digital',
      subtitle: 'Transformation',
      description: 'Reimagine your business for the digital age',
      color: 'from-cyan-500 to-blue-500',
      gradient: 'bg-cyan-500',
    },
  ];

  return (
    <section id="services" className="py-32 bg-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e3a8a_1px,transparent_1px),linear-gradient(to_bottom,#1e3a8a_1px,transparent_1px)] bg-[size:6rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            className="h-1 bg-blue-600 mx-auto mb-6 rounded-full"
          />
          <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">
            Our Expertise
          </span>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-blue-900 mt-4 mb-6">
            Services That
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500"> Inspire</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Full-spectrum technology solutions designed to accelerate your digital journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-3xl p-8 shadow-xl shadow-blue-900/5 overflow-hidden cursor-pointer"
            >
              {/* Hover gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                   style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }} />
              <div className={`absolute -right-20 -top-20 w-64 h-64 ${service.gradient} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity`}
                   style={{ transform: 'translate(0, 0)' }} />

              {/* Content */}
              <div className="relative z-10">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}
                >
                  <service.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl font-bold text-blue-900 mb-1">
                  {service.title}
                </h3>
                <p className={`text-sm font-semibold bg-gradient-to-r ${service.color} bg-clip-text text-transparent mb-4`}>
                  {service.subtitle}
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="flex items-center text-sm font-semibold text-blue-600">
                  <span>Explore</span>
                  <motion.span
                    whileHover={{ x: 5 }}
                    className="ml-2"
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </motion.span>
                </div>
              </div>

              {/* Corner accent */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/50 to-transparent rounded-bl-full`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Solutions showcase section
const Solutions = () => {
  const features = [
    { icon: Rocket, title: 'Enterprise Scale', desc: 'Solutions that grow with your business' },
    { icon: Target, title: 'Precision Engineering', desc: 'Meticulous attention to every detail' },
    { icon: Users, title: 'Team Collaboration', desc: 'Seamless integration workflows' },
    { icon: Award, title: 'Award Winning', desc: 'Recognized industry leaders' },
  ];

  return (
    <section id="solutions" className="py-32 bg-gradient-to-b from-blue-900 to-blue-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-blue-400/10 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-blue-400/10 rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-300 font-bold tracking-widest uppercase text-sm">
              Why Choose Us
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mt-4 mb-6">
              Building Tomorrow's
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200"> Technology</span>
            </h2>
            <p className="text-xl text-blue-100/70 mb-8 leading-relaxed">
              We don't just write code — we architect solutions that transform businesses,
              optimize operations, and create competitive advantages.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6"
                >
                  <feature.icon className="w-8 h-8 text-blue-300 mb-4" />
                  <h4 className="text-white font-bold mb-2">{feature.title}</h4>
                  <p className="text-blue-100/60 text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-blue-800/50 to-blue-900/50 backdrop-blur-xl rounded-3xl p-8 border border-white/10 shadow-2xl">
              {/* Code editor mockup */}
              <div className="bg-black/50 rounded-2xl overflow-hidden">
                <div className="flex items-center space-x-2 px-4 py-3 bg-black/30 border-b border-white/10">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                  <div className="w-3 h-3 bg-green-500 rounded-full" />
                  <span className="ml-4 text-xs text-gray-400">App.jsx</span>
                </div>
                <div className="p-6 font-mono text-sm">
                  <div className="text-purple-400">import <span className="text-white">{`{ Future }`}</span> <span className="text-purple-400">from</span> <span className="text-green-400">'@sibego/core'</span>;</div>
                  <div className="text-gray-500 mt-2">// Transforming your vision</div>
                  <div className="text-blue-400">const <span className="text-yellow-400">success</span> <span className="text-white">=</span> <span className="text-purple-400">await</span> <span className="text-yellow-400">Sibego</span>.<span className="text-cyan-400">engineer</span>(<span className="text-orange-400">{`{`}</span></div>
                  <div className="pl-4 text-white">vision: <span className="text-green-400">"your ideas"</span>,</div>
                  <div className="pl-4 text-white">scale: <span className="text-green-400">"enterprise"</span>,</div>
                  <div className="pl-4 text-white">quality: <span className="text-green-400">"excellence"</span></div>
                  <div className="text-orange-400">{`}`}</div>
                  <div className="text-gray-500 mt-2">// Result: Digital transformation achieved</div>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Growth</p>
                    <p className="text-lg font-bold text-gray-900">+247%</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Rating</p>
                    <p className="text-lg font-bold text-gray-900">5.0 ★</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// About section
const About = () => {
  return (
    <section id="about" className="py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left side - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main image container with gradient border */}
              <div className="relative rounded-3xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-800" />
                <div className="relative bg-blue-900 aspect-square rounded-3xl flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="space-y-8">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-24 h-24 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center mx-auto shadow-xl"
                      >
                        <Code className="w-12 h-12 text-white" />
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-20 h-20 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl"
                      >
                        <Cloud className="w-10 h-10 text-white" />
                      </motion.div>
                    </div>
                    <div className="space-y-8 pt-16">
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-700 rounded-2xl flex items-center justify-center mx-auto shadow-xl"
                      >
                        <Shield className="w-10 h-10 text-white" />
                      </motion.div>
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        className="w-24 h-24 bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl flex items-center justify-center mx-auto shadow-xl"
                      >
                        <Database className="w-12 h-12 text-white" />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-8 border border-blue-200 rounded-3xl -z-10"
              />
            </div>

            {/* Stats card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="absolute -bottom-10 -right-10 bg-white rounded-2xl p-6 shadow-2xl max-w-xs"
            >
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white flex items-center justify-center text-white text-sm font-bold">
                      {String.fromCharCode(64 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-sm text-gray-600">Expert Team</span>
              </div>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-gray-500 mt-2">Trusted by 500+ companies worldwide</p>
            </motion.div>
          </motion.div>

          {/* Right side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-blue-600 font-bold tracking-widest uppercase text-sm">
              Our Story
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-blue-900 mt-4 mb-6">
              15+ Years of
              <span className="text-blue-600"> Innovation</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Founded with a passion for technology and a commitment to excellence, Sibego has
              evolved into a leading technology partner for businesses worldwide.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              Our team of 200+ experts brings together deep technical expertise with strategic
              business acumen, delivering solutions that not only meet but exceed expectations.
            </p>

            <div className="space-y-4">
              {['ISO 27001 Certified', 'AWS Advanced Partner', 'Microsoft Gold Partner'].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-3"
                >
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="mt-8 group px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all shadow-lg shadow-blue-600/30"
            >
              <span className="flex items-center space-x-2">
                <span>Learn More About Us</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Contact section
const Contact = () => {
  return (
    <section id="contact" className="py-32 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-400/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-blue-300 font-bold tracking-widest uppercase text-sm">
            Get In Touch
          </span>
          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-white mt-4 mb-6">
            Let's Build Something
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 to-cyan-200"> Amazing</span>
          </h2>
          <p className="text-xl text-blue-100/70 max-w-2xl mx-auto">
            Ready to transform your business? Our team is ready to help you every step of the way.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info Cards */}
          <div className="lg:col-span-2 space-y-6">
            {[
              { icon: Phone, label: 'Call Us', value: '+1 (555) 123-4567', sub: 'Mon-Fri 9am-6pm EST' },
              { icon: Mail, label: 'Email Us', value: 'hello@sibego.com', sub: 'We reply within 24 hours' },
              { icon: MapPin, label: 'Visit Us', value: '123 Tech Street', sub: 'San Francisco, CA 94102' },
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
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-blue-300" />
                  </div>
                  <div>
                    <p className="text-blue-200/60 text-sm mb-1">{item.label}</p>
                    <p className="text-white text-lg font-semibold">{item.value}</p>
                    <p className="text-blue-200/40 text-sm">{item.sub}</p>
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
              <p className="text-blue-200/60 text-sm mb-4">Follow Us</p>
              <div className="flex space-x-3">
                {['Twitter', 'LinkedIn', 'GitHub', 'Dribbble'].map((social) => (
                  <motion.a
                    key={social}
                    whileHover={{ scale: 1.1, y: -2 }}
                    href="#"
                    className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white hover:bg-blue-500 hover:border-blue-500 transition-all"
                  >
                    <span className="text-xs font-bold">{social[0]}</span>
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
            className="lg:col-span-3 bg-white rounded-3xl p-8 lg:p-10 shadow-2xl"
          >
            <h3 className="text-2xl font-bold text-blue-900 mb-6">Send us a message</h3>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    placeholder="Doe"
                  />
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
                  <input
                    type="text"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all"
                    placeholder="Your Company"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">How can we help?</label>
                <textarea
                  rows={4}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg shadow-lg shadow-blue-600/30 hover:shadow-xl hover:shadow-blue-600/40 transition-all"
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
  const links = {
    Services: ['Software Development', 'Cloud Solutions', 'Cybersecurity', 'Data Analytics', 'Mobile Apps'],
    Company: ['About Us', 'Careers', 'Blog', 'Press', 'Partners'],
    Resources: ['Documentation', 'API Reference', 'Tutorials', 'Support', 'Status'],
    Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'],
  };

  return (
    <footer className="bg-black text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center">
                <span className="text-white font-black text-2xl italic">S</span>
              </div>
              <span className="text-2xl font-black">SIBE<span className="text-blue-400">GO</span></span>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-sm">
              Engineering the future through innovative technology solutions.
              Your trusted partner in digital transformation.
            </p>
            <div className="flex space-x-4">
              {['X', 'in', 'GH', 'FB'].map((social) => (
                <motion.a
                  key={social}
                  whileHover={{ scale: 1.1, y: -2 }}
                  href="#"
                  className="w-10 h-10 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center hover:bg-blue-600 hover:border-blue-600 transition-all"
                >
                  <span className="text-sm font-bold">{social}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-bold text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © 2024 Sibego. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors">Cookies</a>
              <span className="text-gray-600">|</span>
              <span className="text-gray-400 text-sm flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                All Systems Operational
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App
export function Design1() {
  return (
    <div className="min-h-screen">
      <DesignExitBar />
      <GradientBackground />
      <Navigation />
      <Hero />
      <Services />
      <Solutions />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}
