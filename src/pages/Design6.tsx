import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Cpu,
  Shield,
  Cloud,
  Server,
  GitBranch,
  Box,
  Layers,
  Menu,
  X,
  Mail,
  Phone,
  MapPin,
  MessageSquare,
  Share2,
  Link2,
  AtSign,
  ArrowRight,
  Activity,
  CheckCircle,
  Play,
} from 'lucide-react';
import { DesignExitBar } from '../components/DesignExitBar';

// CRT Scanline Effect
const CRTEffect = () => (
  <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />
  </div>
);

// Animated background grid
const GridBackground = () => (
  <div className="fixed inset-0 -z-10 bg-[#0a0b0c]">
    <div className="absolute inset-0 opacity-20">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff88_1px,transparent_1px),linear-gradient(to_bottom,#00ff88_1px,transparent_1px)] bg-[size:50px_50px]" />
    </div>
    <motion.div
      animate={{
        backgroundPosition: ['0% 0%', '50px 50px'],
      }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
      className="absolute inset-0 opacity-10 bg-[linear-gradient(135deg,rgba(0,255,136,0.1)_0%,transparent_50%,rgba(0,212,255,0.1)_100%)]" style={{ backgroundSize: '400% 400%' }}
    />
  </div>
);

// Sidebar Navigation
const Sidebar = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [serverTime, setServerTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setServerTime(now.toISOString().split('T')[1].split('.')[0]);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => sections.forEach((section) => observer.unobserve(section));
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', icon: Activity },
    { name: 'Services', href: '#services', icon: Layers },
    { name: 'Technologies', href: '#technologies', icon: Cpu },
    { name: 'Projects', href: '#projects', icon: Box },
    { name: 'Team', href: '#team', icon: Server },
    { name: 'Contact', href: '#contact', icon: Mail },
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(href.slice(1));
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      {/* Mobile menu toggle */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed right-4 top-14 z-50 p-3 bg-[#111214] border border-[#2a2b2e] rounded-lg hover:border-[#00ff88] transition-colors"
      >
        {isMobileOpen ? <X className="w-5 h-5 text-[#00ff88]" /> : <Menu className="w-5 h-5 text-white" />}
      </button>

      {/* Sidebar */}
      <motion.aside
        initial={{ x: -300 }}
        animate={{ x: 0 }}
        className="fixed left-0 top-10 z-40 hidden h-[calc(100svh-2.5rem)] w-64 flex-col border-r border-[#2a2b2e] bg-[#111214] lg:flex"
      >
        <div>
          {/* Logo */}
          <div className="p-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center space-x-3 mb-2"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
                className="w-10 h-10 bg-[#00ff88] rounded-lg flex items-center justify-center"
              >
                <Terminal className="w-5 h-5 text-[#0a0b0c]" />
              </motion.div>
              <div>
                <h1 className="text-xl font-bold text-[#00ff88] tracking-tight">SIBEGO</h1>
                <p className="text-[0.65rem] text-[#5a5a5a] uppercase tracking-[0.15em]">// Engineering & Infra</p>
              </div>
            </motion.div>
          </div>

          {/* Navigation */}
          <nav className="px-3 mt-8">
            <ul className="space-y-1">
              {navLinks.map((link, index) => (
                <li key={link.name}>
                  <motion.button
                    onClick={() => scrollToSection(link.href)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5, backgroundColor: 'rgba(0,255,136,0.05)' }}
                    className={`w-full flex items-center px-4 py-3 text-sm transition-all relative group ${
                      activeSection === link.href.slice(1)
                        ? 'text-[#00ff88] bg-[rgba(0,255,136,0.05)]'
                        : 'text-[#8a8a8a] hover:text-[#00ff88]'
                    }`}
                  >
                    <span className="absolute left-0 w-[2px] h-0 group-hover:h-full bg-[#00ff88] transition-all duration-300" />
                    <link.icon className={`w-4 h-4 mr-3 ${activeSection === link.href.slice(1) ? 'text-[#00ff88]' : 'text-[#5a5a5a] group-hover:text-[#00ff88]'}`} />
                    <span className="flex-1 text-left">{link.name}</span>
                    {activeSection === link.href.slice(1) && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="w-1.5 h-1.5 bg-[#00ff88] rounded-full"
                      />
                    )}
                  </motion.button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* System Status */}
        <div className="mt-auto p-6 border-t border-[#2a2b2e]">
          <div className="flex items-center space-x-2 mb-3">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-[#00ff88] rounded-full"
            />
            <span className="text-[0.7rem] text-[#5a5a5a] uppercase tracking-wider">System Online</span>
          </div>
          <div className="text-[0.65rem] text-[#5a5a5a]">
            <div className="mb-1">Uptime: <span className="text-[#00d4ff]">99.99%</span></div>
            <div>Server: <span className="text-[#00d4ff] font-mono">{serverTime}</span></div>
          </div>
        </div>
      </motion.aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: -320 }}
            animate={{ x: 0 }}
            exit={{ x: -320 }}
            className="fixed left-0 top-10 z-50 h-[calc(100svh-2.5rem)] w-80 border-r border-[#2a2b2e] bg-[#111214] lg:hidden"
          >
            <div className="p-6 border-b border-[#2a2b2e] flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-[#00ff88] rounded-lg flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-[#0a0b0c]" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-[#00ff88]">SIBEGO</h1>
                  <p className="text-[0.65rem] text-[#5a5a5a] uppercase tracking-[0.15em]">// Engineering & Infra</p>
                </div>
              </div>
            </div>
            <nav className="p-3">
              <ul className="space-y-1">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className={`w-full flex items-center px-4 py-3 text-sm transition-all ${
                        activeSection === link.href.slice(1)
                          ? 'text-[#00ff88] bg-[rgba(0,255,136,0.05)]'
                          : 'text-[#8a8a8a] hover:text-[#00ff88]'
                      }`}
                    >
                      <link.icon className="w-4 h-4 mr-3" />
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Terminal Hero Section
const TerminalHero = () => {
  const [typedOutput, setTypedOutput] = useState('');
  const fullOutput = `
<span class="highlight">Initializing SIBEGO Core Systems...</span>
<span class="highlight">Loading modules:</span>
  ✓ Infrastructure Architecture
  ✓ Cloud Solutions
  ✓ Cybersecurity Framework
  ✓ AI/ML Integration
  ✓ DevOps & Automation

<span class="highlight">System Configuration:</span>
  Organization: <span class="value">Sibego</span>
  Founded: <span class="value">2018</span>
  Specialization: <span class="value">Enterprise Solutions</span>
  Status: <span class="value success">OPERATIONAL</span>

<span class="highlight">Welcome to SIBEGO.</span>
<span class="highlight">We architect digital transformation.</span>
`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setTypedOutput(fullOutput.slice(0, index));
      index += Math.floor(Math.random() * 3) + 1;
      if (index >= fullOutput.length) clearInterval(interval);
    }, 30);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative flex min-h-screen items-center px-6 py-16 pt-16 lg:px-16 lg:pt-6">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full max-w-4xl"
      >
        {/* Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-[#1a1b1e] border border-[#2a2b2e] rounded-xl overflow-hidden shadow-2xl shadow-[#00ff88]/10"
        >
          {/* Terminal Header */}
          <div className="bg-[#111214] px-4 py-3 flex items-center border-b border-[#2a2b2e]">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-[#ff5f56] rounded-full" />
              <div className="w-3 h-3 bg-[#ffbd2e] rounded-full" />
              <div className="w-3 h-3 bg-[#27ca40] rounded-full" />
            </div>
            <span className="ml-auto text-[0.75rem] text-[#5a5a5a] font-mono">root@sibego: ~</span>
          </div>

          {/* Terminal Body */}
          <div className="p-6 md:p-8 font-mono">
            {/* Command Line */}
            <div className="flex flex-wrap items-start gap-2 mb-4">
              <span className="text-[#00ff88]">root@sibego:~$</span>
              <span className="text-[#e0e0e0]">./init_system.sh --verbose</span>
            </div>

            {/* Output */}
            <motion.div
              className="text-[#8a8a8a] ml-6 text-sm md:text-base leading-relaxed"
            >
              <motion.div
                dangerouslySetInnerHTML={{
                  __html: typedOutput
                    .replace(/<span class="highlight">(.+?)<\/span>/g, '<span class="text-[#00d4ff]">$1</span>')
                    .replace(/<span class="value">(.+?)<\/span>/g, '<span class="text-[#00ff88]">$1</span>')
                    .replace(/<span class="value success">(.+?)<\/span>/g, '<span class="text-[#00ff88] font-bold">$1</span>')
                    .replace(/✓/g, '<span class="text-[#00ff88]">✓</span>')
                    .replace(/\n/g, '<br>'),
                }}
              />
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="inline-block w-2.5 h-5 bg-[#00ff88] align-middle ml-1"
              />
            </motion.div>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-8 flex flex-wrap gap-4 justify-center lg:justify-start"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0,255,136,0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="group px-8 py-4 bg-[#00ff88] text-[#0a0b0c] rounded-lg font-bold text-sm uppercase tracking-wider flex items-center space-x-2"
          >
            <span>Initialize Project</span>
            <motion.div
              animate={{ x: [0, 5, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              <ArrowRight className="w-4 h-4" />
            </motion.div>
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-[#111214] border border-[#2a2b2e] text-[#e0e0e0] rounded-lg font-bold text-sm uppercase tracking-wider flex items-center space-x-2 hover:border-[#00d4ff] transition-colors"
          >
            <Play className="w-4 h-4 text-[#00d4ff]" />
            <span>View Demo</span>
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Stats Bar
const StatsBar = () => {
  const stats = [
    { value: '6+', label: 'Years Experience', icon: Cpu },
    { value: '200+', label: 'Projects Deployed', icon: Box },
    { value: '50+', label: 'Enterprise Clients', icon: Server },
    { value: '99.9%', label: 'Uptime SLA', icon: Activity },
  ];

  return (
    <div className="bg-[#111214] border-y border-[#2a2b2e]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="text-center group"
            >
              <stat.icon className="w-6 h-6 text-[#00ff88] mx-auto mb-3 opacity-50 group-hover:opacity-100 transition-opacity" />
              <p className="text-4xl lg:text-5xl font-bold text-[#00ff88] mb-2 font-mono">{stat.value}</p>
              <p className="text-[0.7rem] text-[#5a5a5a] uppercase tracking-[0.1em]">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

// Services Section
const Services = () => {
  const services = [
    {
      number: '01',
      icon: Server,
      title: 'Infrastructure Architecture',
      description: 'Design and implement scalable, resilient infrastructure solutions. From on-premise data centers to hybrid cloud environments, we build the foundation your business needs to grow.',
      tags: ['AWS', 'Azure', 'Kubernetes', 'Terraform'],
      large: true,
    },
    {
      number: '02',
      icon: Cloud,
      title: 'Cloud Migration',
      description: 'Seamlessly transition your legacy systems to modern cloud platforms with minimal downtime and maximum efficiency.',
      tags: ['Migration', 'Refactoring'],
    },
    {
      number: '03',
      icon: Shield,
      title: 'Cybersecurity',
      description: 'Protect your digital assets with enterprise-grade security solutions, penetration testing, and compliance frameworks.',
      tags: ['SOC 2', 'ISO 27001'],
    },
    {
      number: '04',
      icon: Cpu,
      title: 'AI & Machine Learning',
      description: 'Leverage the power of artificial intelligence to automate processes, gain insights, and drive innovation.',
      tags: ['Python', 'TensorFlow'],
    },
    {
      number: '05',
      icon: GitBranch,
      title: 'DevOps & Automation',
      description: 'Streamline your development lifecycle with CI/CD pipelines, infrastructure as code, and automated testing.',
      tags: ['Jenkins', 'GitLab'],
    },
  ];

  return (
    <section id="services" className="py-20 lg:py-32 px-6 lg:px-16 bg-[#0a0b0c]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-5 h-[2px] bg-[#00d4ff]" />
            <span className="text-[0.75rem] text-[#00d4ff] uppercase tracking-[0.15em]">01 // Capabilities</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#e0e0e0]">Our Services</h2>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className={`relative bg-[#111214] border border-[#2a2b2e] p-8 overflow-hidden group ${
                service.large ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : ''
              }`}
            >
              {/* Animated border on hover */}
              <motion.div
                className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#00ff88] to-[#00d4ff]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />

              {/* Service Number */}
              <span className="absolute top-4 right-6 text-5xl font-bold text-[#2a2b2e] opacity-50 font-mono">
                {service.number}
              </span>

              {/* Icon */}
              <div className="mb-6">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-12 h-12 bg-[#1a1b1e] rounded-lg flex items-center justify-center border border-[#2a2b2e] group-hover:border-[#00ff88] transition-colors"
                >
                  <service.icon className="w-6 h-6 text-[#00ff88]" />
                </motion.div>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-[#e0e0e0] mb-4">{service.title}</h3>

              {/* Description */}
              <p className="text-[0.85rem] text-[#8a8a8a] leading-relaxed mb-4">
                {service.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-auto">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[0.7rem] px-3 py-1 bg-[#1a1b1e] border border-[#2a2b2e] text-[#5a5a5a] rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Technologies Section
const Technologies = () => {
  const technologies = [
    { name: 'JavaScript', large: true },
    { name: 'TypeScript' },
    { name: 'Python' },
    { name: 'Go' },
    { name: 'Rust' },
    { name: 'Java' },
    { name: 'React' },
    { name: 'Node.js', large: true },
    { name: 'Docker', tall: true },
    { name: 'Kubernetes', large: true },
    { name: 'AWS' },
    { name: 'Azure' },
    { name: 'GCP' },
    { name: 'PostgreSQL' },
    { name: 'MongoDB' },
    { name: 'Redis' },
    { name: 'GraphQL' },
    { name: 'gRPC' },
    { name: 'Terraform' },
    { name: 'Ansible' },
  ];

  return (
    <section id="technologies" className="py-20 lg:py-32 px-6 lg:px-16 bg-[#111214]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-5 h-[2px] bg-[#00d4ff]" />
            <span className="text-[0.75rem] text-[#00d4ff] uppercase tracking-[0.15em]">02 // Tech Stack</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#e0e0e0]">Technologies We Master</h2>
        </motion.div>

        {/* Tech Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-3 md:grid-cols-6 grid-rows-4 gap-px bg-[#2a2b2e] border border-[#2a2b2e]"
        >
          {technologies.map((tech) => (
            <motion.div
              key={tech.name}
              whileHover={{ backgroundColor: '#1a1b1e', zIndex: 10 }}
              className={`bg-[#0a0b0c] flex items-center justify-center p-4 text-[0.75rem] text-[#8a8a8a] cursor-crosshair transition-colors hover:text-[#00ff88] ${
                tech.large ? 'col-span-2' : ''
              } ${tech.tall ? 'row-span-2' : ''}`}
            >
              <span className="font-mono">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Projects Section
const Projects = () => {
  const projects = [
    {
      year: '2024',
      category: 'FinTech',
      title: 'Quantum Trading Platform',
      description: 'High-frequency trading platform processing 100K+ transactions per second with sub-millisecond latency.',
      tech: ['Rust', 'gRPC', 'Kafka', 'Redis'],
      image: 'https://images.unsplash.com/photo-1551288049-beb04e47672b?w=800',
    },
    {
      year: '2024',
      category: 'Healthcare',
      title: 'MediCore AI Diagnostics',
      description: 'AI-powered medical imaging analysis platform achieving 94% accuracy in early disease detection.',
      tech: ['Python', 'PyTorch', 'FastAPI', 'AWS'],
      image: 'https://images.unsplash.com/photo-1642132455616-5250d64d7e8b?w=800',
    },
    {
      year: '2023',
      category: 'E-Commerce',
      title: 'Sibego Commerce Engine',
      description: 'Headless commerce platform serving 5M+ users with real-time inventory and personalized recommendations.',
      tech: ['Node.js', 'GraphQL', 'PostgreSQL', 'Kubernetes'],
      image: 'https://images.unsplash.com/photo-1661956602146-742c87696308?w=800',
    },
    {
      year: '2023',
      category: 'Enterprise',
      title: 'SecureVault Enterprise',
      description: 'Zero-trust security architecture implementation for Fortune 500 financial institution.',
      tech: ['Go', 'OAuth 2.0', 'Vault', 'OpenPolicyAgent'],
      image: 'https://images.unsplash.com/photo-1639322537228-f710d816c987?w=800',
    },
  ];

  return (
    <section id="projects" className="py-20 lg:py-32 px-6 lg:px-16 bg-[#0a0b0c]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-5 h-[2px] bg-[#00d4ff]" />
            <span className="text-[0.75rem] text-[#00d4ff] uppercase tracking-[0.15em]">03 // Deployments</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#e0e0e0]">Featured Projects</h2>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-[#111214] border border-[#2a2b2e] overflow-hidden group"
            >
              {/* Project Image */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[#111214] to-transparent z-10" />
                <motion.img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                />
              </div>

              {/* Project Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center space-x-3 mb-4 text-[0.75rem] text-[#5a5a5a]">
                  <span className="text-[#00d4ff]">{project.year}</span>
                  <span>•</span>
                  <span>{project.category}</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[#e0e0e0] mb-3">{project.title}</h3>

                {/* Description */}
                <p className="text-[0.85rem] text-[#8a8a8a] mb-4">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[0.7rem] px-2.5 py-1 bg-[rgba(0,255,136,0.1)] border border-[rgba(0,255,136,0.3)] text-[#00ff88] rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Team Section
const Team = () => {
  const team = [
    { name: 'Alex Chen', role: 'CTO / Lead Architect', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200' },
    { name: 'Sarah Mitchell', role: 'VP of Engineering', image: 'https://images.unsplash.com/photo-1494790108377-2484277929a2?w=200' },
    { name: 'Marcus Rodriguez', role: 'Security Lead', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200' },
    { name: 'Emily Watson', role: 'AI/ML Engineer', image: 'https://images.unsplash.com/photo-1580489944761-13a619a816eb?w=200' },
  ];

  return (
    <section id="team" className="py-20 lg:py-32 px-6 lg:px-16 bg-[#111214]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-5 h-[2px] bg-[#00d4ff]" />
            <span className="text-[0.75rem] text-[#00d4ff] uppercase tracking-[0.15em]">04 // Personnel</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#e0e0e0]">Core Team</h2>
        </motion.div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-[#0a0b0c] border border-[#2a2b2e] p-6 text-center group"
            >
              {/* Avatar */}
              <div className="relative w-24 h-24 mx-auto mb-6">
                <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#2a2b2e] group-hover:border-[#00ff88] transition-colors">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <motion.div
                  animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="absolute inset-0 rounded-full bg-[rgba(0,255,136,0.3)] blur-sm"
                />
              </div>

              {/* Name & Role */}
              <h3 className="text-lg font-bold text-[#e0e0e0] mb-1">{member.name}</h3>
              <p className="text-[0.75rem] text-[#00ff88] mb-4">{member.role}</p>

              {/* Social Links */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="flex justify-center space-x-4 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Share2 className="w-4 h-4 text-[#5a5a5a] hover:text-[#00ff88] cursor-pointer transition-colors" aria-hidden />
                <Link2 className="w-4 h-4 text-[#5a5a5a] hover:text-[#00ff88] cursor-pointer transition-colors" aria-hidden />
                <AtSign className="w-4 h-4 text-[#5a5a5a] hover:text-[#00ff88] cursor-pointer transition-colors" aria-hidden />
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');
    setTimeout(() => {
      setFormStatus('success');
      setTimeout(() => setFormStatus('idle'), 2000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 lg:py-32 px-6 lg:px-16 bg-[#0a0b0c]">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-5 h-[2px] bg-[#00d4ff]" />
            <span className="text-[0.75rem] text-[#00d4ff] uppercase tracking-[0.15em]">05 // Interface</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-[#e0e0e0]">Establish Connection</h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Info */}
          <div>
            <h3 className="text-2xl font-bold text-[#e0e0e0] mb-8">Get in touch</h3>

            <div className="space-y-4">
              {[
                { icon: Mail, label: 'Email', value: 'hello@sibego.com' },
                { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
                { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000' },
                { icon: MessageSquare, label: 'Slack', value: '@sibego-hq' },
              ].map((item, index) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 5, borderColor: '#00ff88' }}
                  className="flex items-center space-x-4 p-4 bg-[#111214] border border-[#2a2b2e] rounded-lg cursor-pointer transition-all"
                >
                  <item.icon className="w-5 h-5 text-[#00ff88]" />
                  <span className="text-[0.9rem] text-[#8a8a8a]">{item.value}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="bg-[#111214] p-8 border border-[#2a2b2e] rounded-xl"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-[0.75rem] text-[#5a5a5a] mb-2 uppercase tracking-wider">Identifier</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full p-4 bg-[#0a0b0c] border border-[#2a2b2e] text-[#e0e0e0] font-mono text-sm rounded focus:outline-none focus:border-[#00ff88] focus:ring-2 focus:ring-[#00ff88]/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-[0.75rem] text-[#5a5a5a] mb-2 uppercase tracking-wider">Communication Channel</label>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full p-4 bg-[#0a0b0c] border border-[#2a2b2e] text-[#e0e0e0] font-mono text-sm rounded focus:outline-none focus:border-[#00ff88] focus:ring-2 focus:ring-[#00ff88]/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-[0.75rem] text-[#5a5a5a] mb-2 uppercase tracking-wider">Message Payload</label>
                <textarea
                  rows={4}
                  placeholder="Tell us about your project..."
                  className="w-full p-4 bg-[#0a0b0c] border border-[#2a2b2e] text-[#e0e0e0] font-mono text-sm rounded focus:outline-none focus:border-[#00ff88] focus:ring-2 focus:ring-[#00ff88]/20 transition-all resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={formStatus !== 'idle'}
                className="w-full py-4 bg-[#00ff88] text-[#0a0b0c] font-bold text-sm uppercase tracking-wider rounded flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                {formStatus === 'idle' && (
                  <>
                    <span>Transmit Data</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
                {formStatus === 'submitting' && <span>TRANSMITTING...</span>}
                {formStatus === 'success' && (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    <span>TRANSMISSION COMPLETE</span>
                  </>
                )}
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const footerLinks = {
    Services: ['Infrastructure', 'Cloud Migration', 'Security', 'AI/ML'],
    Company: ['About', 'Careers', 'Blog', 'Contact'],
    Legal: ['Privacy', 'Terms', 'Security'],
  };

  return (
    <footer className="bg-[#111214] border-t border-[#2a2b2e]">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-[#00ff88] rounded-lg flex items-center justify-center">
                <Terminal className="w-5 h-5 text-[#0a0b0c]" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-[#00ff88]">SIBEGO</h2>
                <p className="text-[0.65rem] text-[#5a5a5a] uppercase tracking-[0.15em]">// Engineering & Infra</p>
              </div>
            </div>
            <p className="text-[0.85rem] text-[#8a8a8a] max-w-sm">
              Building the digital infrastructure of tomorrow, today.
            </p>
            <div className="flex space-x-4 mt-6">
              {[
                { icon: Share2, label: 'Social', href: '#' },
                { icon: AtSign, label: 'Updates', href: '#' },
                { icon: Link2, label: 'Connect', href: '#' },
              ].map((social) => (
                <motion.a
                  key={social.label}
                  aria-label={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  href={social.href}
                  className="w-10 h-10 bg-[#1a1b1e] border border-[#2a2b2e] rounded flex items-center justify-center text-[#5a5a5a] hover:text-[#00ff88] hover:border-[#00ff88] transition-all"
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-[0.85rem] text-[#e0e0e0] mb-4 uppercase tracking-wider">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-[0.85rem] text-[#8a8a8a] hover:text-[#00ff88] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-[#2a2b2e] flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[0.8rem] text-[#5a5a5a]">
            © 2024 Sibego. All systems operational.
          </p>
          <div className="flex items-center space-x-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-2 h-2 bg-[#00ff88] rounded-full"
            />
            <span className="text-[0.8rem] text-[#5a5a5a]">System Status: Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Main Component
export function Design6() {
  return (
    <div className="min-h-screen bg-[#0a0b0c] text-[#e0e0e0]">
      <DesignExitBar />
      <GridBackground />
      <CRTEffect />
      <Sidebar />
      <div className="pt-10 lg:ml-64">
        <TerminalHero />
        <StatsBar />
        <Services />
        <Technologies />
        <Projects />
        <Team />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}
