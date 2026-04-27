import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Server,
  Cloud,
  Shield,
  Database,
  Cpu,
  HardDrive,
  Network,
  Terminal,
  Lock,
  Zap,
  Activity,
  Layers,
  Box,
  ChevronRight,
  ArrowRight,
  Globe,
  GitBranch,
  Container,
  Search,
  Bell,
  FileText,
  Clock,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

// Tech background with circuit pattern
const CircuitBackground = () => (
  <div className="fixed inset-0 -z-10 overflow-hidden">
    {/* Main dark background */}
    <div className="absolute inset-0 bg-slate-950" />

    {/* Circuit board pattern */}
    <div className="absolute inset-0 opacity-20">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M0 50 L50 50 M50 50 L50 0 M50 50 L50 100 M50 50 L100 50" stroke="#06b6d4" strokeWidth="0.5" fill="none"/>
            <circle cx="50" cy="50" r="2" fill="#06b6d4"/>
            <rect x="45" y="45" width="10" height="10" fill="none" stroke="#06b6d4" strokeWidth="0.5"/>
          </pattern>
          <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0 L0 0 0 60" fill="none" stroke="#1e293b" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)"/>
        <rect width="100%" height="100%" fill="url(#circuit)" opacity="0.5"/>
      </svg>
    </div>

    {/* Scanning line effect */}
    <motion.div
      animate={{ top: ['0%', '100%', '0%'] }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"
      style={{ boxShadow: '0 0 20px rgba(6,182,212,0.5)' }}
    />

    {/* Floating data particles */}
    {Array.from({ length: 15 }).map((_, i) => (
      <motion.div
        key={i}
        className="absolute text-cyan-400/30 text-xs font-mono"
        initial={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
        animate={{
          y: [0, -200],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: Math.random() * 5 + 5,
          repeat: Infinity,
          delay: Math.random() * 5
        }}
      >
        {['0', '1', '0', '1', '0', '1'].join('')}
      </motion.div>
    ))}
  </div>
);

// Technical navigation
const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home' },
    { name: 'SERVICES', href: '#services' },
    { name: 'PLATFORM', href: '#platform' },
    { name: 'INFRASTRUCTURE', href: '#infrastructure' },
    { name: 'DOCS', href: '#docs' },
  ];

  return (
    <nav
      className={`fixed top-10 left-0 right-0 z-50 transition-all duration-300 border-b ${
        isScrolled
          ? 'bg-slate-950/95 backdrop-blur-xl border-slate-800'
          : 'bg-slate-950/80 border-slate-800/50'
      }`}
    >
      {/* Top bar with status indicators */}
      <div className="bg-slate-900 border-b border-slate-800 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 py-1">
          <div className="flex items-center justify-between text-xs font-mono">
            <div className="flex items-center space-x-4">
              <span className="text-emerald-400">● SYSTEM ONLINE</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-400">UPTIME: 99.99%</span>
              <span className="text-slate-400">|</span>
              <span className="text-slate-400">LATENCY: 12ms</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-slate-400">API v2.1.0</span>
              <span className="text-cyan-400 cursor-pointer hover:text-cyan-300">[DOCS]</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="relative">
              <motion.div
                animate={{ boxShadow: ['0 0 0px #06b6d4', '0 0 20px #06b6d4', '0 0 0px #06b6d4'] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-10 h-10 bg-cyan-500/10 border border-cyan-500 rounded flex items-center justify-center"
              >
                <Server className="w-5 h-5 text-cyan-400" />
              </motion.div>
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            </div>
            <div>
              <span className="text-xl font-bold text-white tracking-wider">SIBE<span className="text-cyan-400">GO</span></span>
              <span className="block text-xs text-slate-500 font-mono tracking-widest">INFRASTRUCTURE SOLUTIONS</span>
            </div>
          </motion.div>

          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-sm font-mono text-slate-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded transition-all relative overflow-hidden group"
              >
                <span className="relative z-10">{link.name}</span>
                <div className="absolute bottom-0 left-0 h-0.5 bg-cyan-500 w-0 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-3">
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="p-2 text-slate-400 hover:text-white transition-colors relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full" />
            </button>
            <button className="px-5 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-mono rounded transition-colors">
              CONSOLE
            </button>
          </div>

          <button
            className="lg:hidden p-2 text-slate-400"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-900 border-t border-slate-800"
          >
            <div className="px-4 py-6 space-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-4 py-3 text-slate-300 hover:text-cyan-400 hover:bg-cyan-500/10 rounded font-mono text-sm transition-all"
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

// Hero section with technical aesthetic
const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-[10.5rem] pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Terminal-like header */}
            <div className="bg-slate-900/50 rounded-lg p-3 mb-6 border border-slate-800 font-mono text-sm">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="ml-2 text-slate-500">sibego@terminal:~</span>
              </div>
              <div className="text-cyan-400">
                <span className="text-pink-400">$</span> ./initialize-project --enterprise
              </div>
              <div className="text-emerald-400 mt-1">✓ Initializing Sibego Enterprise Platform...</div>
              <div className="text-emerald-400">✓ Loading infrastructure modules...</div>
              <div className="text-emerald-400">✓ Connecting to secure servers...</div>
              <motion.div
                animate={{ opacity: [0, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="inline-block w-2 h-5 bg-cyan-400 ml-1 align-middle"
              />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Enterprise
              <span className="text-cyan-400"> Grade</span>
              <br />Infrastructure
              <br />
              <span className="text-slate-500 text-3xl sm:text-4xl">Platform</span>
            </h1>

            <p className="text-slate-400 text-lg mb-8 leading-relaxed max-w-lg">
              Scalable, secure, and reliable infrastructure solutions for modern enterprises.
              Deploy, monitor, and scale your applications with our cloud-native platform.
            </p>

            <div className="flex flex-wrap gap-4 mb-8">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold rounded transition-all shadow-lg shadow-cyan-500/25"
              >
                DEPLOY NOW
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-transparent border-2 border-slate-700 hover:border-cyan-500 text-slate-300 hover:text-cyan-400 font-mono font-bold rounded transition-all"
              >
                VIEW DOCUMENTATION
              </motion.button>
            </div>

            {/* Tech stack badges */}
            <div className="flex flex-wrap gap-3">
              {['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-2 bg-slate-800/50 border border-slate-700 rounded text-xs font-mono text-slate-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right side - Server visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            {/* Server rack visualization */}
            <div className="relative">
              {/* Main server unit */}
              <div className="bg-slate-900 border-2 border-slate-700 rounded-lg p-4 shadow-2xl">
                {/* Server header */}
                <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-700">
                  <div className="flex items-center space-x-2">
                    <Server className="w-5 h-5 text-cyan-400" />
                    <span className="font-mono text-sm text-slate-300">SERVER-01</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-xs text-emerald-400 font-mono">ONLINE</span>
                  </div>
                </div>

                {/* Server components */}
                <div className="space-y-3">
                  {/* CPU Row */}
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded">
                    <div className="flex items-center space-x-3">
                      <Cpu className="w-5 h-5 text-yellow-400" />
                      <span className="text-sm text-slate-300 font-mono">CPU</span>
                    </div>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ width: ['60%', '80%', '45%', '70%'] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                      />
                    </div>
                    <span className="text-xs text-cyan-400 font-mono">70%</span>
                  </div>

                  {/* Memory Row */}
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded">
                    <div className="flex items-center space-x-3">
                      <Layers className="w-5 h-5 text-purple-400" />
                      <span className="text-sm text-slate-300 font-mono">MEMORY</span>
                    </div>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        animate={{ width: ['40%', '55%', '35%', '48%'] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                      />
                    </div>
                    <span className="text-xs text-purple-400 font-mono">48%</span>
                  </div>

                  {/* Storage Row */}
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded">
                    <div className="flex items-center space-x-3">
                      <HardDrive className="w-5 h-5 text-green-400" />
                      <span className="text-sm text-slate-300 font-mono">STORAGE</span>
                    </div>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="w-2/3 h-full bg-gradient-to-r from-green-500 to-emerald-500" />
                    </div>
                    <span className="text-xs text-green-400 font-mono">67%</span>
                  </div>

                  {/* Network Row */}
                  <div className="flex items-center justify-between p-3 bg-slate-800/50 rounded">
                    <div className="flex items-center space-x-3">
                      <Network className="w-5 h-5 text-orange-400" />
                      <span className="text-sm text-slate-300 font-mono">NETWORK</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{ height: [4, 16, 8, 20, 6] }}
                          transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                          className="w-1 bg-orange-400 rounded-full"
                        />
                      ))}
                    </div>
                    <span className="text-xs text-orange-400 font-mono">2.4 Gb/s</span>
                  </div>
                </div>

                {/* Status indicators */}
                <div className="mt-4 pt-3 border-t border-slate-700 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-slate-500 font-mono">UPTIME</span>
                    <div className="text-lg text-emerald-400 font-mono">47:23:12</div>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 font-mono">REQUESTS</span>
                    <div className="text-lg text-cyan-400 font-mono">1,234,567</div>
                  </div>
                </div>
              </div>

              {/* Floating elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 bg-slate-800 border border-cyan-500/50 rounded-lg p-3 shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <Activity className="w-4 h-4 text-cyan-400" />
                  <span className="text-xs text-cyan-400 font-mono">LIVE MONITORING</span>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
                className="absolute -bottom-4 -left-4 bg-slate-800 border border-emerald-500/50 rounded-lg p-3 shadow-lg"
              >
                <div className="flex items-center space-x-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs text-emerald-400 font-mono">SECURE</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Services section with technical cards
const Services = () => {
  const services = [
    {
      icon: Cloud,
      title: 'Cloud Infrastructure',
      code: 'cloud.init()',
      description: 'Multi-cloud deployment across AWS, Azure, and GCP with unified management.',
      metrics: ['99.99% SLA', 'Auto-scaling', 'Global CDN'],
      color: 'cyan',
    },
    {
      icon: Container,
      title: 'Container Orchestration',
      code: 'k8s.deploy()',
      description: 'Kubernetes-native platform for containerized application deployment.',
      metrics: ['Zero-downtime', 'Rolling updates', 'Health checks'],
      color: 'blue',
    },
    {
      icon: Database,
      title: 'Data Management',
      code: 'db.connect()',
      description: 'Managed databases with automated backups, replication, and scaling.',
      metrics: ['MySQL', 'PostgreSQL', 'Redis', 'MongoDB'],
      color: 'purple',
    },
    {
      icon: Shield,
      title: 'Security & Compliance',
      code: 'security.verify()',
      description: 'Enterprise-grade security with SOC 2, ISO 27001, and GDPR compliance.',
      metrics: ['Encryption', 'Firewall', 'DDoS Protection'],
      color: 'emerald',
    },
    {
      icon: GitBranch,
      title: 'CI/CD Pipeline',
      code: 'pipeline.build()',
      description: 'Automated build, test, and deployment pipelines for rapid delivery.',
      metrics: ['GitHub Actions', 'Jenkins', 'ArgoCD'],
      color: 'pink',
    },
    {
      icon: Terminal,
      title: 'Infrastructure as Code',
      code: 'iac.provision()',
      description: 'Define and manage infrastructure using Terraform and CloudFormation.',
      metrics: ['Terraform', 'Ansible', 'CloudFormation'],
      color: 'orange',
    },
  ];

  const colorMap = {
    cyan: 'border-cyan-500/50 bg-cyan-500/5',
    blue: 'border-blue-500/50 bg-blue-500/5',
    purple: 'border-purple-500/50 bg-purple-500/5',
    emerald: 'border-emerald-500/50 bg-emerald-500/5',
    pink: 'border-pink-500/50 bg-pink-500/5',
    orange: 'border-orange-500/50 bg-orange-500/5',
  };

  const iconColors = {
    cyan: 'text-cyan-400',
    blue: 'text-blue-400',
    purple: 'text-purple-400',
    emerald: 'text-emerald-400',
    pink: 'text-pink-400',
    orange: 'text-orange-400',
  };

  return (
    <section id="services" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 mb-6">
            <Box className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-mono text-slate-400">// PLATFORM SERVICES</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Infrastructure
            <span className="text-cyan-400"> Services</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Complete suite of platform services for modern application development
          </p>
        </motion.div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`bg-slate-900/50 border ${colorMap[service.color as keyof typeof colorMap]} rounded-lg p-6 transition-all hover:border-opacity-100 group`}
            >
              {/* Header with icon and code */}
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-slate-800`}>                  <service.icon className={`w-6 h-6 ${iconColors[service.color as keyof typeof iconColors]}`} />
                </div>
                <div className="text-xs font-mono text-slate-500 bg-slate-800 px-2 py-1 rounded">
                  {service.code}
                </div>
              </div>

              {/* Title and description */}
              <h3 className="text-xl font-bold text-white mb-2">{service.title}</h3>
              <p className="text-slate-400 text-sm mb-4">{service.description}</p>

              {/* Metrics tags */}
              <div className="flex flex-wrap gap-2">
                {service.metrics.slice(0, 3).map((metric) => (
                  <span
                    key={metric}
                    className="text-xs font-mono text-slate-400 bg-slate-800 px-2 py-1 rounded"
                  >
                    {metric}
                  </span>
                ))}
              </div>

              {/* Hover arrow */}
              <div className="mt-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs text-cyan-400 font-mono">EXPLORE →</span>
                <ChevronRight className="w-4 h-4 text-cyan-400" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Platform visualization section
const Platform = () => {
  return (
    <section id="platform" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d4_1px,transparent_1px),linear-gradient(to_bottom,#06b6d4_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 mb-6">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span className="text-sm font-mono text-slate-400">// PLATFORM OVERVIEW</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Unified Platform
              <br />
              <span className="text-cyan-400">Architecture</span>
            </h2>

            <p className="text-slate-400 text-lg mb-8 leading-relaxed">
              Our platform provides a comprehensive suite of tools and services for
              building, deploying, and scaling modern applications. Everything you need
              in one unified interface.
            </p>

            {/* Feature list */}
            <div className="space-y-4">
              {[
                { icon: Zap, text: 'Real-time monitoring and observability' },
                { icon: Layers, text: 'Multi-tier architecture support' },
                { icon: Globe, text: 'Global edge network with 200+ PoPs' },
                { icon: Lock, text: 'End-to-end encryption at rest and in transit' },
              ].map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center space-x-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-cyan-500/50 transition-all"
                >
                  <feature.icon className="w-5 h-5 text-cyan-400" />
                  <span className="text-slate-300">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Platform diagram */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Platform layers visualization */}
            <div className="relative">
              <div className="space-y-3">
                {/* Layer 1 - Database */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-4 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-purple-500/0" />
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center space-x-3">
                      <Database className="w-5 h-5 text-purple-400" />
                      <span className="font-mono text-sm text-slate-300">DATABASE LAYER</span>
                    </div>
                    <span className="text-xs font-mono text-purple-400">PostgreSQL, MongoDB, Redis</span>
                  </div>
                </motion.div>

                {/* Connector */}
                <div className="h-2 border-l-2 border-dashed border-slate-600 ml-4" />

                {/* Layer 2 - API */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-4 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-cyan-500/0" />
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center space-x-3">
                      <Terminal className="w-5 h-5 text-cyan-400" />
                      <span className="font-mono text-sm text-slate-300">API GATEWAY</span>
                    </div>
                    <span className="text-xs font-mono text-cyan-400">REST, GraphQL, gRPC</span>
                  </div>
                </motion.div>

                {/* Connector */}
                <div className="h-2 border-l-2 border-dashed border-slate-600 ml-4" />

                {/* Layer 3 - Application */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-4 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-blue-500/0" />
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center space-x-3">
                      <Box className="w-5 h-5 text-blue-400" />
                      <span className="font-mono text-sm text-slate-300">APPLICATION LAYER</span>
                    </div>
                    <span className="text-xs font-mono text-blue-400">Node.js, Python, Go</span>
                  </div>
                </motion.div>

                {/* Connector */}
                <div className="h-2 border-l-2 border-dashed border-slate-600 ml-4" />

                {/* Layer 4 - Frontend */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-4 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 to-green-500/0" />
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center space-x-3">
                      <Layers className="w-5 h-5 text-green-400" />
                      <span className="font-mono text-sm text-slate-300">FRONTEND LAYER</span>
                    </div>
                    <span className="text-xs font-mono text-green-400">React, Vue, Angular</span>
                  </div>
                </motion.div>

                {/* Connector */}
                <div className="h-2 border-l-2 border-dashed border-slate-600 ml-4" />

                {/* Layer 5 - CDN/Edge */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="bg-slate-800 border border-slate-700 rounded-lg p-4 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-yellow-500/0" />
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center space-x-3">
                      <Globe className="w-5 h-5 text-yellow-400" />
                      <span className="font-mono text-sm text-slate-300">EDGE NETWORK</span>
                    </div>
                    <span className="text-xs font-mono text-yellow-400">CDN, WAF, DDoS</span>
                  </div>
                </motion.div>
              </div>

              {/* Side indicators */}
              <div className="absolute -left-12 top-0 bottom-0 flex flex-col justify-between py-4">
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                <div className="w-2 h-2 bg-cyan-400/50 rounded-full" />
                <div className="w-2 h-2 bg-cyan-400/50 rounded-full" />
                <div className="w-2 h-2 bg-cyan-400/50 rounded-full" />
                <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Infrastructure stats section
const Infrastructure = () => {
  const stats = [
    { value: '99.99%', label: 'Uptime SLA', icon: Activity, color: 'emerald' },
    { value: '200+', label: 'Edge Locations', icon: Globe, color: 'cyan' },
    { value: '50TB+', label: 'Daily Traffic', icon: Zap, color: 'yellow' },
    { value: '<50ms', label: 'Global Latency', icon: Clock, color: 'purple' },
  ];

  return (
    <section id="infrastructure" className="py-24 bg-slate-950 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-slate-900/50 border border-slate-800 rounded-lg p-6 overflow-hidden group hover:border-slate-700 transition-all"
            >
              {/* Background glow on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

              <div className="relative z-10">
                <stat.icon className={`w-8 h-8 mb-4 text-${stat.color}-400`} />
                <div className="text-3xl sm:text-4xl font-bold text-white mb-1 font-mono">
                  {stat.value}
                </div>
                <div className="text-slate-400 text-sm font-mono">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Docs/CTA section
const Docs = () => {
  return (
    <section id="docs" className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Terminal className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Deploy?
          </h2>
          <p className="text-slate-400 text-lg mb-8">
            Get started with our platform in minutes. Explore our documentation
            or contact our team for enterprise solutions.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-mono font-bold rounded transition-all shadow-lg shadow-cyan-500/25 flex items-center space-x-2"
            >
              <span>GET STARTED</span>
              <ArrowRight className="w-5 h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold rounded transition-all flex items-center space-x-2"
            >
              <FileText className="w-5 h-5" />
              <span>READ DOCS</span>
            </motion.button>
          </div>

          {/* Code snippet */}
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-6 text-left font-mono text-sm">
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <div className="w-3 h-3 bg-green-500 rounded-full" />
              </div>
              <span className="text-slate-500 text-xs">bash</span>
            </div>
            <div className="text-slate-300">
              <span className="text-purple-400">$</span>{' '}npm install @sibego/cli
              <br />
              <span className="text-purple-400">$</span>{' '}sibego init my-project
              <br />
              <span className="text-purple-400">$</span>{' '}sibego deploy --prod
              <br />
              <span className="text-emerald-400">✓ Deployment successful! https://my-project.sibego.io</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const links = {
    Platform: ['Compute', 'Storage', 'Networking', 'Database', 'Security'],
    Solutions: ['Cloud Migration', 'DevOps', 'AI/ML', 'Big Data', 'IoT'],
    Resources: ['Documentation', 'API Reference', 'Tutorials', 'Blog', 'Status'],
    Company: ['About', 'Careers', 'Press', 'Partners', 'Contact'],
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-cyan-500/10 border border-cyan-500 rounded flex items-center justify-center">
                <Server className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">SIBE<span className="text-cyan-400">GO</span></span>
                <span className="block text-xs text-slate-500 font-mono">INFRASTRUCTURE PLATFORM</span>
              </div>
            </div>
            <p className="text-slate-400 text-sm mb-6 max-w-xs">
              Enterprise-grade infrastructure platform for building, deploying,
              and scaling modern applications.
            </p>
            <div className="flex space-x-3">
              {['GitHub', 'Twitter', 'Discord', 'LinkedIn'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 bg-slate-800 hover:bg-cyan-500/20 border border-slate-700 hover:border-cyan-500 rounded flex items-center justify-center text-slate-400 hover:text-cyan-400 transition-all text-xs font-mono"
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="font-mono text-sm font-bold text-white mb-4">{category}</h4>
              <ul className="space-y-2">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-slate-400 hover:text-cyan-400 text-sm transition-colors"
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
        <div className="border-t border-slate-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6 text-sm text-slate-500">
              <span>© 2024 Sibego. All rights reserved.</span>
              <a href="#" className="hover:text-slate-300 transition-colors">Privacy</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Terms</a>
              <a href="#" className="hover:text-slate-300 transition-colors">Security</a>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-slate-400 font-mono">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <span>ALL SYSTEMS OPERATIONAL</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main App
export function Design2() {
  return (
    <div className="min-h-screen bg-slate-950">
      <DesignExitBar />
      <CircuitBackground />
      <Navigation />
      <Hero />
      <Services />
      <Platform />
      <Infrastructure />
      <Docs />
      <Footer />
    </div>
  );
}
