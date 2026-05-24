import { ArrowUpRight, Award, Brain, Calendar, Code2, Database, GraduationCap, Linkedin, Mail, MapPin, Shield, Trophy, Users } from 'lucide-react'
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform
} from 'framer-motion'
import { ElementType, ReactNode, useEffect, useMemo, useRef, useState } from 'react'

const navLinks = ['About', 'Skills', 'Projects', 'Contact']

const personalInfo = {
  name: 'Banashree Subhasmita Bhuyan',
  nickname: 'Barsha',
  email: 'banashree.bhuyan@rcm.ac',
  linkedin: 'https://linkedin.com/in/barsha-bhuyan',
  linkedinLabel: 'Barsha Bhuyan',
  institute: 'RCM, Bhubaneswar',
  degree: 'MCA 2nd Semester',
  cgpa: '8.39',
  location: 'Bhubaneswar, Odisha',
  seeking: 'Summer Internship 2026'
}

const marqueeImages = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif',
  'https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif',
  'https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif',
  'https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif',
  'https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif',
  'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
  'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
  'https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif',
  'https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif',
  'https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif',
  'https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif',
  'https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif'
]

const services = [
  {
    number: '01',
    title: 'Web Development',
    description: 'Building fast, responsive, and visually clean web applications using HTML, CSS, and JavaScript - from real-time API integrations to fully functional user interfaces.'
  },
  {
    number: '02',
    title: 'UI Design',
    description: 'Designing clean, modern, and user-friendly interfaces with a strong focus on layout, typography, responsiveness, and overall user experience.'
  },
  {
    number: '03',
    title: 'Cybersecurity Fundamentals',
    description: 'Applying core security concepts to web projects - understanding vulnerabilities, secure coding practices, and network-level thinking.'
  },
  {
    number: '04',
    title: 'API Integration',
    description: 'Connecting applications to real-time data sources and third-party APIs - including weather services, open data platforms, and REST-based systems.'
  },
  {
    number: '05',
    title: 'AI Exploration',
    description: 'Exploring artificial intelligence and machine learning concepts to understand how AI tools and models can be applied in real-world web projects.'
  }
]

const quickStats = [
  { label: personalInfo.degree, value: personalInfo.institute, icon: GraduationCap },
  { label: 'Current CGPA', value: personalInfo.cgpa, icon: Trophy },
  { label: 'Seeking', value: personalInfo.seeking, icon: MapPin }
]

const skillGroups = [
  { title: 'Programming Languages', items: ['C', 'Python (Basic)'], icon: Code2 },
  { title: 'Database', items: ['DBMS', 'MySQL'], icon: Database },
  { title: 'Core CS', items: ['Computer Networks', 'OOPs'], icon: Shield },
  { title: 'Tools & Interests', items: ['VS Code', 'Web Development', 'Cyber Security', 'AI'], icon: Brain }
]

const projects = [
  {
    number: '01',
    category: 'Personal',
    title: 'Weather Forecasting System',
    year: '2026',
    description: 'Built a web-based weather application using HTML, CSS, and JavaScript. Integrated the Open-Meteo API to fetch real-time weather data. Displays live temperature, wind speed, and city information with a responsive and user-friendly UI.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Open-Meteo API'],
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055431_11d841fd-8b41-46a5-82e4-b04f2407a7d8.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055451_e317bf2d-28d4-48cc-86b0-6f72f25b6327.png&w=1280&q=85'
    ]
  },
  {
    number: '02',
    category: 'Personal',
    title: 'Portfolio Website',
    year: '2026',
    description: 'Designed and developed a personal portfolio to showcase skills, projects, and achievements. Built with modern web technologies focusing on clean design, smooth animations, and mobile responsiveness.',
    stack: ['HTML5', 'CSS3', 'JavaScript'],
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055723_5ceda0b8-d9c2-4665-b2e3-83ba19ba76d1.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055753_adc5dcbd-a8e6-49c0-b43a-9b030d835cea.png&w=1280&q=85'
    ]
  },
  {
    number: '03',
    category: 'Academic',
    title: 'Coming Soon',
    year: '2026',
    description: 'Next project currently in development - focused on applying cybersecurity and AI concepts into a real-world web application.',
    stack: ['To be announced'],
    images: [
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_060108_438f781a-9846-4dcc-89ab-c4e6cb830f5b.png&w=1280&q=85',
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055818_9d062121-ad7e-46b9-999a-1a6a692ef1ee.png&w=1280&q=85'
    ]
  }
]

