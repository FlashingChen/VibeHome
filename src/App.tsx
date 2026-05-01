import Lenis from "lenis";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useEffect, useRef } from "react";
import { Github, Play, Mail, MapPin, ArrowDown, Trophy, Medal, Star } from "lucide-react";
import siteConfig from "../site.config.json";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  star: Star,
  trophy: Trophy,
  medal: Medal,
};

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.05,
      duration: 1.5,
      smoothWheel: true,
    });
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  // Set page title from config
  useEffect(() => {
    document.title = siteConfig.site.pageTitle;
  }, []);

  return (
    <div className="relative bg-[#050505] text-white selection:bg-cyan-500/30 font-sans">
      <div className="atmosphere fixed inset-0 z-0"></div>
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="blob bg-purple-600/40 w-[600px] h-[600px] rounded-full -top-[20%] -left-[10%]"></div>
        <div className="blob bg-cyan-500/40 w-[800px] h-[800px] rounded-full -bottom-[20%] -right-[10%]" style={{ animationDelay: '-10s', animationDuration: '25s' }}></div>
      </div>
      
      <CinematicIntro />
      <ProjectsParallax />
      <HonorsSection />
      <Milestones />
      <Footer />
    </div>
  );
}

function CinematicIntro() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"]
  });

  const smoothP = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });

  const avatarY = useTransform(smoothP, [0, 1], ["0vh", "-80vh"]);
  const avatarScale = useTransform(smoothP, [0, 1], [1, 0.4]);
  const avatarOpacity = useTransform(smoothP, [0.8, 1], [1, 0]);

  const heroY = useTransform(smoothP, [0, 1], ["0vh", "30vh"]);
  const heroOpacity = useTransform(smoothP, [0, 0.35], [1, 0]);
  const heroScale = useTransform(smoothP, [0, 1], [1, 0.8]);

  const vpOpacity = useTransform(smoothP, [0.15, 0.5, 0.9, 1], [0, 1, 1, 0]);
  const vpY = useTransform(smoothP, [0.15, 0.5, 0.9, 1], ["20vh", "0vh", "0vh", "-20vh"]);
  const vpScale = useTransform(smoothP, [0.15, 0.5], [0.8, 1]);

  const profile = siteConfig.profile;

  return (
    <section ref={ref} className="relative h-[250vh] z-10 w-full">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        
        {/* Avatar */}
        <motion.div 
          style={{ y: avatarY, scale: avatarScale, opacity: avatarOpacity, x: "-50%" }}
          className="absolute left-1/2 top-[15vh] z-30 pointer-events-auto origin-center"
        >
          <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-[3px] border-cyan-400 shadow-[0_0_80px_rgba(0,240,255,0.4)] relative">
            <img 
              src={profile.avatar} 
              alt={profile.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.currentTarget.src = profile.fallbackAvatar; }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-400/20 to-transparent"></div>
          </div>
        </motion.div>

        {/* Hero Section */}
        <motion.div 
           style={{ y: heroY, opacity: heroOpacity, scale: heroScale, x: "-50%" }}
           className="absolute left-1/2 top-[48vh] md:top-[50vh] z-20 flex flex-col items-center w-full px-4 pointer-events-none"
        >
           <h1 className="text-5xl md:text-[8rem] font-serif font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-cyan-50 to-cyan-400 drop-shadow-[0_0_30px_rgba(0,240,255,0.6)] leading-none text-center">
             {profile.name}
           </h1>
           <div className="mt-8 flex flex-row flex-wrap justify-center gap-2 md:gap-6 text-white uppercase tracking-widest font-bold text-sm md:text-xl drop-shadow-lg">
              {profile.tags.map((tag, i) => (
                <span key={i}>
                  {i > 0 && <span className="text-cyan-400 font-black">/</span>}
                  {" "}{tag}
                  {" "}
                </span>
              ))}
           </div>
        </motion.div>

        {/* Viewpoint Section */}
        <motion.div 
           style={{ y: vpY, opacity: vpOpacity, scale: vpScale, x: "-50%" }}
           className="absolute left-1/2 top-[35vh] md:top-[30vh] z-20 w-full max-w-5xl px-6 text-center pointer-events-none"
        >
          <div className="flex items-center gap-4 mb-8 justify-center opacity-40">
            <span className="font-mono text-cyan-400">01</span>
            <div className="h-[1px] w-12 bg-white"></div>
            <h3 className="text-xs font-mono tracking-widest uppercase">核心思路</h3>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-[4rem] font-serif leading-tight text-white drop-shadow-xl text-center">
            <span dangerouslySetInnerHTML={{ __html: profile.viewpoint.quote }} />
          </h2>
          <div className="mt-12 md:mt-16 max-w-3xl mx-auto space-y-6">
            {profile.viewpoint.paragraphs.map((p, i) => (
              <p key={i} className={`md:text-xl font-medium leading-relaxed drop-shadow-md ${i === 0 ? 'text-gray-200' : 'text-gray-400 font-light'}`}>
                {p}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div style={{ opacity: heroOpacity, x: "-50%" }} className="absolute left-1/2 bottom-8 flex flex-col items-center z-20">
          <span className="text-xs font-mono uppercase tracking-[0.3em] text-white">Scroll</span>
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }} className="mt-4">
             <ArrowDown className="w-5 h-5 text-cyan-400"/>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}

function ProjectsParallax() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  const mdLeftY = useTransform(smoothProgress, [0, 1], ["5%", "-15%"]);
  const mdRightY = useTransform(smoothProgress, [0, 1], ["20%", "-25%"]);
  
  const projects = siteConfig.projects;

  return (
    <section ref={containerRef} className="py-32 px-6 relative z-20">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}
          className="mb-24 relative"
        >
          <h2 className="text-[12vw] leading-[0.8] font-bold font-serif text-white opacity-5 tracking-tighter absolute -top-10 -left-4 pointer-events-none whitespace-nowrap">
            PROJECTS
          </h2>
          <div className="flex items-center gap-6 mb-4 relative z-10 pt-8 pl-4">
            <span className="font-mono text-cyan-400">02</span>
            <div className="h-[1px] w-24 bg-white/40"></div>
            <h3 className="text-sm font-mono tracking-widest uppercase text-gray-300">系列作品</h3>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-start">
          <motion.div className="flex flex-col gap-8 md:gap-12" style={{ y: mdLeftY }}>
            {projects.filter((_, i) => i % 2 === 0).map((p, i) => (
              <ProjectBlock key={i} project={p} />
            ))}
          </motion.div>
          <motion.div className="flex flex-col gap-8 md:gap-12 md:mt-32" style={{ y: mdRightY }}>
            {projects.filter((_, i) => i % 2 !== 0).map((p, i) => (
              <ProjectBlock key={i} project={p} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ProjectBlock({ project, ...props }: { project: any; [key: string]: any }) {
  return (
    <a href={project.link} target="_blank" rel="noreferrer" className="group block w-full relative">
      <div className="w-full aspect-[4/3] bg-[#0f0f0f] rounded-[2rem] overflow-hidden relative border border-white/5 group-hover:border-cyan-400/40 transition-all duration-700 shadow-2xl">
        <img 
          src={project.img} 
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-75 group-hover:scale-105 transition-all duration-1000 ease-out mix-blend-luminosity group-hover:mix-blend-normal"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-10"></div>
        
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-10 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-700 ease-out">
          <div className="flex items-center gap-3 mb-4 opacity-0 group-hover:opacity-100 -translate-y-2 group-hover:translate-y-0 transition-all duration-500 delay-100">
            <span className="font-mono text-[10px] tracking-widest uppercase px-3 py-1 bg-cyan-500/20 text-cyan-300 border border-cyan-400/30 rounded-full backdrop-blur-md">
              {project.platform}
            </span>
          </div>
          <h3 className="text-3xl md:text-5xl font-serif font-bold mb-3 text-white drop-shadow-md">
            {project.title}
          </h3>
          <p className="text-gray-300 font-light text-sm md:text-base tracking-wide max-w-sm drop-shadow-sm">
            {project.desc}
          </p>
        </div>
      </div>
    </a>
  );
}

function HonorsSection() {
  const honorsList = siteConfig.honors;

  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-6 mb-16 pl-4">
          <span className="font-mono text-cyan-400">03</span>
          <div className="h-[1px] w-24 bg-white/40"></div>
          <h3 className="text-sm font-mono tracking-widest uppercase text-gray-300">聚光灯下 HONORS</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {honorsList.map((honor, idx) => {
            const IconComponent = iconMap[honor.icon] || Star;
            return (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:bg-white/[0.06] transition-colors relative overflow-hidden group"
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-500 pointer-events-none scale-150">
                   <IconComponent className={`w-32 h-32 ${honor.color}`} />
                </div>
                <div className="mb-6"><IconComponent className={`w-8 h-8 ${honor.color}`} /></div>
                <h4 className="text-xl font-bold text-white mb-2 relative z-10">{honor.title}</h4>
                <p className="text-gray-400 text-sm mb-6 relative z-10">{honor.subtitle}</p>
                <div className="font-mono text-cyan-400/60 tracking-widest text-xs mt-auto relative z-10">
                  {honor.date}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Milestones() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start center", "end end"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 20 });
  const scaleY = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const milestones = siteConfig.milestones;

  return (
    <section ref={containerRef} className="py-32 px-6 relative z-10">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-6 mb-24 justify-center md:justify-start">
          <span className="font-mono text-cyan-400">04</span>
          <div className="h-[1px] w-24 bg-white/40"></div>
          <h3 className="text-sm font-mono tracking-widest uppercase text-gray-300">成长轨线</h3>
        </div>

        <div className="relative pl-8 md:pl-20">
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-white/10 ml-[3px] md:ml-0"></div>
          <motion.div 
            style={{ scaleY, originY: 0 }} 
            className="absolute left-0 top-0 bottom-0 w-[1px] bg-purple-400 ml-[3px] md:ml-0 shadow-[0_0_15px_#7000ff] z-10 will-change-transform"
          ></motion.div>

          <div className="space-y-20 md:space-y-32">
            {milestones.map((m, i) => (
              <TimelineItem key={i} m={m} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ m, index, ...props }: { m: any; index: number; [key: string]: any }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "center center"] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.1, 1]);
  const x = useTransform(scrollYProgress, [0, 1], [40, 0]);

  return (
    <motion.div ref={ref} style={{ opacity, x }} className="relative group will-change-transform">
      <div className="absolute w-3 h-3 rounded-full bg-black border-2 border-gray-600 -left-[35px] md:-left-[26px] top-2 group-hover:border-purple-400 group-hover:bg-purple-400 transition-colors duration-500 z-20 shadow-lg"></div>
      
      <span className="block font-mono text-cyan-300 text-sm tracking-widest mb-2 transform -translate-y-1">{m.date}</span>
      <h4 className="text-2xl md:text-4xl font-serif font-bold text-white mb-4 leading-tight group-hover:text-cyan-100 transition-colors">{m.title}</h4>
      <p className="text-gray-400 font-light md:text-lg leading-relaxed max-w-xl">{m.desc}</p>
    </motion.div>
  );
}

function Footer() {
  const footer = siteConfig.footer;
  
  return (
    <footer className="pt-32 pb-12 px-6 relative z-10 bg-[#020202] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-16 relative z-10">
        <div className="flex-1">
          <h2 className="text-5xl md:text-[5rem] font-serif font-black leading-none mb-8 tracking-tighter text-white drop-shadow-lg">
            <span dangerouslySetInnerHTML={{ __html: footer.slogan }} />
          </h2>
          <div className="flex flex-wrap gap-2 mb-8 max-w-md">
            {footer.tags.map((tag, i) => (
              <span key={i} className="px-4 py-2 bg-white/5 text-xs rounded-full text-white border border-white/10 font-mono tracking-wider">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="flex gap-12 md:gap-24 font-mono text-xs md:text-sm">
          <div className="space-y-6">
            <h4 className="text-gray-500 uppercase tracking-widest mb-6 border-b border-gray-800 pb-2">Socials</h4>
            {footer.socials.map((s, i) => (
              <a key={i} href={s.url} target="_blank" rel="noreferrer" className="block text-gray-300 hover:text-cyan-400 transition-colors">{s.label}</a>
            ))}
          </div>
          
          <div className="space-y-6">
            <h4 className="text-gray-500 uppercase tracking-widest mb-6 border-b border-gray-800 pb-2">Contact</h4>
            {footer.contacts.map((c, i) => (
              <a key={i} href={c.url} className="block text-gray-300 hover:text-cyan-400 transition-colors">{c.label}</a>
            ))}
            <div className="text-gray-500 pt-6 mt-6 flex items-center gap-2">
               <MapPin className="w-4 h-4" />
               {footer.location}
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-24 pt-8 z-10 relative">
        <a href="https://github.com/FlashingChen2024/VibeHome" target="_blank" rel="noreferrer" className="group flex items-center justify-center gap-3 py-4 mb-4 border border-white/5 rounded-2xl bg-white/[0.02] hover:bg-white/[0.05] hover:border-cyan-400/20 transition-all duration-500">
          <Github className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors duration-500" />
          <span className="text-xs font-mono tracking-widest text-gray-500 group-hover:text-gray-300 transition-colors duration-500">
            BUILT WITH
          </span>
          <span className="text-sm font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 group-hover:from-cyan-400 group-hover:to-purple-500 transition-all duration-500">
            VibeHome
          </span>
          <span className="text-[10px] text-gray-600 group-hover:text-gray-400 transition-colors duration-500">→</span>
        </a>
      </div>
      
      <div className="max-w-7xl mx-auto pt-4 border-t border-white/5 text-[10px] text-gray-600 font-mono uppercase tracking-widest flex justify-center items-center z-10 relative">
        <p>{footer.copyright}</p>
      </div>
      
      <h1 className="text-[15vw] leading-none font-black font-serif text-white opacity-[0.015] absolute bottom-0 left-0 pointer-events-none tracking-tighter translate-y-[20%] w-full text-center">
        {footer.watermark}
      </h1>
    </footer>
  );
}
