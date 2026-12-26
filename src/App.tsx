import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  Mail,
  ExternalLink,
  Cloud,
  Code2,
  Menu,
  X,
  CheckCircle,
  Copy,
  GraduationCap,
  Cpu,
  Wrench
} from 'lucide-react';

/* ==========================================
   REUSABLE COMPONENTS
   ================================          */

// Magnet Component for mouse-following magnetic effect
export const Magnet: React.FC<{
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}> = ({ children, padding = 150, strength = 3, className = '' }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    const { clientX, clientY } = e;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const width = rect.width;
    const height = rect.height;
    const left = rect.left + width / 2;
    const top = rect.top + height / 2;
    const x = clientX - left;
    const y = clientY - top;

    if (Math.abs(x) < width / 2 + padding && Math.abs(y) < height / 2 + padding) {
      setPosition({ x: x / strength, y: y / strength });
    } else {
      setPosition({ x: 0, y: 0 });
    }
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
};

// FadeIn Component
export const FadeIn: React.FC<{
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}> = ({ children, delay = 0, duration = 0.7, x = 0, y = 30, className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ContactButton Component
export const ContactButton: React.FC<{ onClick?: () => void; className?: string; label?: string }> = ({
  onClick,
  className = '',
  label = 'Contact Me'
}) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`relative rounded-full text-white font-medium uppercase tracking-widest px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base cursor-pointer transition-all duration-300 shadow-lg ${className}`}
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
        outline: '2px solid white',
        outlineOffset: '-3px'
      }}
    >
      {label}
    </motion.button>
  );
};

// LiveProjectButton Component
export const LiveProjectButton: React.FC<{ href?: string; onClick?: () => void; label?: string }> = ({
  href,
  onClick,
  label = 'View Details'
}) => {
  return (
    <motion.a
      whileHover={{ scale: 1.03, backgroundColor: 'rgba(215, 226, 234, 0.15)' }}
      whileTap={{ scale: 0.97 }}
      href={href || '#'}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest px-6 py-2.5 sm:px-8 sm:py-3 text-xs sm:text-sm transition-all duration-200"
    >
      <span>{label}</span>
      <ExternalLink size={16} />
    </motion.a>
  );
};

// AnimatedText for About Section
export const AnimatedText: React.FC<{ text: string; className?: string }> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });

  const words = text.split(' ');

  return (
    <p ref={containerRef} className={`flex flex-wrap justify-center ${className}`}>
      {words.map((word, i) => {
        const start = i / words.length;
        const end = start + 1 / words.length;
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);

        return (
          <motion.span key={i} style={{ opacity }} className="mr-[0.3em] inline-block transition-colors">
            {word}
          </motion.span>
        );
      })}
    </p>
  );
};