const achievements = [
  { title: 'Academic Excellence', detail: 'Among TOP 10 Academics', year: '2024', icon: Trophy },
  { title: 'Cultural Star', detail: 'TOP Dancer in College', year: '2023', icon: Award },
  { title: 'House Head', detail: 'SWC, Berhampur', year: '2023', icon: Users },
  { title: 'Class Representative', detail: 'SWC, Berhampur', year: '2023', icon: GraduationCap }
]

const volunteering = [
  { title: 'A Ka Ma', detail: 'Assisted in organizing college technical event', year: '2025' },
  { title: 'Brahmashtra', detail: 'Volunteered for the college event', year: '2025' }
]

const education = [
  { degree: 'MCA (2nd Sem.)', institute: 'RCM, Bhubaneswar', score: 'CGPA 8.39', year: '2025-2027' },
  { degree: 'BSc Botany Hons.', institute: 'Berhampur University', score: '77%', year: '2022-2025' },
  { degree: 'CHSE', institute: 'Council of Higher Secondary Education', score: '58%', year: '2022' },
  { degree: 'CBSE', institute: 'Central Board of Secondary Education', score: '68%', year: '2020' }
]

type FadeInProps = {
  as?: ElementType
  children: ReactNode
  delay?: number
  duration?: number
  x?: number
  y?: number
  className?: string
  [key: string]: unknown
}

function FadeIn({
  as,
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
  ...props
}: FadeInProps) {
  const MotionTag = motion.create((as || 'div') as never) as ElementType

  return (
    <MotionTag
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: [0.25, 0.1, 0.25, 1] }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  )
}

type MagnetProps = {
  children: ReactNode
  padding?: number
  strength?: number
  activeTransition?: string
  inactiveTransition?: string
  className?: string
}

function Magnet({
  children,
  padding = 150,
  strength = 3,
  activeTransition = 'transform 0.3s ease-out',
  inactiveTransition = 'transform 0.6s ease-in-out',
  className = ''
}: MagnetProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const handleMouseMove = (event: MouseEvent) => {
      const rect = element.getBoundingClientRect()
      const inRange =
        event.clientX >= rect.left - padding &&
        event.clientX <= rect.right + padding &&
        event.clientY >= rect.top - padding &&
        event.clientY <= rect.bottom + padding

      if (!inRange) {
        element.style.transition = inactiveTransition
        element.style.transform = 'translate3d(0, 0, 0)'
        return
      }

      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      const x = (event.clientX - centerX) / strength
      const y = (event.clientY - centerY) / strength
      element.style.transition = activeTransition
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`
    }

    const handleMouseLeave = () => {
      element.style.transition = inactiveTransition
      element.style.transform = 'translate3d(0, 0, 0)'
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [activeTransition, inactiveTransition, padding, strength])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform' }}>
      {children}
    </div>
  )
}

function ContactButton() {
  return (
    <motion.a
      href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(personalInfo.seeking)}`}
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="magnetic-glow inline-flex shrink-0 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-widest text-white outline outline-2 outline-offset-[-3px] outline-white transition duration-200 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={{
        background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset'
      }}
    >
      Contact Me
    </motion.a>
  )
}

