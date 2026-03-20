import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Terminal, Server, Database, Cpu, Globe, Code, Container, Instagram, Github, Mail, FileText, Award, Briefcase, GraduationCap, User, BriefcaseBusiness, FolderOpen, GraduationCap as GradCap, Phone } from 'lucide-react'
import { ThemeProvider, useTheme } from './ThemeContext'
import { ThemeToggle } from './components/ThemeToggle'
import { FloatingCube, FloatingSphere, FloatingPyramid, FloatingRing, ParticleField, GridBackground } from './components/3DOrnaments'

function AppContent() {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const [scrolled, setScrolled] = useState(false)

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#education', label: 'Education' },
    { href: '#contact', label: 'Contact' },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${
      isDark 
        ? 'bg-background text-zinc-100' 
        : 'bg-background-light text-text-primary-light'
    }`}>
      {/* 3D Background Layer */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <GridBackground />
        <ParticleField count={20} />
        
        {/* Floating 3D Ornaments */}
        <FloatingCube className="top-20 right-10 hidden 2xl:block" delay={0} size={60} />
        <FloatingCube className="bottom-40 left-10 hidden 2xl:block" delay={2} size={50} />
        <FloatingSphere className="top-40 left-1/4 hidden xl:block" delay={1} size={80} />
        <FloatingSphere className="bottom-20 right-1/4 hidden xl:block" delay={3} size={60} />
        <FloatingPyramid className="top-1/3 right-1/4 hidden 2xl:block" delay={1.5} size={70} />
        <FloatingRing className="bottom-1/3 left-1/3 hidden 2xl:block" delay={2.5} size={100} />
        
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-primary/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Clean Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? isDark 
            ? 'bg-zinc-950/95 border-slate-800' 
            : 'bg-white/95 border-zinc-200'
          : 'bg-transparent border-transparent'
      } backdrop-blur-md border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14 sm:h-16">
            {/* Simple Logo */}
            <a href="#home" className="flex items-center gap-2">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                <Terminal className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
              </div>
              <span className={`font-mono font-bold text-base sm:text-lg ${
                isDark ? 'text-white' : 'text-zinc-900'
              }`}>ZHAA<span className="text-primary">.MY.ID</span></span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isDark 
                      ? 'text-zinc-400 hover:text-white hover:bg-zinc-800' 
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100'
                  }`}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pt-28 sm:pt-32 pb-12 sm:pb-16 md:pb-20 px-3 sm:px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border mb-4 sm:mb-6 transition-colors duration-300 text-xs sm:text-sm"
              style={{
                backgroundColor: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.15)',
                borderColor: isDark ? 'rgba(245, 158, 11, 0.2)' : 'rgba(245, 158, 11, 0.3)'
              }}
              whileHover={{ scale: 1.05 }}
            >
              <Terminal className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-primary" />
              <span className={`font-mono ${isDark ? 'text-primary' : 'text-text-primary-light'}`}>sudo whoami</span>
            </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-3 sm:mb-4 leading-tight">
              Building <span className="text-primary">Systems</span>, Not Just Code.
            </h1>

            <p className={`text-base sm:text-lg md:text-xl mb-2 ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
              Muhammad Mirza,S.Kom | Fullstack Developer | DevOps Enthusiast
            </p>
            <p className={`text-sm sm:text-base md:text-lg mb-6 sm:mb-8 ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
              Specializing in Laravel, Linux, and Docker. Building robust applications
              and managing infrastructure with precision.
            </p>

            {/* Terminal Element */}
            <motion.div 
              className={`font-mono text-xs sm:text-sm border rounded-lg p-3 sm:p-4 max-w-full transition-colors duration-300 ${
                isDark 
                  ? 'bg-zinc-900 border-slate-800' 
                  : 'bg-white border-border-light shadow-lg'
              }`}
              whileHover={{ scale: 1.02, y: -5 }}
            >
              <div className="flex items-center gap-1.5 sm:gap-2 mb-2">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
              </div>
              <p className={isDark ? 'text-zinc-400' : 'text-text-secondary-light'}>
                <span className="text-primary">$</span> echo "Hello, World!"<br />
                <span className="text-green-400">Hello, World!</span><span className="animate-pulse">_</span>
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3"
          >
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
            Tentang Saya
          </motion.h2>
          <p className={`text-base sm:text-lg md:text-xl mb-3 sm:mb-4 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
            Sarjana Komputer dengan IPK <span className="text-primary font-semibold">3.51</span> yang memiliki spesialisasi dalam pengembangan aplikasi web menggunakan <span className="text-primary">Laravel</span> dan pengelolaan infrastruktur berbasis <span className="text-primary">Linux/Docker</span>.
          </p>
          <p className={`text-base sm:text-lg md:text-xl mb-3 sm:mb-4 leading-relaxed ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
            Berpengalaman membangun sistem absensi <span className="text-primary">enterprise</span> dengan integrasi GPS dan sistem laporan keuangan yang sudah di-deploy secara nyata. Memiliki <span className="text-primary">growth mindset</span> yang kuat dalam mempelajari teknologi baru seperti network tunneling dan server hardening.
          </p>
          <div className="flex flex-wrap gap-2 sm:gap-3 md:gap-4 mt-4 sm:mt-6">
            {[
              { icon: GraduationCap, text: 'S.Kom - IPK 3.51' },
              { icon: Briefcase, text: 'Fullstack Developer' },
              { icon: Award, text: '3+ Sertifikasi' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base ${
                  isDark ? 'bg-zinc-900/50 text-zinc-400' : 'bg-white text-text-secondary-light shadow-md'
                }`}
                whileHover={{ scale: 1.05, y: -3 }}
              >
                <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0" />
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className={`py-12 sm:py-16 md:py-20 px-3 sm:px-4 relative transition-colors duration-300 ${
        isDark ? 'bg-zinc-900/30' : 'bg-zinc-100'
      }`}>
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 md:mb-10 flex items-center gap-2 sm:gap-3"
          >
            <Code className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
            Keahlian Teknis
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
            {[
              {
                title: 'Backend',
                items: ['PHP (Laravel Expert)', 'CodeIgniter 3', 'MySQL', 'Go (Beginner)'],
                delay: 0
              },
              {
                title: 'Frontend & Mobile',
                items: ['Dart (Flutter)', 'Tailwind CSS', 'React (Learning)', 'Node.js'],
                delay: 0.1
              },
              {
                title: 'Infrastructure',
                items: ['Linux (Ubuntu CLI)', 'Docker & Docker Compose', 'Cloudflare Tunnel', 'OpenWrt'],
                delay: 0.2
              },
              {
                title: 'Tools',
                items: ['Git', 'Postman', 'VS Code', 'Android Studio'],
                delay: 0.3
              }
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: skill.delay }}
                className={`rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                  isDark 
                    ? 'bg-zinc-900/50 border border-slate-800 hover:border-primary/50' 
                    : 'bg-white border border-border-light shadow-lg hover:border-primary/50'
                }`}
                whileHover={{ scale: 1.03, y: -5 }}
              >
                <h3 className="text-base sm:text-lg font-bold mb-3 sm:mb-4 text-primary">{skill.title}</h3>
                <ul className={`space-y-1.5 sm:space-y-2 ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
                  {skill.items.map((item, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm sm:text-base">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 md:mb-10 flex items-center gap-2 sm:gap-3"
          >
            <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
            Pengalaman
          </motion.h2>

          <div className="space-y-4 sm:space-y-6 md:space-y-8">
            {[
              {
                title: 'Fullstack Developer — Atlanta Group',
                period: 'Februari 2026 – Maret 2026',
                items: [
                  { label: 'SIP (Sistem Informasi Pegawai):', desc: 'Sistem absensi multi-location dengan GPS Geofencing, validasi foto wajah, dan workflow persetujuan bertingkat' },
                  { label: 'LK (Laporan Keuangan):', desc: 'Aplikasi internal untuk manajemen anggaran dan otomasi laporan audit keuangan' },
                  { label: 'Deployment:', desc: 'Manajemen domain, hosting (Hostinger), dan konfigurasi database' }
                ]
              },
              {
                title: 'Homelab & Infrastructure Project',
                period: 'Maret 2026 – Sekarang',
                items: [
                  { label: '', desc: 'Repurposing hardware bekas (i5 Gen 8 & STB B860H) menjadi Home Server produktif' },
                  { label: '', desc: 'Implementasi Docker untuk isolasi layanan dan Cloudflare Tunnel untuk ekspos aplikasi' },
                  { label: '', desc: 'Konfigurasi STB B860H menjadi Router/Gateway menggunakan OpenWrt' }
                ]
              },
              {
                title: 'Sistem Pendukung Keputusan — Universitas Ubudiyah',
                period: 'Skripsi',
                items: [
                  { label: '', desc: 'Membangun sistem penentuan kelompok sosial menggunakan metode AHP (Analytical Hierarchy Process) berbasis Web (PHP/CI3)' }
                ]
              }
            ].map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`border-l-2 border-primary pl-4 sm:pl-6 transition-colors ${
                  isDark ? '' : 'border-primary'
                }`}
              >
                <h3 className={`text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2 ${isDark ? 'text-zinc-100' : 'text-text-primary-light'}`}>
                  {exp.title}
                </h3>
                <p className="font-mono text-xs sm:text-sm text-primary mb-2 sm:mb-3">{exp.period}</p>
                <ul className="space-y-1.5 sm:space-y-2">
                  {exp.items.map((item, i) => (
                    <li key={i} className={`text-sm sm:text-base ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
                      {item.label && <span className={isDark ? 'text-zinc-300' : 'text-text-primary-light'}>{item.label}</span>}{' '}
                      {item.desc}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 relative">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8 md:mb-10 flex items-center gap-2 sm:gap-3"
          >
            <Code className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
            Featured Projects
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {[
              {
                title: 'SIP Atlanta Group',
                url: 'sip.atlantagroup.id',
                desc: 'Attendance management system with GPS, Face Photo, Multi-location support, and Approval Workflow.',
                tags: ['Laravel', 'MySQL', 'Geofencing'],
                icon: Globe,
                delay: 0
              },
              {
                title: 'Laporan Keuangan (LK)',
                url: 'lk.atlantagroup.id',
                desc: 'Internal Financial Reporting System for corporate auditing and financial management.',
                tags: ['Laravel', 'Financial Logic', 'Audit'],
                icon: Database,
                delay: 0.1
              }
            ].map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: project.delay }}
                className={`group relative rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                  isDark 
                    ? 'bg-zinc-900/50 border border-slate-800 hover:border-primary/50' 
                    : 'bg-white border border-border-light shadow-lg hover:border-primary/50'
                }`}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <div className="absolute top-4 right-4">
                  <project.icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-colors ${
                    isDark ? 'text-zinc-500 group-hover:text-primary' : 'text-text-secondary-light group-hover:text-primary'
                  }`} />
                </div>
                <h3 className="text-lg sm:text-xl font-bold mb-1 sm:mb-2 text-primary pr-8">{project.title}</h3>
                <p className="font-mono text-xs sm:text-sm mb-3 sm:mb-4" style={{ color: isDark ? '#71717a' : '#a1a1aa' }}>{project.url}</p>
                <p className={`mb-3 sm:mb-4 text-sm sm:text-base ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {project.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2.5 sm:px-3 py-1 text-xs sm:text-sm rounded-full transition-colors"
                      style={{
                        backgroundColor: isDark ? 'rgba(245, 158, 11, 0.1)' : 'rgba(245, 158, 11, 0.15)',
                        color: '#f59e0b'
                      }}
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

      {/* Education & Certification Section */}
      <section id="education" className={`py-12 sm:py-16 md:py-20 px-3 sm:px-4 relative transition-colors duration-300 ${
        isDark ? 'bg-zinc-900/30' : 'bg-zinc-100'
      }`}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />
                Pendidikan
              </h2>
              <motion.div 
                className={`rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                  isDark 
                    ? 'bg-zinc-900/50 border border-slate-800' 
                    : 'bg-white border border-border-light shadow-lg'
                }`}
                whileHover={{ scale: 1.02, y: -5 }}
              >
                <h3 className={`text-base sm:text-lg font-bold mb-1 ${isDark ? 'text-zinc-100' : 'text-text-primary-light'}`}>
                  Universitas Ubudiyah Indonesia
                </h3>
                <p className={`text-sm sm:text-base ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>Sarjana Informatika (S.Kom)</p>
                <p className="font-mono text-primary mb-1 sm:mb-2 text-sm sm:text-base">IPK: 3.51</p>
                <p className={`text-xs sm:text-sm ${isDark ? 'text-zinc-500' : 'text-text-secondary-light'}`}>2017 – 2023</p>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h2 className="text-lg sm:text-xl md:text-2xl font-bold mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-primary" />
                Sertifikasi
              </h2>
              <div className="space-y-3 sm:gap-4">
                {[
                  { title: 'BNSP - Pengembangan Web', subtitle: 'Node.js & React', org: 'Badan Nasional Sertifikasi Profesi' },
                  { title: 'Flutter Mobile App Development', subtitle: 'Sanbercode', org: 'Mei 2021' },
                  { title: 'Golang Backend Development', subtitle: 'Sanbercode', org: 'Januari 2024' }
                ].map((cert, index) => (
                  <motion.div
                    key={index}
                    className={`rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                      isDark 
                        ? 'bg-zinc-900/50 border border-slate-800' 
                        : 'bg-white border border-border-light shadow-lg'
                    }`}
                    whileHover={{ scale: 1.02, x: 5 }}
                  >
                    <h3 className={`text-sm sm:text-lg font-bold mb-1 ${isDark ? 'text-zinc-100' : 'text-text-primary-light'}`}>
                      {cert.title}
                    </h3>
                    <p className={`text-xs sm:text-sm mb-1 sm:mb-2 ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>{cert.subtitle}</p>
                    <p className="font-mono text-primary text-xs sm:text-sm">{cert.org}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 md:py-20 px-3 sm:px-4 relative">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xl sm:text-2xl md:text-3xl font-bold mb-3 sm:mb-4 flex items-center justify-center gap-2 sm:gap-3"
          >
            <Mail className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-primary" />
            Hubungi Saya
          </motion.h2>
          <p className={`text-base sm:text-lg mb-8 sm:mb-10 ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>
            Tertarik untuk berkolaborasi atau punya pertanyaan? Jangan ragu untuk menghubungi saya!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-8 sm:mb-10">
            {[
              { 
                href: 'mailto:muhammad.mirza3107@gmail.com',
                icon: Mail,
                title: 'Email',
                value: 'muhammad.mirza3107@gmail.com'
              },
              { 
                href: 'https://github.com/magomedmirza/',
                icon: Github,
                title: 'GitHub',
                value: '@magomedmirza'
              },
              { 
                href: 'https://www.instagram.com/magomed_mirzha/',
                icon: Instagram,
                title: 'Instagram',
                value: '@magomed_mirzha'
              }
            ].map((contact, index) => (
              <motion.a
                key={index}
                href={contact.href}
                target={contact.href.startsWith('http') ? '_blank' : undefined}
                rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`rounded-xl p-4 sm:p-6 transition-all duration-300 ${
                  isDark 
                    ? 'bg-zinc-900/50 border border-slate-800 hover:border-primary/50' 
                    : 'bg-white border border-border-light shadow-lg hover:border-primary/50'
                }`}
                whileHover={{ scale: 1.05, y: -5 }}
              >
                <contact.icon className="w-6 h-7 sm:w-7 sm:h-7 md:w-8 md:h-8 text-primary mx-auto mb-2 sm:mb-3" />
                <h3 className={`font-bold mb-1 text-sm sm:text-base ${isDark ? 'text-zinc-100' : 'text-text-primary-light'}`}>{contact.title}</h3>
                <p className={`text-xs sm:text-sm ${isDark ? 'text-zinc-400' : 'text-text-secondary-light'}`}>{contact.value}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 sm:py-10 px-4 border-t transition-colors duration-300 ${
        isDark ? 'border-slate-800' : 'border-border-light'
      }`}>
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex justify-center gap-4 sm:gap-6 mb-4 sm:mb-6">
            {[
              { href: 'https://github.com/magomedmirza/', icon: Github },
              { href: 'https://www.instagram.com/magomed_mirzha/', icon: Instagram },
              { href: 'mailto:muhammad.mirza3107@gmail.com', icon: Mail }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`transition-all duration-300 ${
                  isDark ? 'text-zinc-400 hover:text-primary' : 'text-text-secondary-light hover:text-primary'
                }`}
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <social.icon className="w-5 h-5 sm:w-6 sm:h-6" />
              </motion.a>
            ))}
          </div>
          <p className={`font-mono text-xs sm:text-sm ${isDark ? 'text-zinc-500' : 'text-text-secondary-light'}`}>
            © 2026 Zhaa | Built with React + Tailwind CSS
          </p>
          <p className={`font-mono text-xs mt-1 sm:mt-2 ${isDark ? 'text-zinc-600' : 'text-text-secondary-light'}`}>
            Self-hosted on Homelab • Powered by Cloudflare Tunnel
          </p>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  )
}

export default App