/* ==========================================
   MAIN APP & SECTIONS
   ================================          */

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('dakshmalviya511@gmail.com');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0C0C0C] text-[#D7E2EA] font-kanit overflow-x-clip selection:bg-[#BBCCD7] selection:text-[#0C0C0C]">

      {/* 1. HERO SECTION */}
      <section className="h-screen w-full flex flex-col justify-between relative overflow-hidden px-6 md:px-10 pt-6 md:pt-8 pb-7 sm:pb-8 md:pb-10">

        {/* Navbar */}
        <FadeIn delay={0} y={-20} className="w-full z-20">
          <nav className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="font-bold uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] text-[#D7E2EA]">
                DAKSH<span className="text-[#BBCCD7]">.DEV</span>
              </span>
            </div>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center gap-8 lg:gap-12">
              {['about', 'skills', 'projects', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-none"
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#D7E2EA] p-2 focus:outline-none z-50 cursor-pointer"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </nav>
        </FadeIn>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-0 left-0 w-full h-screen bg-[#0C0C0C]/95 backdrop-blur-xl z-40 flex flex-col items-center justify-center gap-8 md:hidden"
            >
              {['about', 'skills', 'projects', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="text-[#D7E2EA] font-bold uppercase tracking-widest text-2xl hover:text-[#BBCCD7] transition-colors"
                >
                  {item}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hero Heading: Oversized silver gradient, character overlaps behind it */}
        <div className="w-full z-0 relative mt-4 sm:mt-0 px-4">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-black uppercase tracking-normal sm:tracking-tight leading-none w-full text-[10vw] sm:text-[12vw] md:text-[13.5vw] lg:text-[15vw] text-center">
              HI, I&apos;M DAKSH
            </h1>
          </FadeIn>
        </div>

        {/* Hero Portrait (Centered Absolutely, overlapping heading) */}
        <FadeIn delay={0.6} y={0} className="absolute left-1/2 -translate-x-1/2 z-10 top-1/2 sm:top-[50%] translate-y-0 pointer-events-none sm:animate-none">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{ willChange: "transform" }}
            className="pointer-events-none"
          >
            <Magnet padding={150} strength={3}>
              <div className="w-[260px] sm:w-[340px] md:w-[420px] lg:w-[500px] aspect-square relative flex items-center justify-center transition-all duration-700 ease-out">
                <div className="absolute inset-0 bg-gradient-to-b from-[#BBCCD7]/12 to-transparent rounded-full blur-[100px] -z-10" />
                <img
                  src="/images/Cinematic%20Coder%20Portrait%20with%20Headphones.png"
                  alt="Daksh Malviya 3D Developer Avatar"
                  className="w-full h-full object-contain filter drop-shadow-[0_25px_70px_rgba(187,204,215,0.35)] pointer-events-auto"
                  loading="eager"
                />
              </div>
            </Magnet>
          </motion.div>
        </FadeIn>

        {/* Bottom bar: Intro text left, Contact button right */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 z-20 pb-8 sm:pb-10 md:pb-12 px-4 sm:px-6 md:px-10">
          <FadeIn delay={0.35} y={20}>
            <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-xs sm:text-sm md:text-base max-w-[200px] sm:max-w-[240px] md:max-w-[300px]">
              Computer Science Student | Developer | Cloud &amp; AI Enthusiast
            </p>
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <ContactButton onClick={() => scrollToSection('contact')} label="Contact Me" />
          </FadeIn>
        </div>

      </section>

      {/* 3. ABOUT ME SECTION */}
      <section id="about" className="min-h-screen flex flex-col items-center justify-center relative px-5 sm:px-8 md:px-10 py-28">

        {/* Decorative 3D elements in corners */}
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-0 pointer-events-none">
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="Moon icon" className="w-[100px] sm:w-[140px] md:w-[210px] opacity-70 animate-pulse" />
        </FadeIn>

        <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-0 pointer-events-none">
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="3D object" className="w-[90px] sm:w-[130px] md:w-[180px] opacity-70" />
        </FadeIn>

        <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-0 pointer-events-none">
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="Lego icon" className="w-[100px] sm:w-[140px] md:w-[210px] opacity-70 animate-bounce" />
        </FadeIn>

        <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-0 pointer-events-none">
          <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="3D group" className="w-[110px] sm:w-[150px] md:w-[220px] opacity-70" />
        </FadeIn>

        <div className="max-w-4xl mx-auto text-center z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)]">
              About me
            </h2>
          </FadeIn>

          <div className="max-w-[700px] flex flex-col gap-6">
            <AnimatedText
              text="I am Daksh Malviya, a Computer Science Engineering student at VIT Bhopal University, specializing in Cloud Computing and Automation. I enjoy programming, solving problems through Data Structures and Algorithms, and exploring how software, cloud technologies and automation work together. Currently, I am strengthening my foundations in Python, C++, Java, DSA and core computer science concepts while building practical academic and personal projects. I believe in learning by building, experimenting and continuously improving my technical skills."
              className="text-[#D7E2EA] font-medium leading-relaxed text-[clamp(1rem,2vw,1.35px)] text-lg md:text-2xl"
            />
          </div>

          <div className="pt-4">
            <ContactButton onClick={() => scrollToSection('contact')} label="Get in Touch" />
          </div>
        </div>

      </section>

      {/* 4. SKILLS SECTION (CONVERTED TO DARK THEME) */}
      <section id="skills" className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-10 border-t border-[#D7E2EA]/10">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="hero-heading font-black uppercase text-center text-[clamp(3rem,12vw,160px)] mb-16 sm:mb-20 md:mb-28 leading-none">
              Skills
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {skillsData.map((skillGroup, idx) => (
              <FadeIn key={skillGroup.category} delay={idx * 0.1} className="bg-[#16171D] rounded-3xl p-6 sm:p-8 border border-[#D7E2EA]/15 hover:border-[#BBCCD7]/40 hover:shadow-[0_10px_30px_rgba(187,204,215,0.1)] transition-all duration-300">
                <div className="flex items-center gap-3 mb-6">
                  <div className="p-3 bg-[#0C0C0C] text-[#BBCCD7] rounded-2xl border border-[#D7E2EA]/20">
                    {skillGroup.icon}
                  </div>
                  <h3 className="font-bold uppercase text-lg md:text-xl tracking-wide text-white">
                    {skillGroup.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.skills.map((item) => (
                    <span
                      key={item}
                      className="bg-[#1E2028] text-[#D7E2EA] font-medium text-xs sm:text-sm px-3.5 py-1.5 rounded-full border border-[#D7E2EA]/10 shadow-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHAT I WORK ON SECTION (CONVERTED TO DARK THEME) */}
      <section className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 pb-20 sm:pb-24 md:pb-32 border-t border-[#D7E2EA]/10 pt-16">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <h2 className="hero-heading font-black uppercase text-center text-[clamp(2.5rem,9vw,130px)] mb-16 sm:mb-20 md:mb-28 leading-none">
              What I Work On
            </h2>
          </FadeIn>

          <div className="flex flex-col">
            {servicesData.map((service, i) => (
              <FadeIn key={service.number} delay={i * 0.1}>
                <div className="py-8 sm:py-10 md:py-12 border-b border-[#D7E2EA]/15 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:bg-[#16171D]/40 px-6 rounded-2xl transition-colors">
                  <div className="flex items-baseline gap-6 md:gap-12">
                    <span className="font-black text-[clamp(2.5rem,8vw,120px)] text-[#BBCCD7] opacity-80 leading-none">
                      {service.number}
                    </span>
                    <h3 className="font-medium uppercase text-[clamp(1.1rem,2.2vw,2.1rem)] text-white">
                      {service.title}
                    </h3>
                  </div>
                  <p className="font-light leading-relaxed max-w-xl text-[clamp(0.85rem,1.6vw,1.15rem)] text-[#D7E2EA]/70">
                    {service.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PROJECTS SECTION */}
      <section id="projects" className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 sm:pt-24 md:pt-32 pb-32 relative z-10 px-5 sm:px-8 md:px-10">
        <div className="max-w-6xl mx-auto mb-16 sm:mb-20 text-center">
          <FadeIn>
            <h2 className="hero-heading font-black uppercase text-[clamp(3rem,12vw,160px)] leading-none">
              Projects
            </h2>
          </FadeIn>
          <p className="text-[#D7E2EA]/70 mt-4 text-sm sm:text-base uppercase tracking-widest">
            Real Student Projects &amp; Development Journey
          </p>
        </div>

        {/* Sticky Stacking Project Cards */}
        <div className="flex flex-col gap-12 max-w-6xl mx-auto">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} totalCards={projectsData.length} />
          ))}
        </div>
      </section>

      {/* 7. EDUCATION SECTION */}
      <section id="education" className="bg-[#0C0C0C] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 border-t border-[#D7E2EA]/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="text-xs uppercase tracking-[0.3em] text-[#646973] font-semibold">Academic Background</span>
              <h2 className="hero-heading font-black uppercase text-[clamp(2.5rem,10vw,120px)] mt-4 leading-none">
                Education
              </h2>
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="bg-[#16171D] rounded-3xl p-8 sm:p-10 border border-[#D7E2EA]/15 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#BBCCD7]/5 rounded-full blur-3xl pointer-events-none" />
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <span className="inline-block bg-[#BBCCD7]/10 text-[#BBCCD7] text-xs font-semibold uppercase tracking-widest px-3.5 py-1.5 rounded-full mb-3">
                  2025 — 2029 (Expected)
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white uppercase">
                  VIT Bhopal University
                </h3>
              </div>
              <div className="flex items-center gap-2 text-[#BBCCD7]">
                <GraduationCap size={28} />
                <span className="font-medium text-sm sm:text-base uppercase">B.Tech CSE</span>
              </div>
            </div>

            <div className="border-t border-[#D7E2EA]/10 pt-6 mt-6">
              <h4 className="text-lg font-medium text-white mb-2 uppercase tracking-wide">
                Specialization in Cloud Computing and Automation
              </h4>
              <p className="text-[#D7E2EA]/70 font-light text-sm sm:text-base leading-relaxed mb-6">
                Building robust academic foundations in core computer science, distributed systems, and modern software engineering practices.
              </p>

              <div className="mt-4">
                <span className="text-xs uppercase tracking-wider text-[#BBCCD7] font-semibold block mb-3">Academic Learning Areas:</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Programming Fundamentals",
                    "Data Structures and Algorithms",
                    "Object-Oriented Programming",
                    "Database Management Systems",
                    "Operating Systems",
                    "Computer Networks",
                    "Cloud Computing",
                    "Machine Learning"
                  ].map((area) => (
                    <span
                      key={area}
                      className="bg-[#0C0C0C] text-[#D7E2EA] font-medium text-xs sm:text-sm px-3.5 py-1.5 rounded-full border border-[#D7E2EA]/20"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 8. CONTACT SECTION */}
      <section id="contact" className="bg-[#121318] text-[#D7E2EA] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 border-t border-[#D7E2EA]/10">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <span className="text-xs uppercase tracking-[0.3em] text-[#646973] font-semibold">Get In Touch</span>
            <h2 className="hero-heading font-black uppercase text-[clamp(3rem,11vw,140px)] mt-4 mb-8 leading-none">
              Let&apos;s Connect
            </h2>
            <p className="text-[#D7E2EA]/80 text-base sm:text-lg max-w-2xl mx-auto mb-12 font-light leading-relaxed">
              I am always open to discussing cloud automation projects, software development, research collaborations, or new tech opportunities.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyEmail}
              className="flex items-center gap-3 bg-[#1E2028] border border-[#D7E2EA]/20 px-8 py-4 rounded-full text-[#D7E2EA] font-medium text-sm sm:text-base hover:border-[#BBCCD7] transition-colors cursor-pointer"
            >
              <Mail size={20} className="text-[#BBCCD7]" />
              <span>dakshmalviya511@gmail.com</span>
              {copiedEmail ? <CheckCircle size={18} className="text-green-400 ml-2" /> : <Copy size={18} className="ml-2 opacity-60" />}
            </motion.button>

            <div className="flex items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(187,204,215,0.2)' }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com/DakshMalviya000"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#1E2028] border border-[#D7E2EA]/20 rounded-full text-[#D7E2EA] hover:text-white transition-colors flex items-center justify-center"
                aria-label="GitHub Profile"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </motion.a>

              {/* LinkedIn Placeholder */}
              <motion.a
                whileHover={{ scale: 1.1, backgroundColor: 'rgba(187,204,215,0.2)' }}
                whileTap={{ scale: 0.9 }}
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 bg-[#1E2028] border border-[#D7E2EA]/20 rounded-full text-[#D7E2EA] hover:text-white transition-colors flex items-center justify-center"
                aria-label="LinkedIn Profile (Configurable)"
                title="LinkedIn Profile (Link to be provided)"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </motion.a>
            </div>
          </FadeIn>

          <div className="mt-20 pt-8 border-t border-[#D7E2EA]/10 text-xs text-[#646973] uppercase tracking-wider flex flex-col sm:flex-row items-center justify-between gap-4">
            <p>&copy; {new Date().getFullYear()} Daksh Malviya. All rights reserved.</p>
            <p>VIT Bhopal University — B.Tech CSE</p>
          </div>
        </div>
      </section>

    </div>
  );
}

/* ==========================================
   SUB-COMPONENTS & DATA
   ================================          */

// Sticky Stacking Project Card
function ProjectCard({ project, index, totalCards }: { project: any; index: number; totalCards: number }) {
  const LeftMockup = mockupMap[project.id]?.Left;
  const RightMockup = mockupMap[project.id]?.Right;
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start']
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div ref={cardRef} className="sticky top-24 md:top-32 h-[88vh] sm:h-[85vh] flex items-center">
      <motion.div
        style={{ scale }}
        className="w-full h-full rounded-[30px] sm:rounded-[40px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between overflow-y-auto shadow-2xl"
      >
        {/* Top row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D7E2EA]/10 pb-5">
          <div className="flex items-baseline gap-4 sm:gap-8">
            <span className="font-black text-3xl sm:text-5xl md:text-6xl text-[#BBCCD7]">
              {project.number}
            </span>
            <div>
              <span className="text-xs uppercase tracking-widest text-[#646973] font-medium block">
                {project.category}
              </span>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold uppercase text-white">
                {project.name}
              </h3>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`text-xs uppercase tracking-wider px-3 py-1 rounded-full font-medium ${
              project.status.includes('PLANNED') ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' :
              project.status.includes('Academic') ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' :
              'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
            }`}>
              {project.status}
            </span>
            <LiveProjectButton href={project.liveUrl} label={project.status.includes('PLANNED') ? 'View Concept' : 'View Project'} />
          </div>
        </div>

        {/* Project Description & Tech Stack */}
        <div className="my-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-center flex-grow">
          <div className="md:col-span-6 flex flex-col justify-center gap-4">
            <p className="text-[#D7E2EA]/80 font-light text-sm sm:text-base md:text-lg leading-relaxed">
              {project.description}
            </p>

            {project.technologies && (
              <div>
                <span className="text-xs uppercase tracking-wider text-[#646973] font-semibold block mb-2">Technologies:</span>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech: string) => (
                    <span
                      key={tech}
                      className="bg-[#1E2028] text-[#BBCCD7] font-medium text-xs px-3 py-1 rounded-full border border-[#D7E2EA]/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right column: Image preview grid with dedicated technical UI graphics (SVG mockups) */}
          <div className="md:col-span-6 grid grid-cols-2 gap-3 h-[220px] sm:h-[280px]">
            <div className="rounded-2xl overflow-hidden bg-[#16171D] h-full border border-[#D7E2EA]/10 relative group">
              <LeftMockup className="w-full h-full object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-[10px] uppercase tracking-wider text-[#BBCCD7] font-medium">Interface Visual</span>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-[#16171D] h-full border border-[#D7E2EA]/10 relative group">
              <RightMockup className="w-full h-full object-cover opacity-90 group-hover:scale-[1.02] transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C0C]/80 via-transparent to-transparent flex items-end p-3">
                <span className="text-[10px] uppercase tracking-wider text-[#BBCCD7] font-medium">System Architecture</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Data definitions updated for Daksh Malviya
const skillsData = [
  {
    category: "Programming",
    icon: <Code2 size={24} />,
    skills: ["Python", "C++", "Java", "JavaScript"]
  },
  {
    category: "DSA & Computer Science",
    icon: <Cpu size={24} />,
    skills: ["Data Structures", "Algorithms", "Object-Oriented Programming", "Problem Solving", "Operating Systems", "Database Management Systems"]
  },
  {
    category: "Development & Tools",
    icon: <Wrench size={24} />,
    skills: ["Git & GitHub", "VS Code", "Node.js", "React", "MongoDB", "REST APIs"]
  },
  {
    category: "Cloud & Automation",
    icon: <Cloud size={24} />,
    skills: ["Cloud Computing", "AWS Fundamentals", "Linux", "Bash Scripting", "Docker Fundamentals", "CI/CD Concepts", "Process Automation"]
  }
];

const servicesData = [
  {
    number: "01",
    title: "Cloud Architecture",
    description: "Understanding and designing scalable cloud environments, infrastructure and deployment architectures."
  },
  {
    number: "02",
    title: "Automation & DevOps",
    description: "Exploring CI/CD workflows, Docker, Linux, scripting and automated deployment processes."
  },
  {
    number: "03",
    title: "System Integration",
    description: "Connecting applications, services, APIs and infrastructure components."
  },
  {
    number: "04",
    title: "Programming & Problem Solving",
    description: "Writing Python, C++ and Java programs, practising DSA and solving computational problems."
  },
  {
    number: "05",
    title: "Software Development",
    description: "Building practical web applications, backend services and developer-focused tools."
  }
];

// Custom SVG Dashboard Mockups — Dark theme, cyan/blue/purple accents

// AlgoVision: DSA Visualizer Interface
const AlgoVisionMockup1 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">ALGOVISION — DSA VISUALIZER</text>
    <g transform="translate(20, 80)">
      {[4, 7, 2, 9, 5, 3, 8, 6, 1].map((h, i) => {
        const color = i % 2 === 0 ? "#BBCCD7" : "#00D4FF";
        return (
          <rect key={i} x={i * 42} y={260 - h * 20} width="32" height={h * 20} fill={color} />
        );
      })}
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">Sorting algorithm bars visualization</text>
  </svg>
);

const AlgoVisionMockup2 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">DATA STRUCTURES — BINARY TREE</text>
    <g transform="translate(200, 100)">
      <circle cx="0" cy="0" r="18" fill="#16171D" stroke="#00D4FF" strokeWidth="2" />
      <text x="0" y="4" fill="#00D4FF" fontSize="10" textAnchor="middle">8</text>
      <line x1="0" y1="18" x2="-45" y2="60" stroke="#D7E2EA/30" strokeWidth="2" />
      <line x1="0" y1="18" x2="45" y2="60" stroke="#D7E2EA/30" strokeWidth="2" />
      <circle cx="-45" cy="60" r="16" fill="#16171D" stroke="#BBCCD7/50" strokeWidth="2" />
      <text x="-45" y="64" fill="#BBCCD7" fontSize="10" textAnchor="middle">3</text>
      <circle cx="45" cy="60" r="16" fill="#16171D" stroke="#BBCCD7/50" strokeWidth="2" />
      <text x="45" y="64" fill="#BBCCD7" fontSize="10" textAnchor="middle">14</text>
      <line x1="-45" y1="76" x2="-65" y2="110" stroke="#D7E2EA/30" strokeWidth="2" />
      <line x1="-45" y1="76" x2="-25" y2="110" stroke="#D7E2EA/30" strokeWidth="2" />
      <circle cx="-65" cy="110" r="14" fill="#16171D" stroke="#646973/50" strokeWidth="2" />
      <text x="-65" y="114" fill="#646973" fontSize="9" textAnchor="middle">1</text>
      <circle cx="-25" cy="110" r="14" fill="#16171D" stroke="#646973/50" strokeWidth="2" />
      <text x="-25" y="114" fill="#646973" fontSize="9" textAnchor="middle">6</text>
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">Binary tree structure visualization</text>
  </svg>
);

// CloudPulse: Cloud Monitoring Dashboard
const CloudPulseMockup1 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">CLOUDPULSE — INFRASTRUCTURE MONITOR</text>
    <g transform="translate(20, 80)">
      <rect x="0" y="0" width="160" height="120" fill="#16171D" stroke="#D7E2EA/15" rx="8" />
      <text x="15" y="25" fill="#00D4FF" fontSize="10" fontWeight="bold">SERVER-01</text>
      <rect x="15" y="40" width="130" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="40" width="95" height="8" fill="#00D4FF" rx="4" />
      <text x="15" y="55" fill="#646973" fontSize="9">CPU Usage</text>
      <rect x="15" y="70" width="130" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="70" width="70" height="8" fill="#BBCCD7" rx="4" />
      <text x="15" y="85" fill="#646973" fontSize="9">Memory Usage</text>
      <rect x="15" y="100" width="130" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="100" width="110" height="8" fill="#00FF88" rx="4" />
      <text x="15" y="115" fill="#646973" fontSize="9">Uptime</text>
    </g>
    <g transform="translate(220, 80)">
      <rect x="0" y="0" width="160" height="120" fill="#16171D" stroke="#D7E2EA/15" rx="8" />
      <text x="15" y="25" fill="#00D4FF" fontSize="10" fontWeight="bold">SERVER-02</text>
      <rect x="15" y="40" width="130" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="40" width="40" height="8" fill="#FF6B6B" rx="4" />
      <text x="15" y="55" fill="#646973" fontSize="9">CPU Usage</text>
      <rect x="15" y="70" width="130" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="70" width="85" height="8" fill="#BBCCD7" rx="4" />
      <text x="15" y="85" fill="#646973" fontSize="9">Memory Usage</text>
      <rect x="15" y="100" width="130" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="100" width="95" height="8" fill="#00FF88" rx="4" />
      <text x="15" y="115" fill="#646973" fontSize="9">Uptime</text>
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">Server health monitoring dashboard</text>
  </svg>
);

const CloudPulseMockup2 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">RESOURCE UTILIZATION — NETWORK TRAFFIC</text>
    <g transform="translate(20, 70)">
      <path d="M20,180 Q80,120 150,160 T280,100" fill="none" stroke="#00D4FF" strokeWidth="2" />
      <circle cx="20" cy="180" r="3" fill="#00D4FF" />
      <circle cx="150" cy="160" r="3" fill="#00D4FF" />
      <circle cx="280" cy="100" r="3" fill="#00D4FF" />
      <text x="285" y="105" fill="#646973" fontSize="10">98.5%</text>
    </g>
    <g transform="translate(20, 200)">
      <rect x="0" y="0" width="170" height="80" fill="#16171D" stroke="#D7E2EA/15" rx="8" />
      <text x="15" y="25" fill="#BBCCD7" fontSize="11">Network Traffic</text>
      <text x="15" y="50" fill="#00D4FF" fontSize="16" fontWeight="bold">2.4 TB/s</text>
      <text x="15" y="70" fill="#646973" fontSize="9">▲ 12% vs last hour</text>
    </g>
    <g transform="translate(210, 200)">
      <rect x="0" y="0" width="170" height="80" fill="#16171D" stroke="#D7E2EA/15" rx="8" />
      <text x="15" y="25" fill="#BBCCD7" fontSize="11">Cloud Architecture</text>
      <text x="15" y="50" fill="#00FF88" fontSize="11" fontWeight="bold">All systems operational</text>
      <text x="15" y="70" fill="#646973" fontSize="9">12 nodes • 3 regions</text>
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">Cloud analytics and uptime monitoring</text>
  </svg>
);

// Student Career Tracker Dashboard
const CareerTrackerMockup1 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">STUDENT CAREER TRACKER — DASHBOARD</text>
    <g transform="translate(20, 80)">
      <rect x="0" y="0" width="170" height="100" fill="#16171D" stroke="#D7E2EA/15" rx="8" />
      <text x="15" y="20" fill="#00D4FF" fontSize="10" fontWeight="bold">APPLIED</text>
      <rect x="15" y="35" width="140" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="35" width="95" height="8" fill="#00FF88" rx="4" />
      <text x="15" y="55" fill="#646973" fontSize="9">Progress: 65%</text>
      <rect x="15" y="70" width="140" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="70" width="50" height="8" fill="#BBCCD7" rx="4" />
      <text x="15" y="90" fill="#646973" fontSize="9">Interview Stage</text>
    </g>
    <g transform="translate(210, 80)">
      <rect x="0" y="0" width="170" height="100" fill="#16171D" stroke="#D7E2EA/15" rx="8" />
      <text x="15" y="20" fill="#FF6B6B" fontSize="10" fontWeight="bold">PENDING</text>
      <rect x="15" y="35" width="140" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="35" width="60" height="8" fill="#FFD93D" rx="4" />
      <text x="15" y="55" fill="#646973" fontSize="9">Progress: 30%</text>
      <rect x="15" y="70" width="140" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="70" width="20" height="8" fill="#646973" rx="4" />
      <text x="15" y="90" fill="#646973" fontSize="9">Screening</text>
    </g>
    <g transform="translate(20, 200)">
      <text x="0" y="15" fill="#BBCCD7" fontSize="11">Skills Progress</text>
      <rect x="0" y="25" width="160" height="8" fill="#1E2028" rx="4" />
      <rect x="0" y="25" width="120" height="8" fill="#00D4FF" rx="4" />
      <text x="0" y="42" fill="#646973" fontSize="9">React • 75%</text>
      <rect x="0" y="52" width="160" height="8" fill="#1E2028" rx="4" />
      <rect x="0" y="52" width="85" height="8" fill="#00FF88" rx="4" />
      <text x="0" y="69" fill="#646973" fontSize="9">Python • 60%</text>
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">Job application tracking & placement prep</text>
  </svg>
);

const CareerTrackerMockup2 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">CAREER MILESTONES & ANALYTICS</text>
    <g transform="translate(20, 80)">
      <line x1="20" y1="20" x2="20" y2="180" stroke="#D7E2EA/30" strokeWidth="2" />
      <circle cx="20" cy="30" r="5" fill="#00D4FF" />
      <text x="30" y="35" fill="#BBCCD7" fontSize="10">Resume Complete</text>
      <circle cx="20" cy="90" r="5" fill="#00FF88" />
      <text x="30" y="95" fill="#BBCCD7" fontSize="10">3 Applications</text>
      <circle cx="20" cy="150" r="5" fill="#FFD93D" />
      <text x="30" y="155" fill="#BBCCD7" fontSize="10">1 Interview</text>
    </g>
    <g transform="translate(220, 100)">
      <circle cx="80" cy="80" r="60" fill="none" stroke="#1E2028" strokeWidth="12" />
      <circle cx="80" cy="80" r="60" fill="none" stroke="#00D4FF" strokeWidth="12" strokeDasharray="188 188" strokeDashoffset="47" />
      <text x="80" y="84" fill="#00D4FF" fontSize="14" fontWeight="bold" textAnchor="middle">75%</text>
      <text x="80" y="100" fill="#646973" fontSize="10" textAnchor="middle">Skills Match</text>
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">Career milestones & placement analytics</text>
  </svg>
);

// AI Career Recommendation Engine
const AIRecommendationMockup1 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">AI CAREER RECOMMENDATION ENGINE</text>
    <g transform="translate(20, 80)">
      <rect x="0" y="0" width="170" height="120" fill="#16171D" stroke="#00D4FF/40" rx="8" />
      <text x="15" y="25" fill="#00D4FF" fontSize="10" fontWeight="bold">RECOMMENDED</text>
      <text x="15" y="45" fill="#BBCCD7" fontSize="11">Cloud Architect</text>
      <text x="15" y="62" fill="#646973" fontSize="9">Match: 92%</text>
      <rect x="15" y="72" width="140" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="72" width="129" height="8" fill="#00D4FF" rx="4" />
      <text x="15" y="95" fill="#646973" fontSize="9">AWS • Python • Linux</text>
      <text x="15" y="110" fill="#646973" fontSize="9">Remote • $95k-$130k</text>
    </g>
    <g transform="translate(210, 80)">
      <rect x="0" y="0" width="170" height="120" fill="#16171D" stroke="#D7E2EA/15" rx="8" />
      <text x="15" y="25" fill="#646973" fontSize="10">SUGGESTED</text>
      <text x="15" y="45" fill="#BBCCD7" fontSize="11">DevOps Engineer</text>
      <text x="15" y="62" fill="#646973" fontSize="9">Match: 78%</text>
      <rect x="15" y="72" width="140" height="8" fill="#1E2028" rx="4" />
      <rect x="15" y="72" width="109" height="8" fill="#BBCCD7/50" rx="4" />
      <text x="15" y="95" fill="#646973" fontSize="9">Docker • CI/CD</text>
      <text x="15" y="110" fill="#646973" fontSize="9">On-site • $85k-$110k</text>
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">AI-powered career matching interface</text>
  </svg>
);

const AIRecommendationMockup2 = () => (
  <svg viewBox="0 0 400 300" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <rect width="400" height="300" fill="#0C0C0C" />
    <rect x="20" y="20" width="360" height="40" fill="#16171D" stroke="#D7E2EA/20" rx="8" />
    <text x="30" y="45" fill="#BBCCD7" fontSize="12" fontFamily="monospace">SKILLS MATCHING & CAREER PATHWAYS</text>
    <g transform="translate(20, 80)">
      <text x="0" y="0" fill="#BBCCD7" fontSize="11">Skill Match Analysis</text>
      <rect x="0" y="15" width="180" height="10" fill="#1E2028" rx="5" />
      <rect x="0" y="15" width="165" height="10" fill="#00D4FF" rx="5" />
      <text x="0" y="32" fill="#646973" fontSize="9">Python</text>
      <rect x="0" y="42" width="180" height="10" fill="#1E2028" rx="5" />
      <rect x="0" y="42" width="140" height="10" fill="#00FF88" rx="5" />
      <text x="0" y="59" fill="#646973" fontSize="9">Cloud Computing</text>
      <rect x="0" y="69" width="180" height="10" fill="#1E2028" rx="5" />
      <rect x="0" y="69" width="95" height="10" fill="#BBCCD7" rx="5" />
      <text x="0" y="86" fill="#646973" fontSize="9">DSA & Algorithms</text>
    </g>
    <g transform="translate(220, 80)">
      <text x="0" y="0" fill="#BBCCD7" fontSize="11">Career Pathway</text>
      <rect x="0" y="15" width="160" height="30" fill="#16171D" stroke="#D7E2EA/20" rx="6" />
      <text x="10" y="32" fill="#00D4FF" fontSize="10">Entry → Cloud Engineer</text>
      <text x="10" y="47" fill="#646973" fontSize="9">18 months</text>
      <rect x="0" y="60" width="160" height="30" fill="#16171D" stroke="#D7E2EA/20" rx="6" />
      <text x="10" y="77" fill="#00FF88" fontSize="10">→ DevOps Specialist</text>
      <text x="10" y="92" fill="#646973" fontSize="9">24 months</text>
    </g>
    <text x="20" y="290" fill="#646973" fontSize="10">Skills matching & career pathway analytics</text>
  </svg>
);

// Mockup map: each project ID maps to its two dedicated SVG dashboard mockups
const mockupMap: Record<string, { Left: React.ComponentType<{ className?: string }>; Right: React.ComponentType<{ className?: string }> }> = {
  "proj-1": { Left: AlgoVisionMockup1, Right: AlgoVisionMockup2 },
  "proj-2": { Left: CloudPulseMockup1, Right: CloudPulseMockup2 },
  "proj-3": { Left: CareerTrackerMockup1, Right: CareerTrackerMockup2 },
  "proj-4": { Left: AIRecommendationMockup1, Right: AIRecommendationMockup2 },
};

const projectsData = [
  {
    id: "proj-1",
    number: "01",
    category: "Data Structures & Algorithms",
    name: "AlgoVision",
    liveUrl: "https://github.com/DakshMalviya000",
    status: "PLANNED",
    description: "An interactive algorithm visualization platform designed to make Data Structures and Algorithms easier to understand through real-time visual demonstrations. Explore sorting algorithms, searching techniques, linked lists, stacks, queues, trees and graph algorithms through interactive animations and step-by-step execution.",
    technologies: ["C++", "JavaScript", "React", "HTML", "CSS"],
    images: []
  },
  {
    id: "proj-2",
    number: "02",
    category: "Cloud Computing & DevOps",
    name: "CloudPulse",
    liveUrl: "https://github.com/DakshMalviya000",
    status: "PLANNED",
    description: "A cloud monitoring dashboard concept designed to provide visibility into infrastructure health, resource utilization and system performance. The platform aims to monitor server metrics, visualize resource usage, track uptime and present infrastructure information through a clean interactive dashboard.",
    technologies: ["Cloud Computing", "Linux", "Dashboard UI", "Monitoring Concepts"],
    images: []
  },
  {
    id: "proj-3",
    number: "03",
    category: "Web Development / Career Technology",
    name: "Student Career Tracker",
    liveUrl: "https://github.com/DakshMalviya000",
    status: "Planned / In Development",
    description: "A personal project concept designed to help students organize career goals, monitor skills, track applications and manage placement preparation.",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
    images: []
  },
  {
    id: "proj-4",
    number: "04",
    category: "Artificial Intelligence",
    name: "AI Career Recommendation Engine",
    liveUrl: "https://github.com/DakshMalviya000",
    status: "Planned Project",
    description: "A proposed intelligent career recommendation system exploring how student skills and interests could be matched with relevant career paths.",
    technologies: ["Python", "Machine Learning", "NLP Concepts"],
    images: []
  }
];