function LiveProjectButton() {
  return (
    <motion.a href="#contact" whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} className="inline-flex w-fit items-center gap-2 rounded-full border-2 border-[#D7E2EA] px-6 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base">
      Live Project
      <ArrowUpRight size={18} strokeWidth={2} />
    </motion.a>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <motion.div
      className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#BE4C00]"
      style={{ scaleX }}
    />
  )
}

function AmbientBackground() {
  return (
    <>
      <div className="ambient-orb one" />
      <div className="ambient-orb two" />
      <div className="ambient-orb three" />
    </>
  )
}

function AnimatedText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2']
  })
  const [progress, setProgress] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', setProgress)

  return (
    <p ref={ref} className="max-w-[560px] text-center text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-[#D7E2EA]">
      {text.split('').map((char, index) => {
        const start = index / text.length
        const end = (index + 14) / text.length
        const opacity = Math.min(1, Math.max(0.2, 0.2 + ((progress - start) / (end - start)) * 0.8))

        return (
          <span key={`${char}-${index}`} className="relative inline-block">
            <span className="invisible">{char === ' ' ? '\u00A0' : char}</span>
            <motion.span className="absolute inset-0" style={{ opacity }}>
              {char === ' ' ? '\u00A0' : char}
            </motion.span>
          </span>
        )
      })}
    </p>
  )
}

function HeroSection() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0C0C0C]">
      <FadeIn as="nav" delay={0} y={-20} className="relative z-30 flex flex-wrap justify-between gap-3 px-5 pt-5 text-xs font-medium uppercase tracking-wider text-[#D7E2EA] sm:px-6 sm:pt-6 sm:text-sm md:px-10 md:pt-8 md:text-lg lg:text-[1.4rem]">
        {navLinks.map((link) => (
          <motion.a key={link} href={`#${link.toLowerCase()}`} whileHover={{ y: -2 }} className="transition-opacity duration-200 hover:opacity-70">
            {link}
          </motion.a>
        ))}
      </FadeIn>

      <FadeIn delay={0.15} y={40} className="relative z-20 mt-5 px-4 sm:mt-4 md:-mt-5">
        <h1 className="hero-heading heading-shine mx-auto max-w-[1200px] text-center text-[clamp(3.1rem,12vw,12.5rem)] font-black uppercase leading-[0.88] tracking-tight sm:whitespace-nowrap md:text-[clamp(4.8rem,11vw,13rem)] lg:text-[clamp(6rem,11.4vw,14.5rem)]">
          HI, I'M BARSHA
        </h1>
      </FadeIn>

      <FadeIn delay={0.28} y={18} className="relative z-20 mx-5 mt-4 flex flex-wrap justify-center gap-2 sm:justify-start md:mx-10">
        {[personalInfo.degree, personalInfo.location, personalInfo.seeking].map((item) => (
          <span key={item} className="rounded-full border border-[#D7E2EA]/15 bg-white/[0.04] px-3 py-2 text-[0.64rem] font-light uppercase tracking-[0.16em] text-[#D7E2EA]/75 backdrop-blur sm:px-4 sm:text-xs sm:tracking-[0.2em]">
            {item}
          </span>
        ))}
      </FadeIn>

      <FadeIn delay={0.6} y={30} className="pointer-events-none absolute left-1/2 top-[55%] z-10 w-[min(76vw,300px)] -translate-x-1/2 -translate-y-1/2 sm:bottom-[1rem] sm:top-auto sm:w-[min(48vw,360px)] sm:translate-y-0 md:w-[min(40vw,430px)] lg:w-[min(34vw,480px)]">
        <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
          <img
            src="/barsha-girl-avatar.png"
            alt="Barsha portrait"
            className="max-h-[54svh] w-full select-none object-contain sm:max-h-[62svh] md:max-h-[70svh]"
            draggable={false}
          />
        </Magnet>
      </FadeIn>

      <div className="relative z-20 mt-auto flex items-end justify-between gap-4 px-5 pb-7 sm:px-6 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[175px] text-[clamp(0.72rem,1.4vw,1.5rem)] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[240px] md:max-w-[300px]">
            MCA STUDENT | WEB DEVELOPER | CYBER SECURITY ENTHUSIAST
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}

function MarqueeSection() {
  const ref = useRef<HTMLElement>(null)
  const [offset, setOffset] = useState(0)
  const rowOne = useMemo(() => [...marqueeImages.slice(0, 11), ...marqueeImages.slice(0, 11), ...marqueeImages.slice(0, 11)], [])
  const rowTwo = useMemo(() => [...marqueeImages.slice(11), ...marqueeImages.slice(11), ...marqueeImages.slice(11)], [])

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return
      const sectionTop = ref.current.offsetTop
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section ref={ref} className="overflow-hidden bg-[#0C0C0C] pb-10 pt-20 sm:pt-28 md:pt-36">
      <div className="flex flex-col gap-3">
        <div className="flex gap-3" style={{ transform: `translateX(${offset - 200}px)`, willChange: 'transform' }}>
          {rowOne.map((src, index) => <img key={`${src}-one-${index}`} src={src} alt="" loading="lazy" className="h-[220px] w-[340px] shrink-0 rounded-2xl object-cover sm:h-[240px] sm:w-[380px] md:h-[270px] md:w-[420px]" />)}
        </div>
        <div className="flex gap-3" style={{ transform: `translateX(${-1 * (offset - 200)}px)`, willChange: 'transform' }}>
          {rowTwo.map((src, index) => <img key={`${src}-two-${index}`} src={src} alt="" loading="lazy" className="h-[220px] w-[340px] shrink-0 rounded-2xl object-cover sm:h-[240px] sm:w-[380px] md:h-[270px] md:w-[420px]" />)}
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section id="about" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 py-16 sm:px-8 sm:py-20 md:px-10 md:py-24">
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="absolute left-[1%] top-[4%] w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png" alt="" className="w-full animate-float" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="absolute bottom-[8%] left-[3%] w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png" alt="" className="w-full animate-float" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="absolute right-[1%] top-[4%] w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png" alt="" className="w-full animate-float" loading="lazy" />
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="absolute bottom-[8%] right-[3%] w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]">
        <img src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png" alt="" className="w-full animate-float" loading="lazy" />
      </FadeIn>

      <div className="relative z-10 flex w-full max-w-6xl flex-col items-center gap-10 text-center sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2 className="hero-heading heading-shine text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight">
            About me
          </h2>
        </FadeIn>
        <div className="flex flex-col items-center gap-10 sm:gap-12 md:gap-14">
          <AnimatedText text="I am Banashree Subhasmita Bhuyan, an MCA 2nd Semester student at RCM with an 8.39 CGPA. My interests include Web Development, Cyber Security, and AI. I have worked on a Weather Forecasting System using HTML, CSS, JavaScript, and the Open-Meteo API, volunteered at A Ka Ma and Brahmashtra, served as House Head and Class Representative at SWC Berhampur, and earned recognition as among the TOP 10 Academics and TOP Dancer in College." />
          <div className="grid w-full gap-3 sm:grid-cols-3">
            {quickStats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <FadeIn key={stat.label} delay={0.12 + index * 0.08} y={24} className="card-hover rounded-[28px] border border-[#D7E2EA]/15 bg-white/[0.035] p-5 text-left backdrop-blur">
                  <Icon className="mb-8 text-[#BBCCD7]" size={28} strokeWidth={1.6} />
                  <p className="text-sm font-light uppercase tracking-[0.18em] text-[#D7E2EA]/55 sm:tracking-[0.22em]">{stat.label}</p>
                  <p className="mt-2 break-words text-xl font-black uppercase text-[#D7E2EA] sm:text-2xl">{stat.value}</p>
                </FadeIn>
              )
            })}
          </div>
          <div className="grid w-full gap-3 md:grid-cols-4">
            {skillGroups.map((group, index) => {
              const Icon = group.icon
              return (
                <FadeIn key={group.title} delay={0.2 + index * 0.08} y={26} className="card-hover rounded-[28px] border border-[#D7E2EA]/15 bg-[#101010]/80 p-5 text-left">
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <h3 className="text-base font-medium uppercase tracking-wide text-[#D7E2EA] sm:text-lg">{group.title}</h3>
                    <Icon className="text-[#BBCCD7]" size={24} strokeWidth={1.6} />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span key={item} className="rounded-full border border-[#D7E2EA]/15 px-3 py-1 text-xs font-light uppercase tracking-wider text-[#D7E2EA]/75">
                        {item}
                      </span>
                    ))}
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
        <div className="flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
          <ContactButton />
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  return (
    <section id="skills" className="rounded-t-[40px] bg-white px-5 py-16 sm:rounded-t-[50px] sm:px-8 sm:py-20 md:rounded-t-[60px] md:px-10 md:py-28">
      <FadeIn>
        <h2 className="mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28">
          Services
        </h2>
      </FadeIn>
      <div className="mx-auto max-w-5xl">
        {services.map((service, index) => (
          <FadeIn key={service.number} delay={index * 0.1} y={35}>
            <motion.article whileHover={{ x: 10 }} className="flex gap-4 border-t border-[rgba(12,12,12,0.15)] py-8 transition-colors duration-300 last:border-b hover:bg-[#0C0C0C]/[0.035] sm:gap-10 sm:py-10 md:gap-14 md:py-12">
              <span className="min-w-[70px] text-[clamp(3rem,10vw,140px)] font-black leading-none text-[#0C0C0C] sm:min-w-[150px]">
                {service.number}
              </span>
              <div className="pt-1 sm:pt-4">
                <h3 className="mb-3 text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase text-[#0C0C0C]">
                  {service.title}
                </h3>
                <p className="max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed text-[#0C0C0C] opacity-60">
                  {service.description}
                </p>
              </div>
            </motion.article>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}

function ResumeSection() {
  return (
    <section className="relative bg-white px-5 pb-20 pt-6 text-[#0C0C0C] sm:px-8 md:px-10 md:pb-24">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <FadeIn y={40} className="rounded-[40px] border border-[rgba(12,12,12,0.12)] bg-[#F4F4F4] p-6 sm:rounded-[50px] sm:p-8 md:rounded-[60px] md:p-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] opacity-50">Achievements</p>
          <h2 className="mb-8 text-[clamp(2.4rem,7vw,86px)] font-black uppercase leading-none tracking-tight">
            Proof of drive
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {achievements.map((item, index) => {
              const Icon = item.icon
              return (
                <FadeIn key={item.title} delay={index * 0.08} y={24} className="card-hover rounded-[28px] border border-[rgba(12,12,12,0.1)] bg-white p-5">
                  <Icon className="mb-7" size={28} strokeWidth={1.7} />
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-medium uppercase leading-tight">{item.title}</h3>
                    <span className="rounded-full border border-[rgba(12,12,12,0.15)] px-3 py-1 text-xs font-medium">{item.year}</span>
                  </div>
                  <p className="text-base font-light leading-relaxed opacity-65">{item.detail}</p>
                </FadeIn>
              )
            })}
          </div>
          <div className="mt-8 border-t border-[rgba(12,12,12,0.12)] pt-7">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] opacity-50">Volunteering</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {volunteering.map((item, index) => (
                <FadeIn key={item.title} delay={0.2 + index * 0.08} y={20} className="card-hover rounded-[28px] bg-[#0C0C0C] p-5 text-[#D7E2EA]">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="text-xl font-medium uppercase">{item.title}</h3>
                    <span className="flex items-center gap-2 text-sm opacity-55"><Calendar size={16} />{item.year}</span>
                  </div>
                  <p className="font-light leading-relaxed opacity-70">{item.detail}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.1} y={40} className="rounded-[40px] bg-[#0C0C0C] p-6 text-[#D7E2EA] sm:rounded-[50px] sm:p-8 md:rounded-[60px] md:p-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] opacity-45">Education Timeline</p>
          <h2 className="hero-heading heading-shine mb-8 text-[clamp(2.4rem,7vw,86px)] font-black uppercase leading-none tracking-tight">
            Learning path
          </h2>
          <div className="space-y-4">
            {education.map((item, index) => (
              <FadeIn key={item.degree} delay={index * 0.08} x={24} y={0} className="card-hover relative rounded-[30px] border border-[#D7E2EA]/15 bg-white/[0.035] p-5">
                <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="text-xl font-medium uppercase leading-tight sm:text-2xl">{item.degree}</h3>
                  <span className="w-fit rounded-full border border-[#D7E2EA]/20 px-3 py-1 text-xs font-medium uppercase tracking-wider opacity-70">{item.year}</span>
                </div>
                <p className="font-light leading-relaxed opacity-70">{item.institute}</p>
                <p className="mt-3 text-lg font-black uppercase">{item.score}</p>
              </FadeIn>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, totalCards }: { project: (typeof projects)[number]; index: number; totalCards: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'start start']
  })
  const targetScale = 1 - (totalCards - 1 - index) * 0.03
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale])

  return (
    <div ref={ref} className="min-h-0 pb-8 md:h-[85vh] md:pb-0">
      <motion.article
        style={{ scale, top: `calc(6rem + ${index * 28}px)` }}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative rounded-[32px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 shadow-[0_40px_140px_rgba(0,0,0,0.45)] sm:rounded-[50px] sm:p-6 md:sticky md:top-32 md:rounded-[60px] md:p-8"
      >
        <div className="mb-6 flex flex-col gap-5 text-[#D7E2EA] md:mb-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:gap-7">
            <span className="text-[clamp(3rem,10vw,140px)] font-black leading-none">{project.number}</span>
            <div className="pb-2">
              <p className="mb-2 text-sm font-medium uppercase tracking-widest opacity-70">{project.category}</p>
              <p className="mb-2 text-sm font-medium uppercase tracking-widest opacity-50">{project.year}</p>
              <h3 className="break-words text-[clamp(1.45rem,4vw,4.5rem)] font-black uppercase leading-none">{project.title}</h3>
              <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-[#D7E2EA]/70 md:text-lg">
                {project.description}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full border border-[#D7E2EA]/20 px-3 py-1 text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/70">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <LiveProjectButton />
        </div>
        <div className="grid gap-4 md:grid-cols-[40%_1fr]">
          <div className="grid gap-4">
            <div className="image-hover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img src={project.images[0]} alt={`${project.title} screenshot one`} loading="lazy" className="h-[clamp(130px,16vw,230px)] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]" />
            </div>
            <div className="image-hover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
              <img src={project.images[1]} alt={`${project.title} screenshot two`} loading="lazy" className="h-[clamp(160px,22vw,340px)] w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]" />
            </div>
          </div>
          <div className="image-hover rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
            <img src={project.images[2]} alt={`${project.title} screenshot three`} loading="lazy" className="h-full min-h-[240px] w-full rounded-[40px] object-cover sm:min-h-[320px] sm:rounded-[50px] md:rounded-[60px]" />
          </div>
        </div>
      </motion.article>
    </div>
  )
}

function ProjectsSection() {
  return (
    <section id="projects" className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 py-16 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:py-20 md:-mt-14 md:rounded-t-[60px] md:px-10 md:py-28">
      <FadeIn>
        <h2 className="hero-heading heading-shine mb-16 text-center text-[clamp(3rem,12vw,160px)] font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-28">
          Projects
        </h2>
      </FadeIn>
      <div className="mx-auto max-w-7xl">
        {projects.map((project, index) => (
          <ProjectCard key={project.number} project={project} index={index} totalCards={projects.length} />
        ))}
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" className="relative bg-[#0C0C0C] px-5 pb-12 pt-8 sm:px-8 md:px-10">
      <div className="mx-auto max-w-7xl rounded-[40px] border border-[#D7E2EA]/20 bg-white/[0.035] p-6 shadow-glow backdrop-blur sm:rounded-[50px] sm:p-10 md:rounded-[60px] md:p-14">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <FadeIn y={30}>
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.35em] text-[#D7E2EA]/55">
              Summer Internship 2026
            </p>
            <h2 className="hero-heading heading-shine text-[clamp(3rem,10vw,130px)] font-black uppercase leading-none tracking-tight">
              Let's build
            </h2>
            <p className="mt-6 max-w-2xl text-[clamp(1rem,2vw,1.35rem)] font-light leading-relaxed text-[#D7E2EA]/75">
              I am open to frontend development, web application, UI implementation, and beginner-friendly cybersecurity or AI learning opportunities for {personalInfo.seeking}. I bring curiosity, consistency, and a project-first mindset.
            </p>
          </FadeIn>

          <div className="grid gap-3">
            <FadeIn delay={0.12} y={24}>
              <motion.a href={`mailto:${personalInfo.email}`} whileHover={{ y: -4 }} className="group flex items-center justify-between rounded-[28px] border border-[#D7E2EA]/15 bg-[#0C0C0C]/70 p-5 transition duration-200 hover:border-[#D7E2EA]/40">
                <span>
                  <span className="block text-sm font-light uppercase tracking-[0.25em] text-[#D7E2EA]/45">Email</span>
                  <span className="mt-2 block break-all text-xl font-medium text-[#D7E2EA]">{personalInfo.email}</span>
                </span>
                <Mail className="shrink-0 text-[#BBCCD7] transition group-hover:translate-x-1" size={30} strokeWidth={1.6} />
              </motion.a>
            </FadeIn>
            <FadeIn delay={0.22} y={24}>
              <motion.a href={personalInfo.linkedin} whileHover={{ y: -4 }} className="group flex items-center justify-between rounded-[28px] border border-[#D7E2EA]/15 bg-[#0C0C0C]/70 p-5 transition duration-200 hover:border-[#D7E2EA]/40">
                <span>
                  <span className="block text-sm font-light uppercase tracking-[0.25em] text-[#D7E2EA]/45">LinkedIn</span>
                  <span className="mt-2 block break-words text-xl font-medium text-[#D7E2EA]">{personalInfo.linkedinLabel}</span>
                </span>
                <Linkedin className="shrink-0 text-[#BBCCD7] transition group-hover:translate-x-1" size={30} strokeWidth={1.6} />
              </motion.a>
            </FadeIn>
            <FadeIn delay={0.32} y={24} className="flex flex-wrap gap-3 pt-4">
              <ContactButton />
              <motion.a href="#projects" whileHover={{ scale: 1.04, y: -2 }} whileTap={{ scale: 0.97 }} className="inline-flex rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] transition duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base">
                View Projects
              </motion.a>
            </FadeIn>
          </div>
        </div>

        <FadeIn delay={0.42} y={18}>
          <div className="mt-12 flex flex-col gap-3 border-t border-[#D7E2EA]/15 pt-6 text-xs font-light uppercase tracking-[0.16em] text-[#D7E2EA]/45 sm:flex-row sm:items-center sm:justify-between sm:text-sm sm:tracking-[0.22em]">
            <p>Built with love by {personalInfo.nickname} | 2026</p>
            <p>{personalInfo.name} | {personalInfo.degree}</p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <main className="noise-layer relative min-h-screen overflow-x-clip bg-[#0C0C0C] font-kanit">
      <ScrollProgress />
      <AmbientBackground />
      <div className="grid-mask pointer-events-none fixed inset-0 z-0" />
      <div className="relative z-10">
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <ResumeSection />
        <ContactSection />
      </div>
    </main>
  )
}
