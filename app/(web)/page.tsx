/**
 * CATALYST - Landing Page
 *
 * The main public-facing page explaining Catalyst's purpose.
 * Tells the story: Problem → What It Is → How It Works → Who It's For → Get Started
 *
 * Key message: Most delivery fails because teams build fast in the wrong direction.
 * Catalyst helps turn 4-month cycles into ~2 weeks with proof-led alignment.
 */

"use client"

import { config } from "@/lib/config"
import { useState, useEffect } from "react"
import {
  ArrowRightIcon,
  CheckIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  LayersIcon,
  UsersIcon,
  RocketIcon,
  TargetIcon,
  CodeIcon,
  GlobeIcon,
  ZapIcon,
  ChevronDownIcon,
  AlertTriangleIcon,
  ClipboardListIcon,
  HammerIcon,
  EyeIcon,
  RefreshCwIcon,
  BotIcon,
  CompassIcon,
  PaletteIcon,
  SparklesIcon,
  MessageSquareIcon,
  PackageIcon,
  FlameIcon,
  PlayIcon,
  FileTextIcon,
  ListChecksIcon,
  TrendingUpIcon,
  LockIcon,
  CircleDotIcon,
  CpuIcon,
  BoxIcon,
  LayoutGridIcon,
  LayoutDashboardIcon,
} from "lucide-react"
import { cn, scrollToElement } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Container, Section, Stack, Row, Grid, Text, Title, Center } from "@/components/core"

// =============================================================================
// ANIMATION HOOK
// =============================================================================

function useScrollAnimation() {
  const [isVisible, setIsVisible] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => {
                // Performance check: Only update state if not already visible
                if (prev[entry.target.id]) return prev
                return { ...prev, [entry.target.id]: true }
            })
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )

    const elements = document.querySelectorAll("[data-animate]")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return isVisible
}

// =============================================================================
// DATA
// =============================================================================

const features = [
  {
    icon: ZapIcon,
    title: "Rapid Development",
    subtitle: "POC in days. Launch-ready in a week.",
    description: "Multiple surfaces, component library, and deployment patterns. Start from best practice, not blank files.",
    color: "amber",
  },
  {
    icon: BotIcon,
    title: "AI-Ready Codebase",
    subtitle: "AI generates code that actually fits.",
    description: "A predictable structure AI can navigate. Next.js, Tailwind, shadcn – a stack AI knows.",
    color: "violet",
  },
  {
    icon: RocketIcon,
    title: "Production Pathway",
    subtitle: "POC to production without rewrites.",
    description: "Clear stages with explicit promotion. The code you write today is the code you ship.",
    color: "rose",
  },
  {
    icon: PaletteIcon,
    title: "Design System Included",
    subtitle: "Consistent UI out of the box.",
    description: "Tokens, typography, spacing, and dark mode – all configured. Every page looks like it belongs.",
    color: "sky",
  },
  {
    icon: CompassIcon,
    title: "Drift Prevention",
    subtitle: "Intent that survives the whole project.",
    description: "Vision, Architecture, and Brand documents capture the 'why'. Still clear three months in.",
    color: "teal",
  },
  {
    icon: ShieldCheckIcon,
    title: "Battle-Tested Patterns",
    subtitle: "15 years of experience baked in.",
    description: "Real production patterns from hundreds of shipped projects. Common mistakes already avoided.",
    color: "emerald",
  },
]

const notList = [
  { wrong: '"Endless rework"', right: "Less debate, less rework" },
  { wrong: '"Vibe spaghetti"', right: "Clear intent, faster builds" },
  { wrong: '"Hitting a wall"', right: "Clear path to production" },
]

// =============================================================================
// FEATURE COLORS
// =============================================================================

const featureColors = {
  amber: {
    bg: "bg-gradient-to-br from-amber-950/30 to-orange-950/20",
    iconBg: "bg-amber-900/50",
    icon: "text-amber-400",
    subtitle: "text-amber-400",
  },
  violet: {
    bg: "bg-gradient-to-br from-violet-950/30 to-purple-950/20",
    iconBg: "bg-violet-900/50",
    icon: "text-violet-400",
    subtitle: "text-violet-400",
  },
  rose: {
    bg: "bg-gradient-to-br from-rose-950/30 to-pink-950/20",
    iconBg: "bg-rose-900/50",
    icon: "text-rose-400",
    subtitle: "text-rose-400",
  },
  sky: {
    bg: "bg-gradient-to-br from-sky-950/30 to-cyan-950/20",
    iconBg: "bg-sky-900/50",
    icon: "text-sky-400",
    subtitle: "text-sky-400",
  },
  teal: {
    bg: "bg-gradient-to-br from-teal-950/30 to-emerald-950/20",
    iconBg: "bg-teal-900/50",
    icon: "text-teal-400",
    subtitle: "text-teal-400",
  },
  emerald: {
    bg: "bg-gradient-to-br from-emerald-950/30 to-green-950/20",
    iconBg: "bg-emerald-900/50",
    icon: "text-emerald-400",
    subtitle: "text-emerald-400",
  },
} as const

type ColorScheme = keyof typeof featureColors

// =============================================================================
// MAIN PAGE
// =============================================================================

export default function LandingPage() {
  const isVisible = useScrollAnimation()

  return (
    <Stack gap="none" className="overflow-hidden">
      <HeroSection />
      <WhatCatalystSolvesSection isVisible={isVisible} />
      <WhatYouGetSection isVisible={isVisible} />
      <WhyDevelopersChooseSection isVisible={isVisible} />
      <PoweredByGiantsSection isVisible={isVisible} />
      <AINativeWorkflowSection isVisible={isVisible} />
      <WhoItsForSection isVisible={isVisible} />
      <HowItWorksSection isVisible={isVisible} />
      <TwoWaysToStartSection isVisible={isVisible} />
      <PricingFooterSection isVisible={isVisible} />
    </Stack>
  )
}

// =============================================================================
// HERO SECTION
// =============================================================================

function HeroSection() {
  const [pulsePhase, setPulsePhase] = useState<'idle' | 'primary' | 'secondary' | 'check1' | 'check2' | 'check3' | 'arrow'>('idle')
  const [isHovering, setIsHovering] = useState(false)
  
  // Auto-trigger button hover animations every 8 seconds
  useEffect(() => {
    if (isHovering) {
      setPulsePhase('idle')
      return
    }
    
    // Store localized timeouts to clear them if this specific effect run is cleaned up
    const sequenceTimeouts: NodeJS.Timeout[] = []
    let intervalId: NodeJS.Timeout

    const schedule = (fn: () => void, delay: number) => {
        const id = setTimeout(fn, delay)
        sequenceTimeouts.push(id)
        return id
    }
    
    const runSequence = () => {
      // Clear tracking array to prevent memory leak
      sequenceTimeouts.length = 0
      
      setPulsePhase('primary')
      schedule(() => setPulsePhase('secondary'), 1200)
      schedule(() => setPulsePhase('check1'), 2400)
      schedule(() => setPulsePhase('check2'), 2700)
      schedule(() => setPulsePhase('check3'), 3000)
      schedule(() => setPulsePhase('arrow'), 3600)
      schedule(() => setPulsePhase('idle'), 4600)
    }
    
    // Initial delay before first sequence
    // Then start interval loop loosely coordinated with the end of the first run
    const initialTimeout = setTimeout(() => {
      runSequence()
      intervalId = setInterval(runSequence, 8000)
    }, 4000)
    
    return () => {
      clearTimeout(initialTimeout)
      if (intervalId) clearInterval(intervalId)
      sequenceTimeouts.forEach(clearTimeout)
      setPulsePhase('idle')
    }
  }, [isHovering])

  return (
    <Section padding="lg" className="hero-section relative min-h-screen flex items-center justify-center overflow-visible pt-16 md:pt-0">
      {/* Vibrant Animated Background - extends beyond section */}
      <div className="absolute inset-0 hero-bg" />
      
      {/* Animated Gradient Orbs - overflow into next section */}
      <div className="absolute inset-0 overflow-visible pointer-events-none">
        {/* Primary orb - top left */}
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-violet-500/30 via-purple-500/20 to-transparent blur-3xl hero-orb-1" />
        {/* Secondary orb - top right */}
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-gradient-to-bl from-sky-500/30 via-cyan-500/20 to-transparent blur-3xl hero-orb-2" />
        {/* Accent orb - bottom - extends well past hero */}
        <div className="absolute -bottom-[300px] left-1/2 -translate-x-1/2 w-[1000px] h-[600px] rounded-full bg-gradient-to-t from-primary/10 via-sky-500/15 to-transparent blur-3xl hero-orb-3" />
        {/* Floating accent - mid right */}
        <div className="absolute top-1/2 right-10 w-[300px] h-[300px] rounded-full bg-gradient-to-l from-emerald-500/15 to-transparent blur-2xl hero-orb-4" />
      </div>

      <Container size="xl" className="relative z-10">
        <Stack gap="xl" align="center" className="text-center">
          {/* Badge */}
          <div className="animate-fade-in-up">
            <a href={config.vendor.url} target="_blank" rel="noopener noreferrer">
              <Badge
                size="hero"
                variant="outline"
                className="border-primary/30 bg-primary/5 text-primary hover:bg-primary/10 cursor-pointer"
              >
                <RocketIcon className="size-3.5 mr-1.5" />
                AI Kit by {config.vendor.name}
              </Badge>
            </a>
          </div>

          {/* Main Headline */}
          <div className="space-y-8 animate-fade-in-up delay-100 max-w-5xl">
            <Title as="h1" size="h1" align="center" className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.1]">
              <span className="inline-block hero-text-reveal">Build the right</span>
              <br />
              <span className="inline-block hero-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-primary to-sky-500 pb-2">
                thing, fast.
              </span>
            </Title>

            {/* Subtitle */}
            <Text size="xl" align="center" className="text-foreground/80 max-w-2xl mx-auto sm:text-2xl md:text-3xl leading-relaxed font-medium">
              AI can build <span className="text-foreground font-bold">quickly</span>. Catalyst helps you build{" "}
              <span className="text-foreground font-bold">the right thing</span>.
            </Text>

            {/* Supporting Copy */}
            <Text size="lg" align="center" className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
              The AI-first delivery system that helps teams
              prove value and stay aligned.
            </Text>
          </div>

          {/* CTAs */}
          <Row gap="md" className="flex-wrap justify-center pt-4 animate-fade-in-up delay-300">
            <Button
              size="lg"
              onClick={() => scrollToElement("what-is")}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={cn(
                "hero-btn-primary group h-14 px-8 text-lg rounded-full border-0 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 bg-gradient-to-r from-primary via-violet-600 to-primary bg-[length:200%_100%] hover:bg-right",
                pulsePhase === 'primary' && "hero-btn-pulse"
              )}
            >
              What You Get
              <ChevronDownIcon className="ml-2 h-5 w-5 group-hover:translate-y-0.5 transition-transform" />
            </Button>
            <Button
              nativeButton={false}
              variant="outline"
              size="lg"
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={cn(
                "hero-btn-secondary group h-14 px-8 text-lg rounded-full text-primary transition-all duration-300",
                pulsePhase === 'secondary' && "hero-btn-secondary-pulse"
              )}
              render={<a href="/examples" />}
            >
              <span className="btn-text hidden sm:inline">View Examples</span>
              <span className="btn-text sm:hidden">Examples</span>
              <ArrowRightIcon className="ml-2 h-5 w-5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </Button>
          </Row>

          {/* Trust Markers - stack on mobile, row on desktop */}
          <Stack gap="sm" align="center" className="sm:hidden text-sm text-muted-foreground pt-4 animate-fade-in-up delay-500">
            <Row gap="sm" align="center" className={cn("transition-colors duration-1000", pulsePhase === 'check1' && "text-foreground")}>
              <CheckCircleIcon className={cn("h-4 w-4 text-emerald-500 transition-transform duration-1000", pulsePhase === 'check1' && "scale-110")} />
              <span>Prove value in days</span>
            </Row>
            <Row gap="sm" align="center" className={cn("transition-colors duration-1000", pulsePhase === 'check3' && "text-foreground")}>
              <CheckCircleIcon className={cn("h-4 w-4 text-emerald-500 transition-transform duration-1000", pulsePhase === 'check3' && "scale-110")} />
              <span>Launch with confidence</span>
            </Row>
          </Stack>
          <Row gap="md" className="hidden sm:flex text-sm text-muted-foreground flex-wrap justify-center pt-4 animate-fade-in-up delay-500">
            <Row gap="sm" align="center" className={cn("transition-colors duration-1000", pulsePhase === 'check1' && "text-foreground")}>
              <CheckCircleIcon className={cn("h-4 w-4 text-emerald-500 transition-transform duration-1000", pulsePhase === 'check1' && "scale-110")} />
              <span>Prove value in days</span>
            </Row>
            <Row gap="sm" align="center" className={cn("transition-colors duration-1000", pulsePhase === 'check2' && "text-foreground")}>
              <CheckCircleIcon className={cn("h-4 w-4 text-emerald-500 transition-transform duration-1000", pulsePhase === 'check2' && "scale-110")} />
              <span>Reduce drift and rebuilds</span>
            </Row>
            <Row gap="sm" align="center" className={cn("transition-colors duration-1000", pulsePhase === 'check3' && "text-foreground")}>
              <CheckCircleIcon className={cn("h-4 w-4 text-emerald-500 transition-transform duration-1000", pulsePhase === 'check3' && "scale-110")} />
              <span>Launch with confidence</span>
            </Row>
          </Row>
        </Stack>
      </Container>
      
      {/* Scroll Indicator */}
      <button
        onClick={() => scrollToElement("solves")}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
        className={cn(
          "hero-scroll-btn absolute bottom-20 left-1/2 -translate-x-1/2 p-3 text-muted-foreground/60 cursor-pointer hidden md:block",
          pulsePhase === 'arrow' && "hero-scroll-bounce"
        )}
        aria-label="Scroll to content"
      >
        <ChevronDownIcon className="h-8 w-8 hero-scroll-arrow" />
      </button>
    </Section>
  )
}

// =============================================================================
// WHAT CATALYST SOLVES SECTION
// =============================================================================

const painPoints = [
  {
    title: "Stakeholders see it too late",
    description: "Weeks of work already pointing the wrong way.",
    example: "The CEO sees it for the first time… and wants a different direction.",
    icon: EyeIcon,
    tint: "sky" as const,
  },
  {
    title: "Decisions don't stick",
    description: "You end up with re-work instead of new work.",
    example: "\"Didn't we already decide this?\" — every second review.",
    icon: MessageSquareIcon,
    tint: "amber" as const,
  },
  {
    title: "Prototypes become production",
    description: "A testing demo starts serving real users.",
    example: "The demo is live. It's handling real users. Nobody planned for that.",
    icon: AlertTriangleIcon,
    tint: "violet" as const,
  },
]

const cardTints = {
  sky: {
    bg: "bg-gradient-to-br from-sky-50 to-cyan-50/50 dark:from-sky-950/40 dark:to-cyan-950/20",
    border: "border-sky-200 dark:border-sky-800/50",
    icon: "text-sky-500",
    iconBg: "bg-sky-100 dark:bg-sky-900/50",
  },
  amber: {
    bg: "bg-gradient-to-br from-amber-50 to-orange-50/50 dark:from-amber-950/40 dark:to-orange-950/20",
    border: "border-amber-200 dark:border-amber-800/50",
    icon: "text-amber-500",
    iconBg: "bg-amber-100 dark:bg-amber-900/50",
  },
  violet: {
    bg: "bg-gradient-to-br from-violet-50 to-purple-50/50 dark:from-violet-950/40 dark:to-purple-950/20",
    border: "border-violet-200 dark:border-violet-800/50",
    icon: "text-violet-500",
    iconBg: "bg-violet-100 dark:bg-violet-900/50",
  },
} as const

function WhatCatalystSolvesSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible.solves
  
  return (
    <Section
      id="solves"
      data-animate
      padding="lg"
      className="relative pb-0! pt-24 md:pt-32 overflow-hidden"
    >
      {/* Background with subtle gradient and decorative orb */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/40 to-muted/60 -z-10" />
      <div className="absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full bg-gradient-to-tl from-primary/8 via-sky-500/5 to-transparent blur-3xl -z-10" />
      
      <Container size="xl">
        <Stack gap="xl">
          {/* Header */}
          <Stack gap="lg" align="center" className="text-center">
            <Badge 
              size="hero"
              variant="outline" 
              className={cn(
                "border-teal-400/50 bg-teal-50 text-teal-700 dark:border-teal-500/30 dark:bg-teal-950/50 dark:text-teal-400 transition-all duration-500",
                visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
              )}
            >
              <SparklesIcon className="size-3.5 mr-1.5" />
              Why Catalyst
            </Badge>

            <h2 className={cn(
              "text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight transition-all duration-700 delay-100",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              <span className="text-foreground">Speed isn&apos;t the problem – </span>
              <span className="text-primary font-extrabold">drift</span>
              <span className="text-foreground"> is.</span>
            </h2>

            <Text 
              size="lg" 
              align="center" 
              className={cn(
                "max-w-2xl text-muted-foreground leading-relaxed transition-all duration-700 delay-200",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              Without alignment, it's easy for AI to build in the wrong direction.
            </Text>
          </Stack>

          {/* Pain Cards - only 2 on mobile */}
          <Grid cols={3} gap="md" className="pt-2 lg:gap-lg">
            {painPoints.map((point, i) => (
              <div 
                key={i}
                className={cn(
                  "transition-all duration-700",
                  // Hide last card on mobile
                  i === 2 && "hidden md:block",
                  visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: visible ? `${300 + i * 100}ms` : "0ms" }}
              >
                <PainCard {...point} />
              </div>
            ))}
          </Grid>

          {/* Closing Statement - hide on mobile (not essential) */}
          <div className={cn(
            "hidden md:block text-center pt-4 max-w-xl mx-auto transition-all duration-700 delay-600",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <Text size="lg" className="text-muted-foreground leading-relaxed">
              Catalyst bridges the gap between speed and clarity –
              <span className="block mt-1 text-foreground/80 font-medium">
                so a fast start doesn&apos;t become a hard finish.
              </span>
            </Text>
          </div>
        </Stack>
      </Container>
      
      {/* Animated wave separator - dark ocean waves */}
      <div className="waves-container mt-16">
        <svg 
          className="waves-svg" 
          xmlns="http://www.w3.org/2000/svg" 
          xmlnsXlink="http://www.w3.org/1999/xlink" 
          viewBox="0 24 150 28" 
          preserveAspectRatio="none" 
          shapeRendering="auto"
        >
          <defs>
            <path id="wave-path" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352Z" />
          </defs>
          <g className="waves-parallax">
            <use xlinkHref="#wave-path" x="48" y="0" fill="rgba(30, 64, 175, 0.4)" />
            <use xlinkHref="#wave-path" x="48" y="3" fill="rgba(30, 64, 175, 0.5)" />
            <use xlinkHref="#wave-path" x="48" y="5" fill="rgba(30, 64, 175, 0.8)" />
            <use xlinkHref="#wave-path" x="48" y="9" fill="rgba(30, 64, 175, 1.0)" />
          </g>
        </svg>
      </div>
    </Section>
  )
}

function PainCard({ 
  title, 
  description, 
  example, 
  icon: Icon,
  tint,
}: { 
  title: string
  description: string
  example: string
  icon: React.ElementType
  tint: keyof typeof cardTints
}) {
  const [isHovered, setIsHovered] = useState(false)
  const colors = cardTints[tint]

  return (
    <div 
      className={cn(
        "group rounded-2xl border p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 h-full cursor-pointer",
        colors.bg,
        colors.border
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Stack gap="md" className="h-full">
        {/* Default state: icon, title, description */}
        <div className={cn(
          "transition-all duration-300",
          isHovered ? "opacity-0 absolute" : "opacity-100"
        )}>
          <Row gap="md" align="start">
            <Center className={cn("h-11 w-11 rounded-xl shrink-0", colors.iconBg)}>
              <Icon className={cn("h-5 w-5", colors.icon)} />
            </Center>
            <Title size="h5" className="pt-2">{title}</Title>
          </Row>
          <Text 
            size="sm" 
            variant="muted" 
            leading="relaxed"
            className="mt-3"
          >
            {description}
          </Text>
        </div>
        
        {/* Hover state: full quote */}
        <div className={cn(
          "transition-all duration-300 flex items-center h-full",
          isHovered ? "opacity-100" : "opacity-0 absolute"
        )}>
          <Text 
            size="base" 
            leading="relaxed"
            className={cn(colors.icon, "font-medium italic")}
          >
            &ldquo;{example}&rdquo;
          </Text>
        </div>
      </Stack>
    </div>
  )
}

// =============================================================================
// WHAT YOU GET SECTION (Combined: Solution + Features)
// =============================================================================

function WhatYouGetSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible["what-is"]
  
  return (
    <Section
      id="what-is"
      data-animate
      padding="lg"
      className="scroll-mt-20 relative text-white"
    >
      {/* Ocean depth gradient - lighter at surface, darker in depths */}
      <div className="absolute inset-0 bg-gradient-to-b from-blue-800 to-slate-950 -z-10" />
      
      <Container size="xl">
        <Stack gap="xl">
          {/* Header */}
          <Stack gap="md" align="center" className="text-center">
            <Badge 
              size="hero"
              variant="outline" 
              className={cn(
                "border-white/30 bg-white/10 text-white transition-all duration-500",
                visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
              )}
            >
              <PackageIcon className="size-3.5 mr-1.5" />
              What You Get
            </Badge>

            <h2 className={cn(
              "text-4xl sm:text-5xl font-bold tracking-tight text-white transition-all duration-700 delay-100",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              A method and a kit – <span className="text-sky-400">working together</span>
            </h2>

            <Text 
              size="lg" 
              align="center" 
              className={cn(
                "max-w-2xl text-slate-300 leading-relaxed transition-all duration-700 delay-200",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              A complete system for shipping production-ready software at the speed of AI.
            </Text>
          </Stack>

          {/* Two Main Pillars - stack on mobile */}
          <Grid cols={2} gap="md" className={cn(
            "transition-all duration-700 delay-300",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Method Card */}
            <MethodKitCard
              type="method"
              icon={CompassIcon}
              title="The Method"
              subtitle="How you run the project"
              shortText="A repeatable rhythm that keeps AI builds aligned and stakeholders in the loop."
              bullets={[
                "Delivery Cycle: Brief → Build → Review → Refine",
                "Clear Stages: POC → MVP → MMP → PROD"
              ]}
              hoverText="Brief what matters. Build working proof. Review with real users. Refine or advance. Clear stages from POC through to production — so you always know where you are and what's next."
              accentColor="violet"
            />

            {/* Kit Card */}
            <MethodKitCard
              type="kit"
              icon={CodeIcon}
              title="The Kit"
              subtitle="What you build with"
              shortText="Surfaces, components, and conventions AI can follow out of the box."
              bullets={[
                "Multiple Surfaces: Web, App, Presentations + more",
                "AI-Ready Structure (.md files, docs, and instructions)"
              ]}
              hoverText="Multiple surfaces ready to ship — websites, apps, docs, presentations. Design system and component library included. Structure that AI can navigate and extend without breaking things."
              accentColor="sky"
            />
          </Grid>

          {/* Feature Grid - Compact. Show 4 on mobile, all 6 on desktop */}
          <Grid cols={3} gap="sm" className={cn(
            "transition-all duration-700 delay-400",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {features.map((feature, i) => (
              <div key={i} className={cn(i >= 4 && "hidden md:block")}>
                <CompactFeatureCard
                  icon={feature.icon}
                  color={feature.color as ColorScheme}
                  title={feature.title}
                  subtitle={feature.subtitle}
                  description={feature.description}
                />
              </div>
            ))}
          </Grid>

          {/* What You Avoid - hide on mobile */}
          <Stack gap="sm" align="center" className={cn(
            "hidden md:flex pt-4 transition-all duration-700 delay-500",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <Title size="h5" className="text-slate-300">What you avoid</Title>
            <Row gap="md" className="flex-wrap justify-center">
              {notList.map((item, i) => (
                <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-slate-700 bg-slate-800/50">
                  <Text size="xs" className="text-slate-500 line-through">{item.wrong}</Text>
                  <Text size="xs" weight="medium" className="text-white">{item.right}</Text>
                </div>
              ))}
            </Row>
          </Stack>
        </Stack>
      </Container>
    </Section>
  )
}

function CompactFeatureCard({
  icon: Icon,
  color,
  title,
  subtitle,
  description,
}: {
  icon: React.ElementType
  color: ColorScheme
  title: string
  subtitle: string
  description: string
}) {
  const [isHovered, setIsHovered] = useState(false)
  const colors = featureColors[color]

  return (
    <div 
      className="rounded-xl border border-slate-700/50 bg-slate-800/50 p-4 transition-all duration-300 hover:border-slate-600 hover:bg-slate-800 hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20 cursor-pointer h-full relative min-h-[4.5rem]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Default: icon + title/subtitle */}
      <div className={cn(
        "flex items-start gap-3 transition-opacity duration-300 absolute inset-4",
        isHovered ? "opacity-0" : "opacity-100"
      )}>
        <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", colors.iconBg)}>
          <Icon className={cn("h-4 w-4", colors.icon)} />
        </div>
        <div className="min-w-0">
          <Text size="sm" weight="medium" className="text-white">{title}</Text>
          <Text size="xs" className="text-slate-400">{subtitle}</Text>
        </div>
      </div>
      
      {/* Hover: full-width description */}
      <div className={cn(
        "transition-opacity duration-300 absolute inset-4",
        isHovered ? "opacity-100" : "opacity-0"
      )}>
        <Text size="xs" className="text-slate-200 leading-relaxed">{description}</Text>
      </div>
    </div>
  )
}

function MethodKitCard({
  type,
  icon: Icon,
  title,
  subtitle,
  shortText,
  bullets,
  hoverText,
  accentColor,
}: {
  type: "method" | "kit"
  icon: React.ElementType
  title: string
  subtitle: string
  shortText: string
  bullets: string[]
  hoverText: string
  accentColor: "violet" | "sky"
}) {
  const [isHovered, setIsHovered] = useState(false)
  
  const colors = {
    violet: {
      glow: "from-violet-500/20 via-purple-500/20 to-violet-500/20",
      border: "border-violet-500/30 hover:border-violet-500/50",
      bg: "from-violet-950/50 to-purple-950/30",
      iconBg: "bg-violet-500/20",
      iconText: "text-violet-400",
      subtitleText: "text-violet-400",
      checkIcon: "text-violet-400",
    },
    sky: {
      glow: "from-sky-500/20 via-cyan-500/20 to-sky-500/20",
      border: "border-sky-500/30 hover:border-sky-500/50",
      bg: "from-sky-950/50 to-cyan-950/30",
      iconBg: "bg-sky-500/20",
      iconText: "text-sky-400",
      subtitleText: "text-sky-400",
      checkIcon: "text-sky-400",
    },
  }
  
  const c = colors[accentColor]

  return (
    <div className="relative">
      <div className={cn("absolute -inset-4 bg-gradient-to-r blur-3xl -z-10 rounded-3xl", c.glow)} />
      <div 
        className={cn(
          "rounded-2xl border bg-gradient-to-br p-6 transition-all duration-300 h-full cursor-pointer",
          "hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20",
          c.border,
          c.bg
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <Stack gap="md" className="h-full">
          <Row gap="md" align="start">
            <Center className={cn("h-11 w-11 rounded-xl shrink-0", c.iconBg, c.iconText)}>
              <Icon className="h-5 w-5" />
            </Center>
            <div>
              <Title size="h4" className="text-white">{title}</Title>
              <Text size="sm" className={cn("font-medium", c.subtitleText)}>{subtitle}</Text>
            </div>
          </Row>
          
          {/* Content swap on hover */}
          <div className="relative min-h-[5.5rem]">
            {/* Default state: short text + bullets */}
            <div className={cn(
              "transition-all duration-300 absolute inset-0",
              isHovered ? "opacity-0" : "opacity-100"
            )}>
              <Text size="sm" className="text-slate-300 leading-relaxed">
                {shortText}
              </Text>
              <Stack gap="xs" className="pt-2">
                {bullets.map((bullet, i) => (
                  <Text key={i} size="xs" className="text-slate-400 flex items-center gap-1.5">
                    <CheckIcon className={cn("h-3.5 w-3.5 shrink-0", c.checkIcon)} />
                    {bullet}
                  </Text>
                ))}
              </Stack>
            </div>
            
            {/* Hover state: expanded text */}
            <Text 
              size="sm" 
              className={cn(
                "text-slate-200 leading-relaxed transition-all duration-300 absolute inset-0",
                isHovered ? "opacity-100" : "opacity-0"
              )}
            >
              {hoverText}
            </Text>
          </div>
        </Stack>
      </div>
    </div>
  )
}

// =============================================================================
// WHY DEVELOPERS CHOOSE SECTION (Proof + Trust)
// =============================================================================

function WhyDevelopersChooseSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible["why-choose"]
  
  return (
    <Section
      id="why-choose"
      data-animate
      padding="xl"
      className="bg-background"
    >
      <Container size="xl">
        <Stack gap="xl">
          {/* Header */}
          <Stack gap="md" align="center" className="text-center">
            <Badge 
              size="hero"
              variant="outline" 
              className={cn(
                "border-rose-400/30 bg-rose-400/10 text-rose-500 dark:text-rose-400 transition-all duration-500",
                visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
              )}
            >
              <FlameIcon className="size-3.5 mr-1.5" />
              The Catalyst Advantage
            </Badge>

            <h2 className={cn(
              "text-4xl sm:text-5xl font-bold tracking-tight transition-all duration-700 delay-100",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Why Teams Choose Catalyst
            </h2>

            <Text 
              size="lg" 
              align="center" 
              className={cn(
                "max-w-2xl text-muted-foreground leading-relaxed transition-all duration-700 delay-200",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              <span className="text-foreground/80 font-medium">Speed without structure creates invisible risk. </span>
              Catalyst removes the hidden costs of fast AI development.
            </Text>
          </Stack>

          {/* Bento Grid - single column on mobile, hide some cards */}
          <div className={cn(
            "grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-700 delay-300",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Large card: Full Stack Toolkit */}
            <div className="md:col-span-2 md:row-span-2 rounded-2xl border bg-gradient-to-br from-slate-900 to-slate-800 p-6 md:p-8 text-white">
              <Stack gap="md" className="h-full">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400">
                    <LayoutGridIcon className="h-5 w-5" />
                  </Center>
                  <Text size="xs" weight="semibold" className="uppercase tracking-wider text-amber-400">Full Stack Toolkit</Text>
                </Row>
                
                <Stack gap="sm">
                  <Title size="h3" className="text-white">Everything You Need to Ship</Title>
                  <Text className="text-slate-300 leading-relaxed hidden md:block">
                    Most starter kits help you begin – very few help you finish.
                    Catalyst was designed with everyting teams need to move fast,
                    without creating future clean-up work.
                  </Text>
                  <Text size="sm" className="text-slate-400 italic hidden md:block">
                    Built to work with AI agents, not around them.
                  </Text>
                </Stack>
                
                {/* Feature grid - 2x2 on mobile too */}
                <div className="mt-auto grid grid-cols-2 gap-2 md:gap-3">
                  {[
                    { icon: GlobeIcon, label: "Marketing Site", desc: "Launch-ready. Add your story." },
                    { icon: LayoutDashboardIcon, label: "Dashboard App", desc: "Auth and settings wired." },
                    { icon: FileTextIcon, label: "Documentation", desc: "Self-service. Less support." },
                    { icon: PaletteIcon, label: "Room to Grow", desc: "Presentations, admin, and more." },
                  ].map((item) => (
                    <div key={item.label} className="rounded-lg border border-slate-600 bg-slate-800/80 p-2 md:p-3">
                      <Row gap="sm" align="center">
                        <item.icon className="h-4 w-4 text-slate-300 shrink-0" />
                        <Stack gap="none">
                          <Text size="sm" weight="medium" className="text-white">{item.label}</Text>
                          <Text size="xs" className="text-slate-400 hidden md:block">{item.desc}</Text>
                        </Stack>
                      </Row>
                    </div>
                  ))}
                </div>
              </Stack>
            </div>

            {/* Speed card - shown on mobile */}
            <div className="rounded-2xl border border-emerald-200/50 dark:border-emerald-500/20 bg-gradient-to-br from-emerald-50 to-teal-50/50 dark:from-emerald-950/30 dark:to-teal-950/20 p-5 md:p-6">
              <Stack gap="sm" className="h-full">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 shrink-0">
                    <RocketIcon className="h-5 w-5 md:h-6 md:w-6" />
                  </Center>
                  <Title size="h4">Ship in Hours, Not Weeks</Title>
                </Row>
                <Text size="sm" variant="muted">
                  Skip the boilerplate. POC before lunch.
                </Text>
                <Text size="sm" className="text-emerald-600 dark:text-emerald-400 italic hidden md:block">Because good decisions compound progress.</Text>
              </Stack>
            </div>

            {/* Battle-Tested card - shown on mobile too */}
            <div className="rounded-2xl border border-violet-200/50 dark:border-violet-500/20 bg-gradient-to-br from-violet-50 to-purple-50/50 dark:from-violet-950/30 dark:to-purple-950/20 p-5 md:p-6">
              <Stack gap="sm" className="h-full">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400 shrink-0">
                    <ShieldCheckIcon className="h-5 w-5 md:h-6 md:w-6" />
                  </Center>
                  <Title size="h4">Battle-Tested Code</Title>
                </Row>
                <Text size="sm" variant="muted">
                  Projects that hold up when real users arrive.
                </Text>
                <Stack gap="xs" className="mt-2 hidden md:flex">
                  <Row gap="xs" align="center">
                    <CheckCircleIcon className="h-3.5 w-3.5 text-violet-500" />
                    <Text size="xs" variant="muted">Production-tested patterns</Text>
                  </Row>
                  <Row gap="xs" align="center">
                    <CheckCircleIcon className="h-3.5 w-3.5 text-violet-500" />
                    <Text size="xs" variant="muted">Proven on enterprise projects</Text>
                  </Row>
                </Stack>
              </Stack>
            </div>

            {/* Built by Practitioners card - mobile only (duplicate for compact mobile layout) */}
            <div className="md:hidden rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-sky-50/50 dark:from-primary/10 dark:to-sky-950/20 p-5">
              <Stack gap="sm" className="h-full">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 rounded-xl bg-primary/10 text-primary shrink-0">
                    <UsersIcon className="h-5 w-5" />
                  </Center>
                  <Title size="h4">Built by Practitioners</Title>
                </Row>
                <Text size="sm" variant="muted">
                  15+ years of enterprise delivery experience.
                </Text>
              </Stack>
            </div>

            {/* Production Patterns card - hide on mobile */}
            <div className="hidden md:block md:col-span-2 rounded-2xl border bg-background p-6">
              <Grid cols={2} gap="lg" className="h-full">
                <Stack gap="md">
                  <Row gap="sm" align="center">
                    <Center className="h-10 w-10 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400">
                      <LayoutGridIcon className="h-5 w-5" />
                    </Center>
                    <Title size="h4">Production Patterns</Title>
                  </Row>
                  <Text size="sm" variant="muted" leading="relaxed">
                    Complete reference implementations ready to adapt.
                    AI can use what you need, and remove what you don't.
                  </Text>
                  <Row gap="sm" className="flex-wrap">
                    <Badge variant="secondary" className="text-xs bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50">User Login</Badge>
                    <Badge variant="secondary" className="text-xs bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800/50">Apps & Websites</Badge>
                    <Badge variant="secondary" className="text-xs bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800/50">Design System</Badge>
                    <Badge variant="secondary" className="text-xs bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/50">Complex Forms</Badge>
                    <Badge variant="secondary" className="text-xs bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-300 border-teal-200 dark:border-teal-800/50">Rich Navigation</Badge>
                    <Badge variant="secondary" className="text-xs bg-violet-50 dark:bg-violet-950/30 text-violet-700 dark:text-violet-300 border-violet-200 dark:border-violet-800/50">Dark Mode</Badge>
                    <Badge variant="secondary" className="text-xs bg-sky-50 dark:bg-sky-950/30 text-sky-700 dark:text-sky-300 border-sky-200 dark:border-sky-800/50">Documentation</Badge>
                    <Badge variant="secondary" className="text-xs bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/50">Mobile Ready</Badge>
                    <Badge variant="secondary" className="text-xs bg-amber-50 dark:bg-amber-950/30 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/50">+ more</Badge>
                  </Row>
                </Stack>
                
                <Stack gap="md">
                  <Row gap="sm" align="center">
                    <Center className="h-10 w-10 rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400">
                      <ShieldCheckIcon className="h-5 w-5" />
                    </Center>
                    <Title size="h4">Enterprise Quality</Title>
                  </Row>
                  <Text size="sm" variant="muted" leading="relaxed">
                    Built the way large teams build software. Clean structure, consistent patterns, and code that scales.
                  </Text>
                  {/* Mini code preview */}
                  <div className="rounded-lg border bg-slate-50 dark:bg-slate-900 p-3 font-mono text-xs mt-auto">
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="h-2 w-2 rounded-full bg-red-400" />
                      <div className="h-2 w-2 rounded-full bg-yellow-400" />
                      <div className="h-2 w-2 rounded-full bg-green-400" />
                    </div>
                    <div className="text-slate-500">
                      <span className="text-violet-500">interface</span> User {"{"}
                    </div>
                    <div className="text-slate-500 pl-3">
                      name: <span className="text-sky-500">string</span>;
                    </div>
                    <div className="text-slate-500 pl-3">
                      role: <span className="text-sky-500">Role</span>;
                    </div>
                    <div className="text-slate-500">{"}"}</div>
                  </div>
                </Stack>
              </Grid>
            </div>

            {/* Built by Practitioners - hide on mobile */}
            <div className="hidden md:block rounded-2xl border border-primary/20 bg-gradient-to-br from-primary/5 to-sky-50/50 dark:from-primary/10 dark:to-sky-950/20 p-6">
              <Stack gap="md" className="h-full">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 rounded-xl bg-primary/10 text-primary">
                    <UsersIcon className="h-5 w-5" />
                  </Center>
                  <Title size="h4">Built by Practitioners</Title>
                </Row>
                <Text size="sm" variant="muted" leading="relaxed">
                  Developed through real client delivery by <a href="https://weareriver.nz" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">RIVER&nbsp;Group</a>,
                  following 15+ years delivering high&#8209;impact digital solutions.
                </Text>
                <Stack gap="xs">
                  <Row gap="xs" align="center">
                    <CheckCircleIcon className="h-3.5 w-3.5 text-primary" />
                    <Text size="xs" variant="muted">15+ years digital innovation</Text>
                  </Row>
                  <Row gap="xs" align="center">
                    <CheckCircleIcon className="h-3.5 w-3.5 text-primary" />
                    <Text size="xs" variant="muted">500+ delivered projects</Text>
                  </Row>
                  <Row gap="xs" align="center">
                    <CheckCircleIcon className="h-3.5 w-3.5 text-primary" />
                    <Text size="xs" variant="muted">Enterprise-grade patterns</Text>
                  </Row>
                </Stack>
              </Stack>
            </div>
          </div>
        </Stack>
      </Container>
    </Section>
  )
}

// =============================================================================
// HOW IT WORKS SECTION
// =============================================================================

function HowItWorksSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible["how-it-works"]

  return (
    <Section
      id="how-it-works"
      data-animate
      padding="lg"
      className="overflow-hidden"
    >
      <Container size="xl">
        {/* Stack on mobile, side-by-side on desktop */}
        <Grid cols={2} gap="lg" className="items-center lg:gap-xl">
          {/* Left side - Content */}
          <Stack gap="md" className={cn(
            "transition-all duration-700",
            visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          )}>
            <Title size="h2">
              How it Works
            </Title>
            
            <Text variant="muted" leading="relaxed" className="hidden md:block">
              From idea to proof to production – without losing alignment.
            </Text>
            
            <Tabs defaultValue="delivery" className="w-full">
              <TabsList className="w-fit">
                <TabsTrigger value="delivery">
                  <RefreshCwIcon className="h-4 w-4 md:mr-2" />
                  <span className="md:hidden text-xs">Delivery</span>
                  <span className="hidden md:inline">Delivery Cycle</span>
                </TabsTrigger>
                <TabsTrigger value="stages">
                  <LayersIcon className="h-4 w-4 md:mr-2" />
                  <span className="md:hidden text-xs">Stages</span>
                  <span className="hidden md:inline">Stage Progression</span>
                </TabsTrigger>
                <TabsTrigger value="outputs">
                  <PackageIcon className="h-4 w-4 md:mr-2" />
                  <span className="md:hidden text-xs">Outcome</span>
                  <span className="hidden md:inline">The Outcome</span>
                </TabsTrigger>
              </TabsList>
              
              {/* Tab 1: Delivery Cycle */}
              <TabsContent value="delivery" className="pt-4 md:pt-6">
                <div className="md:min-h-[420px]">
                  <Text variant="muted" leading="relaxed" className="mb-4 md:mb-6 hidden md:block">
                    You don&apos;t ship and hope it&apos;s right. You ship proof, review it together, and refine before you&apos;ve overcommitted.
                  </Text>
                  
                  {/* Vertical Stepper */}
                  <Stack gap="none" className="relative">
                    {/* Connecting line - multi-color gradient */}
                    <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-gradient-to-b from-sky-400 via-violet-400 via-amber-400 to-emerald-400 rounded-full" />
                    
                    <StepperItem 
                      icon={ClipboardListIcon}
                      title="Brief"
                      description="Define the problem worth solving and what success looks like for this cycle."
                      color="sky"
                    />
                    <StepperItem 
                      icon={HammerIcon}
                      title="Build"
                      description="AI generates a working proof – real UI, real flows, not diagrams."
                      color="violet"
                    />
                    <StepperItem 
                      icon={EyeIcon}
                      title="Review"
                      description="Stakeholders react to something tangible, early and in context."
                      color="amber"
                      emphasized
                    />
                    <StepperItem 
                      icon={RefreshCwIcon}
                      title="Refine"
                      description="Decisions are captured, direction is locked, and the next cycle is clear."
                      color="emerald"
                      isLast
                    />
                  </Stack>
                  
                  {/* Supporting callouts - show only 1 on mobile */}
                  <Row gap="md" className="mt-4 md:mt-6 pt-4 border-t border-border/50 flex-wrap">
                    <SupportCallout icon={ZapIcon} text="Runs in days, not months" />
                    <span className="hidden md:contents">
                      <SupportCallout icon={TargetIcon} text="Proof before commitment" />
                      <SupportCallout icon={LockIcon} text="Decisions don't drift" />
                    </span>
                  </Row>
                </div>
              </TabsContent>
              
              {/* Tab 2: Stage Progression */}
              <TabsContent value="stages" className="pt-4 md:pt-6">
                <div className="md:min-h-[420px]">
                  <Text variant="muted" leading="relaxed" className="mb-4 md:mb-6 hidden md:block">
                    Start simple, then upgrade deliberately when the value is proven.
                  </Text>
                  
                  {/* Stage progression */}
                  <Stack gap="none" className="relative">
                    {/* Connecting line - multi-color gradient */}
                    <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-gradient-to-b from-amber-400 via-sky-400 via-violet-400 to-emerald-400 rounded-full" />
                    
                    <StepperItem 
                      icon={CircleDotIcon}
                      title="POC"
                      description="Validate the idea with a real, working example."
                      color="amber"
                    />
                    <StepperItem 
                      icon={PlayIcon}
                      title="MVP"
                      description="Test with users. Real feedback, core flows working."
                      color="sky"
                    />
                    <StepperItem 
                      icon={TrendingUpIcon}
                      title="MMP"
                      description="Public launch. Polished, reliable, ready to scale."
                      color="violet"
                    />
                    <StepperItem 
                      icon={RocketIcon}
                      title="PROD"
                      description="Stability & scale. Operate with confidence."
                      color="emerald"
                      isLast
                    />
                  </Stack>
                  
                  {/* Supporting callouts - show only 1 on mobile */}
                  <Row gap="md" className="mt-4 md:mt-6 pt-4 border-t border-border/50 flex-wrap">
                    <SupportCallout icon={LayersIcon} text="No throwaway work" />
                    <span className="hidden md:contents">
                      <SupportCallout icon={ShieldCheckIcon} text="Upgrade when it earns it" />
                      <SupportCallout icon={CheckCircleIcon} text="Clear exit criteria" />
                    </span>
                  </Row>
                </div>
              </TabsContent>
              
              {/* Tab 3: What You Produce */}
              <TabsContent value="outputs" className="pt-4 md:pt-6">
                <div className="md:min-h-[420px]">
                  <Text variant="muted" leading="relaxed" className="mb-4 md:mb-6 hidden md:block">
                    Every Catalyst cycle produces clear, usable outputs – not just progress.
                  </Text>
                  
                  {/* Output list */}
                  <Stack gap="none" className="relative">
                    {/* Connecting line - multi-color gradient */}
                    <div className="absolute left-4 top-8 bottom-8 w-0.5 bg-gradient-to-b from-emerald-400 via-sky-400 via-violet-400 to-amber-400 rounded-full" />
                    
                    <StepperItem 
                      icon={PlayIcon}
                      title="Working Proof"
                      description="A clickable, real example people can react to."
                      color="emerald"
                    />
                    <StepperItem 
                      icon={FileTextIcon}
                      title="Decisions Captured"
                      description="What was agreed, why it matters, and what's next."
                      color="sky"
                    />
                    <StepperItem 
                      icon={CompassIcon}
                      title="Clear Next Step"
                      description="A scoped, intentional plan for the next cycle."
                      color="violet"
                    />
                    <StepperItem 
                      icon={ListChecksIcon}
                      title="Upgrade Checklist"
                      description="When moving stages, you know exactly what to add."
                      color="amber"
                      isLast
                    />
                  </Stack>
                  
                  {/* Supporting callouts - show only 1 on mobile */}
                  <Row gap="md" className="mt-4 md:mt-6 pt-4 border-t border-border/50 flex-wrap">
                    <SupportCallout icon={CheckIcon} text="Nothing hidden in chat logs" />
                    <span className="hidden md:contents">
                      <SupportCallout icon={CheckIcon} text="Nothing lost between cycles" />
                      <SupportCallout icon={CheckIcon} text="Nothing accidental" />
                    </span>
                  </Row>
                </div>
              </TabsContent>
            </Tabs>
          </Stack>

          {/* Right side - Floating Visual (hidden on mobile) */}
          <div className={cn(
            "hidden md:block relative transition-all duration-700 delay-200",
            visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          )}>
            <DeliveryLoopVisual />
          </div>
        </Grid>
      </Container>
    </Section>
  )
}

function StepperItem({ 
  icon: Icon, 
  title, 
  description,
  color = "emerald",
  isLast = false,
  emphasized = false
}: { 
  icon: React.ElementType
  title: string
  description: string
  color?: "sky" | "violet" | "amber" | "emerald"
  isLast?: boolean
  emphasized?: boolean
}) {
  const colorStyles = {
    sky: "bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400",
    violet: "bg-violet-100 dark:bg-violet-900/50 text-violet-600 dark:text-violet-400",
    amber: "bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400",
    emerald: "bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400",
  }
  
  const emphasizedRing = {
    sky: "ring-2 ring-sky-300 dark:ring-sky-700",
    violet: "ring-2 ring-violet-300 dark:ring-violet-700",
    amber: "ring-2 ring-amber-300 dark:ring-amber-700",
    emerald: "ring-2 ring-emerald-300 dark:ring-emerald-700",
  }
  
  return (
    <div className={cn("relative pl-12", !isLast && "pb-5")}>
      {/* Icon circle */}
      <Center className={cn(
        "absolute left-0 h-8 w-8 rounded-full z-10",
        colorStyles[color],
        emphasized && emphasizedRing[color]
      )}>
        <Icon className="h-4 w-4" />
      </Center>
      {/* Content */}
      <div className="pt-0.5">
        <Text weight="semibold" className="text-foreground">{title}</Text>
        <Text size="sm" variant="muted" className="mt-0.5">{description}</Text>
      </div>
    </div>
  )
}

function SupportCallout({ icon: Icon, text }: { icon: React.ElementType; text: string }) {
  return (
    <Row gap="xs" align="center" className="text-muted-foreground">
      <Icon className="h-3.5 w-3.5 text-primary/70" />
      <Text size="sm">{text}</Text>
    </Row>
  )
}

function DeliveryLoopVisual() {
  return (
    <div className="relative py-10 px-6 group">
      {/* Floating badge - top right, no rotation */}
      <div className="absolute top-2 right-2 z-20 animate-float-badge">
        <div className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-background border border-border shadow-lg transition-colors duration-300 group-hover:border-rose-400">
          <FlameIcon className="h-4 w-4 text-rose-500" />
          <Text size="sm" weight="medium">Production Ready</Text>
        </div>
      </div>
      
      {/* Outer card container - darker background for contrast */}
      <div className="relative rounded-3xl border border-border/50 bg-muted/30 shadow-2xl p-6 animate-float-gentle">
        
        {/* Inner card 1 - Top card with icon and skeleton lines */}
        {/* On hover: moves up and slightly left */}
        <div className="rounded-xl border border-border/40 bg-background shadow-sm p-5 mb-5 transition-transform duration-300 ease-out group-hover:-translate-y-2 group-hover:-translate-x-1">
          <div className="flex items-start gap-4">
            {/* Blue icon placeholder */}
            <div className="w-14 h-14 rounded-xl bg-sky-100 dark:bg-sky-900/30 shrink-0" />
            {/* Text skeleton lines */}
            <div className="flex-1 space-y-3 pt-1">
              <div className="h-3.5 w-3/4 rounded-full bg-muted-foreground/25" />
              <div className="h-3 w-full rounded-full bg-muted-foreground/15" />
              <div className="h-3 w-5/6 rounded-full bg-muted-foreground/10" />
            </div>
          </div>
        </div>
        
        {/* Inner card 2 - Bottom card with grid, offset left */}
        {/* On hover: moves up and slightly right with delay */}
        <div className="rounded-xl border border-border/40 bg-background shadow-sm p-5 ml-4 transition-transform duration-300 ease-out delay-100 group-hover:-translate-y-2 group-hover:translate-x-1">
          {/* Card header row */}
          <div className="flex items-center justify-between mb-4">
            <div className="h-3 w-28 rounded-full bg-muted-foreground/20" />
            <div className="w-3.5 h-3.5 rounded-full bg-emerald-400" />
          </div>
          {/* Two column grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="h-20 rounded-lg border border-border/30 bg-muted/20" />
            <div className="h-20 rounded-lg border border-border/30 bg-muted/20" />
          </div>
        </div>
        
      </div>
      
      {/* Subtle gradient orb behind */}
      <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-full bg-gradient-to-br from-primary/10 to-sky-500/10 blur-3xl -z-10" />
    </div>
  )
}

// =============================================================================
// POWERED BY GIANTS SECTION
// =============================================================================

const techStack = [
  {
    name: "Next.js 16",
    reason: "Your app loads instantly and handles traffic spikes without breaking a sweat.",
    icon: ZapIcon,
    color: "text-foreground",
    bgColor: "bg-foreground/10",
  },
  {
    name: "React 19",
    reason: "The interface stays smooth and responsive, even during complex operations.",
    icon: CpuIcon,
    color: "text-sky-500",
    bgColor: "bg-sky-500/10",
  },
  {
    name: "shadcn+tailwind",
    reason: "Beautiful, accessible components you fully own. Customize anything, no vendor lock-in.",
    icon: BoxIcon,
    color: "text-violet-500",
    bgColor: "bg-violet-500/10",
  },
  {
    name: "TypeScript",
    reason: "Bugs get caught before users see them. Your AI assistant reads your code perfectly.",
    icon: ShieldCheckIcon,
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
]

function PoweredByGiantsSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible["powered-by"]
  
  return (
    <Section
      id="powered-by"
      data-animate
      padding="md"
      className="bg-muted/20 border-y"
    >
      <Container size="xl">
        <Stack gap="lg" align="center">
          <Stack gap="sm" align="center" className="text-center max-w-2xl">
            <Title size="h2" align="center" className={cn(
              "transition-all duration-700",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Powered by Giants
            </Title>
            <Text variant="muted" align="center" className={cn(
              "transition-all duration-700 delay-100",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Industry leading and AI-ready, so you can scale from prototype to production.
            </Text>
          </Stack>
          
          {/* Tech cards - 2 cols on mobile, 4 on desktop. Row layout on mobile */}
          <Grid cols={4} gap="sm" className={cn(
            "w-full lg:gap-md transition-all duration-700 delay-200",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {techStack.map((tech, i) => {
              const Icon = tech.icon
              return (
                <div 
                  key={tech.name}
                  className="group relative bg-background rounded-xl border p-4 md:p-5 md:text-center md:hover:shadow-lg md:hover:-translate-y-1 transition-all duration-300 cursor-pointer md:min-h-[8rem]"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  {/* Mobile: Row layout */}
                  <Row gap="sm" align="center" className="md:hidden">
                    <Center className={cn("h-10 w-10 rounded-xl shrink-0", tech.bgColor)}>
                      <Icon className={cn("h-5 w-5", tech.color)} />
                    </Center>
                    <Text size="sm" weight="bold">{tech.name}</Text>
                  </Row>
                  
                  {/* Desktop: Stack layout with hover */}
                  <Stack gap="sm" align="center" className="hidden md:flex md:absolute md:inset-5 transition-opacity duration-300 md:group-hover:opacity-0">
                    <Center className={cn("h-12 w-12 rounded-xl", tech.bgColor)}>
                      <Icon className={cn("h-6 w-6", tech.color)} />
                    </Center>
                    <Text size="lg" weight="bold">{tech.name}</Text>
                  </Stack>
                  
                  {/* Hover state - reason text only (hidden on mobile) */}
                  <div className="hidden md:flex absolute inset-5 items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Text size="sm" align="center" className="text-foreground leading-relaxed">
                      {tech.reason}
                    </Text>
                  </div>
                </div>
              )
            })}
          </Grid>
        </Stack>
      </Container>
    </Section>
  )
}

// =============================================================================
// AI-NATIVE WORKFLOW SECTION
// =============================================================================

function AINativeWorkflowSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible["ai-native"]
  
  return (
    <Section
      id="ai-native"
      data-animate
      padding="lg"
      className="bg-slate-950 text-white overflow-hidden"
    >
      <Container size="xl">
        {/* Stack on mobile, side-by-side on desktop */}
        <Grid cols={2} gap="lg" className="items-center">
          {/* Left side - Content */}
          <Stack gap="md" className={cn(
            "transition-all duration-700",
            visible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          )}>
            <Badge 
              size="hero"
              variant="outline" 
              className="w-fit border-sky-500/30 bg-sky-500/10 text-sky-500 dark:text-sky-400"
            >
              <BotIcon className="size-3.5 mr-1.5" />
              AI-Native Workflow
            </Badge>
            
            <Title size="h2" className="text-white">
              AI That Knows Your Project
            </Title>
            
            <Text className="text-slate-300 leading-relaxed hidden md:block">
              The included <code className="px-2 py-0.5 rounded bg-slate-800 text-sky-400 font-mono text-sm">AGENTS.md</code> 
              &nbsp;file gives Claude, Cursor, and Copilot instant context about coding architecture.
              The included <code className="px-2 py-0.5 rounded bg-slate-800 text-sky-400 font-mono text-sm">/specs</code>
              &nbsp;give them context about your project vision and requirements.
            </Text>
            <Text className="text-slate-300 leading-relaxed md:hidden">
              <code className="px-2 py-0.5 rounded bg-slate-800 text-sky-400 font-mono text-sm">AGENTS.md</code> gives AI context about your project.
            </Text>
            
            <Stack gap="sm" className="pt-2">
              <Row gap="md" align="center">
                <Center className="h-10 w-10 rounded-xl bg-sky-500/20 text-sky-400 shrink-0">
                  <BotIcon className="h-5 w-5" />
                </Center>
                <Stack gap="xs">
                  <Text weight="semibold" className="text-white">Context-Aware Coding</Text>
                  <Text size="sm" className="text-slate-400">
                    AI knows your project structure and vision.
                  </Text>
                </Stack>
              </Row>
              <Row gap="md" align="center">
                <Center className="h-10 w-10 rounded-xl bg-violet-500/20 text-violet-400 shrink-0">
                  <LayersIcon className="h-5 w-5" />
                </Center>
                <Stack gap="xs">
                  <Text weight="semibold" className="text-white">Consistent Output</Text>
                  <Text size="sm" className="text-slate-400">
                    AI follows production-ready code conventions.
                  </Text>
                </Stack>
              </Row>
            </Stack>
          </Stack>
          
          {/* Right side - Code Visual (hidden on mobile) */}
          <div className={cn(
            "hidden md:block relative transition-all duration-700 delay-200",
            visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          )}>
            <AgentsMdVisual />
          </div>
        </Grid>
      </Container>
    </Section>
  )
}

function AgentsMdVisual() {
  return (
    <div className="relative">
      {/* Terminal window */}
      <div className="rounded-xl border border-slate-700 bg-slate-900 shadow-2xl overflow-hidden">
        {/* Header */}
        <Row gap="sm" className="border-b border-slate-700 bg-slate-800/50 px-4 py-3">
          <div className="h-3 w-3 rounded-full bg-red-500/80" />
          <div className="h-3 w-3 rounded-full bg-yellow-500/80" />
          <div className="h-3 w-3 rounded-full bg-green-500/80" />
          <Text size="xs" className="ml-2 text-slate-500 font-mono"># AGENTS.md</Text>
        </Row>
        
        {/* Content */}
        <div className="p-6 font-mono text-sm space-y-4">
          {/* Purpose */}
          <div>
            <Text size="sm" className="text-violet-400">## Project Overview</Text>
            <Text size="sm" className="text-slate-400 mt-1">
              A method + kit for shipping the <span className="text-sky-400">right thing</span>, fast<span className="animate-cursor-blink">|</span>
            </Text>
          </div>
          
          {/* Read First */}
          <div>
            <Text size="sm" className="text-violet-400">## Read First</Text>
            <Stack gap="xs" className="mt-1 text-slate-400">
              <Text size="sm">- Scan <span className="text-sky-400">/specs</span> before writing new code</Text>
              <Text size="sm">- Prefer existing components and patterns</Text>
              <Text size="sm">- Ask when intent is unclear</Text>
            </Stack>
          </div>
          
          {/* How to Think */}
          <div>
            <Text size="sm" className="text-violet-400">## Optimise For</Text>
            <Stack gap="xs" className="mt-1 text-slate-400">
              <Text size="sm"><span className="text-amber-400">1.</span> Clarity</Text>
              <Text size="sm"><span className="text-amber-400">2.</span> Consistency</Text>
              <Text size="sm"><span className="text-amber-400">3.</span> Speed</Text>
            </Stack>
          </div>
        </div>
      </div>
      
      {/* Decorative glow */}
      <div className="absolute -inset-4 bg-gradient-to-r from-sky-500/20 via-violet-500/20 to-sky-500/20 blur-3xl -z-10 rounded-3xl" />
    </div>
  )
}

// =============================================================================
// TWO WAYS TO START SECTION
// =============================================================================

function TwoWaysToStartSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible.start
  
  return (
    <Section
      id="start"
      data-animate
      padding="lg"
      className={cn(
        "hidden md:block bg-muted/20 transition-all duration-700",
        visible ? "opacity-100" : "opacity-0 translate-y-8"
      )}
    >
      <Container size="xl">
        <Stack gap="lg">
          <Stack gap="sm" align="center" className="text-center max-w-3xl mx-auto">
            <Title size="h2" align="center">Where to Start</Title>
            <Text variant="muted" align="center">
              Some teams need to proof fast, others need clarity first. Catalyst supports both.
            </Text>
          </Stack>

          {/* Stack on mobile, 2 cols on desktop */}
          <Grid cols={2} gap="md" className={cn(
            "lg:gap-lg transition-all duration-700 delay-200",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Proof-First */}
            <div className="group relative rounded-2xl border-2 border-amber-200 dark:border-amber-800/50 bg-amber-50 dark:bg-amber-950/20 p-5 md:p-6 md:hover:shadow-lg md:hover:-translate-y-1 transition-all duration-300 cursor-pointer md:min-h-[15rem]">
              {/* Default state - always visible on mobile */}
              <Stack gap="sm" className="md:absolute md:inset-6 transition-opacity duration-300 md:group-hover:opacity-0">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 shrink-0">
                    <ZapIcon className="h-5 w-5 md:h-6 md:w-6" />
                  </Center>
                  <div>
                    <Title size="h4" className="md:text-xl">Proof-First</Title>
                    <Text size="sm" className="text-amber-600 dark:text-amber-400 font-medium">&quot;I need to move now&quot;</Text>
                  </div>
                </Row>
                <Text size="sm" variant="muted" leading="relaxed" className="hidden md:block">
                  Start building immediately. Let the proof surface questions. Capture decisions as you make them.
                </Text>
                <div className="hidden md:block mt-auto rounded-lg px-4 py-2 bg-amber-100/50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm">
                  <strong>Best for:</strong> Tight deadlines, exploration, validating assumptions
                </div>
              </Stack>
              
              {/* Hover state - steps (hidden on mobile) */}
              <Stack gap="sm" className="hidden md:flex absolute inset-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 justify-center">
                <Text size="sm" weight="semibold" className="text-amber-700 dark:text-amber-300 mb-1">Build for proof:</Text>
                <ol className="space-y-2">
                  {["Clone the kit", "Pick a surface (web/app/deck)", "Build the proof", "Capture feedback", "Refine and iterate"].map((step, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-amber-100 dark:bg-amber-900/50 text-xs font-bold text-amber-700 dark:text-amber-300">
                        {i + 1}
                      </span>
                      <Text size="sm">{step}</Text>
                    </li>
                  ))}
                </ol>
              </Stack>
            </div>

            {/* Intent-First */}
            <div className="group relative rounded-2xl border-2 border-sky-200 dark:border-sky-800/50 bg-sky-50 dark:bg-sky-950/20 p-5 md:p-6 md:hover:shadow-lg md:hover:-translate-y-1 transition-all duration-300 cursor-pointer md:min-h-[15rem]">
              {/* Default state - always visible on mobile */}
              <Stack gap="sm" className="md:absolute md:inset-6 transition-opacity duration-300 md:group-hover:opacity-0">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-sky-100 dark:bg-sky-900/50 text-sky-600 dark:text-sky-400 shrink-0">
                    <TargetIcon className="h-5 w-5 md:h-6 md:w-6" />
                  </Center>
                  <div>
                    <Title size="h4" className="md:text-xl">Intent-First</Title>
                    <Text size="sm" className="text-sky-600 dark:text-sky-400 font-medium">&quot;I need clarity first&quot;</Text>
                  </div>
                </Row>
                <Text size="sm" variant="muted" leading="relaxed" className="hidden md:block">
                  Start with a brief. Align stakeholders on vision and constraints before writing code.
                </Text>
                <div className="hidden md:block mt-auto rounded-lg px-4 py-2 bg-sky-100/50 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 text-sm">
                  <strong>Best for:</strong> Stakeholder buy-in, complex projects, team alignment
                </div>
              </Stack>
              
              {/* Hover state - steps (hidden on mobile) */}
              <Stack gap="sm" className="hidden md:flex absolute inset-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 justify-center">
                <Text size="sm" weight="semibold" className="text-sky-700 dark:text-sky-300 mb-1">Build for clarity:</Text>
                <ol className="space-y-2">
                  {["Define the brief", "Clarify success", "Create Vision + Architecture", "Build the prototype", "Review and iterate"].map((step, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sky-100 dark:bg-sky-900/50 text-xs font-bold text-sky-700 dark:text-sky-300">
                        {i + 1}
                      </span>
                      <Text size="sm">{step}</Text>
                    </li>
                  ))}
                </ol>
              </Stack>
            </div>
          </Grid>
        </Stack>
      </Container>
    </Section>
  )
}

// =============================================================================
// WHO IT'S FOR SECTION
// =============================================================================

function WhoItsForSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible.who
  const [activePersona, setActivePersona] = useState(0)
  
  const personas = [
    {
      label: "Delivery Leads",
      icon: RocketIcon,
      tagline: "Move fast without breaking governance",
      description: "You're accountable for outcomes, timelines, and quality. Catalyst gives you AI velocity with enterprise-grade artefacts—vision docs, decision logs, and handover-ready code.",
      color: "sky",
    },
    {
      label: "Solo Builders",
      icon: CodeIcon,
      tagline: "From vibe code to production code",
      description: "AI gets you started fast, but real apps need auth, databases, and architecture that scales. Catalyst is the foundation that takes you from demo to deployed.",
      color: "violet",
    },
    {
      label: "Agencies",
      icon: UsersIcon,
      tagline: "Standardise the 90%, customise the 10%",
      description: "Every client project shouldn't start from zero. Catalyst gives your team a consistent foundation and method, so you can focus on what makes each client unique.",
      color: "emerald",
    },
  ]
  
  const current = personas[activePersona]
  const Icon = current.icon
  
  return (
    <Section
      id="who"
      data-animate
      padding="lg"
      className="bg-muted/20"
    >
      <Container size="lg">
        <Stack gap="lg" align="center">
          <Stack gap="sm" align="center" className="text-center max-w-2xl">
            <Title size="h2" className={cn(
              "transition-all duration-700 delay-100",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Built for Delivery
            </Title>
            <Text variant="muted" className={cn(
              "transition-all duration-700 delay-150",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Catalyst is for people who need to deliver real outcomes, not just demos.
            </Text>
          </Stack>
          
          {/* Persona selector */}
          <Row gap="sm" className={cn(
            "flex-wrap justify-center transition-all duration-700 delay-200",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            {personas.map((persona, i) => {
              const PersonaIcon = persona.icon
              return (
                <button
                  key={persona.label}
                  onClick={() => setActivePersona(i)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2.5 rounded-full border transition-all duration-300 cursor-pointer",
                    activePersona === i 
                      ? cn(
                          "border-transparent text-white",
                          persona.color === "sky" && "bg-sky-500",
                          persona.color === "violet" && "bg-violet-500",
                          persona.color === "emerald" && "bg-emerald-500",
                        )
                      : "border-border bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                  )}
                >
                  <PersonaIcon className="h-4 w-4" />
                  <span className="text-sm font-medium">{persona.label}</span>
                </button>
              )
            })}
          </Row>
          
          {/* Hero card */}
          <div className={cn(
            "w-full max-w-3xl p-6 md:p-12 rounded-3xl border bg-background transition-all duration-500",
            current.color === "sky" && "border-sky-200 dark:border-sky-800/50",
            current.color === "violet" && "border-violet-200 dark:border-violet-800/50",
            current.color === "emerald" && "border-emerald-200 dark:border-emerald-800/50",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Mobile: left-aligned row. Desktop: centered stack */}
            <Row gap="md" align="start" className="md:hidden">
              <Center className={cn(
                "h-12 w-12 rounded-xl shrink-0 transition-colors duration-300",
                current.color === "sky" && "bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400",
                current.color === "violet" && "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400",
                current.color === "emerald" && "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
              )}>
                <Icon className="h-6 w-6" />
              </Center>
              
              <Stack gap="xs">
                <Title size="h4" className={cn(
                  "transition-colors duration-300",
                  current.color === "sky" && "text-sky-600 dark:text-sky-400",
                  current.color === "violet" && "text-violet-600 dark:text-violet-400",
                  current.color === "emerald" && "text-emerald-600 dark:text-emerald-400",
                )}>
                  {current.tagline}
                </Title>
                <Text size="sm" variant="muted" className="leading-relaxed">
                  {current.description}
                </Text>
              </Stack>
            </Row>
            
            {/* Desktop: centered layout */}
            <Stack gap="lg" align="center" className="text-center hidden md:flex">
              <Center className={cn(
                "h-16 w-16 rounded-2xl transition-colors duration-300",
                current.color === "sky" && "bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400",
                current.color === "violet" && "bg-violet-100 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400",
                current.color === "emerald" && "bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400",
              )}>
                <Icon className="h-8 w-8" />
              </Center>
              
              <Stack gap="sm" align="center">
                <Title size="h3" className={cn(
                  "transition-colors duration-300",
                  current.color === "sky" && "text-sky-600 dark:text-sky-400",
                  current.color === "violet" && "text-violet-600 dark:text-violet-400",
                  current.color === "emerald" && "text-emerald-600 dark:text-emerald-400",
                )}>
                  {current.tagline}
                </Title>
                <Text size="lg" variant="muted" className="leading-relaxed max-w-xl">
                  {current.description}
                </Text>
              </Stack>
            </Stack>
          </div>
        </Stack>
      </Container>
    </Section>
  )
}

// =============================================================================
// PRICING FOOTER SECTION
// =============================================================================

function PricingFooterSection({ isVisible }: { isVisible: Record<string, boolean> }) {
  const visible = isVisible.pricing
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  
  return (
    <Section
      id="pricing"
      data-animate
      className="bg-slate-950 text-white pt-20 pb-12"
    >
      <Container size="xl">
        <Stack gap="xl">
          {/* Header */}
          <Stack gap="md" align="center" className="text-center">
            <Badge 
              size="hero"
              variant="outline" 
              className={cn(
                "border-sky-400/30 bg-sky-400/10 text-sky-400 transition-all duration-500",
                visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
              )}
            >
              <SparklesIcon className="size-3.5 mr-1.5" />
              Choose Your Path
            </Badge>

            <h2 className={cn(
              "text-4xl sm:text-5xl font-bold tracking-tight text-white transition-all duration-700 delay-100",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}>
              Ready to ship?
            </h2>

            <Text 
              size="lg" 
              align="center" 
              className={cn(
                "max-w-2xl text-slate-400 leading-relaxed transition-all duration-700 delay-200",
                visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
            >
              Open source and free to start. Scale with Pro when you need more.
            </Text>
          </Stack>

          {/* Private Access Notice */}
          <div className={cn(
            "text-center py-4 px-6 rounded-xl border border-amber-500/30 bg-amber-500/5",
            "transition-all duration-700 delay-250",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          )}>
            <Row gap="md" justify="center" align="center" className="flex-wrap">
              <Badge variant="outline" className="border-amber-500/50 bg-amber-500/10 text-amber-400">
                <LockIcon className="h-3 w-3 mr-1.5" />
                Private Access
              </Badge>
              <Text size="sm" className="text-slate-400">
                Catalyst is currently in private beta. 
                <a 
                  href={config.vendor.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sky-400 hover:text-sky-300 ml-1 underline underline-offset-2"
                >
                  Contact {config.vendor.name} for early access →
                </a>
              </Text>
            </Row>
          </div>

          {/* Pricing Cards - 1 col on mobile, 3 on desktop. Show only Pro on mobile with link to see all */}
          <Grid cols={3} gap="md" className={cn(
            "transition-all duration-700 delay-300",
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            {/* Community - Free */}
            <div 
              className={cn(
                "relative rounded-2xl border border-slate-700 bg-slate-900/50 p-5 md:p-6 transition-all duration-300 h-full",
                hoveredCard === "community" ? "border-slate-500 md:scale-[1.02] shadow-xl" : "hover:border-slate-600"
              )}
              onMouseEnter={() => setHoveredCard("community")}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Stack gap="md" className="h-full">
                <Row gap="md" align="center" className="flex-wrap">
                  <Stack gap="xs">
                    <Text size="sm" weight="semibold" className="uppercase tracking-wider text-slate-500">Community</Text>
                    <Row gap="sm" align="baseline">
                      <span className="text-3xl md:text-4xl font-bold text-white">Free</span>
                      <Text size="sm" className="text-slate-500">forever</Text>
                    </Row>
                  </Stack>
                  {/* Mobile CTA inline */}
                  <Button
                    nativeButton={false}
                    size="sm"
                    className="md:hidden ml-auto bg-transparent border border-slate-500 text-white"
                    render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                  >
                    Get Free
                  </Button>
                </Row>
                
                <Text size="sm" className="text-slate-400 hidden md:block">
                  Everything you need to start building. Open source, MIT licensed.
                </Text>
                
                {/* Mobile: simplified */}
                <Text size="sm" className="text-slate-400 md:hidden">
                  Core kit, surfaces, docs, AGENTS.md + design system
                </Text>
                
                <div className="h-px bg-slate-800 hidden md:block" />
                
                <Stack gap="sm" className="hidden md:flex">
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-emerald-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">Core kit + surfaces</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-emerald-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">Full documentation</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-emerald-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">AGENTS.md for AI coding</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-emerald-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">Delivery method + prompts</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-emerald-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">Design system included</Text>
                  </Row>
                </Stack>
                
                <Button
                  nativeButton={false}
                  className="mt-auto hidden md:flex bg-transparent border border-slate-500 text-white hover:bg-slate-800 hover:border-slate-400"
                  render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                >
                  <ArrowRightIcon className="mr-2 h-4 w-4" />
                  Get Started Free
                </Button>
              </Stack>
            </div>

            {/* Pro - One-time (shown on all sizes) */}
            <div 
              className={cn(
                "relative rounded-2xl border-2 border-primary/50 bg-gradient-to-b from-primary/10 to-slate-900/50 p-5 md:p-6 transition-all duration-300 h-full",
                hoveredCard === "pro" ? "border-primary md:scale-[1.02] shadow-xl shadow-primary/20" : ""
              )}
              onMouseEnter={() => setHoveredCard("pro")}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Popular badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-primary text-white border-0 shadow-lg">
                  Most Popular
                </Badge>
              </div>
              
              <Stack gap="md" className="h-full pt-2">
                <Row gap="md" align="center" className="flex-wrap">
                  <Stack gap="xs">
                    <Text size="sm" weight="semibold" className="uppercase tracking-wider text-primary">Pro Edition</Text>
                    <Row gap="sm" align="baseline">
                      <span className="text-3xl md:text-4xl font-bold text-white">$299</span>
                      <Text size="sm" className="text-slate-500">one-time</Text>
                    </Row>
                  </Stack>
                  {/* Mobile CTA inline */}
                  <Button
                    nativeButton={false}
                    size="sm"
                    className="md:hidden ml-auto"
                    render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                  >
                    Get Pro
                  </Button>
                </Row>
                
                <Text size="sm" className="text-slate-400 hidden md:block">
                  More surfaces, integrations, and modules. Ship even faster.
                </Text>
                
                <div className="h-px bg-slate-800 hidden md:block" />
                
                {/* Full features on desktop, condensed on mobile */}
                <Stack gap="sm" className="hidden md:flex">
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-primary shrink-0" />
                    <Text size="sm" className="text-slate-300">Everything in Community</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-primary shrink-0" />
                    <Text size="sm" className="text-slate-300">Pro surfaces (Proposals, PDFs)</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-primary shrink-0" />
                    <Text size="sm" className="text-slate-300">Integrations (Sendit, etc)</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-primary shrink-0" />
                    <Text size="sm" className="text-slate-300">Modules (Activity, Notifications)</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-primary shrink-0" />
                    <Text size="sm" className="text-slate-300">1 year of updates</Text>
                  </Row>
                </Stack>
                
                {/* Mobile: simplified features */}
                <Text size="sm" className="text-slate-400 md:hidden">
                  Pro surfaces, integrations, modules + 1 year updates
                </Text>
                
                <Button
                  nativeButton={false}
                  className="mt-auto hidden md:flex"
                  render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                >
                  <SparklesIcon className="mr-2 h-4 w-4" />
                  Get Pro Edition
                </Button>
              </Stack>
            </div>

            {/* Pro + Support - Subscription */}
            <div 
              className={cn(
                "relative rounded-2xl border border-violet-500/30 bg-gradient-to-b from-violet-950/30 to-slate-900/50 p-5 md:p-6 transition-all duration-300 h-full",
                hoveredCard === "pro-sub" ? "border-violet-500/60 md:scale-[1.02] shadow-xl shadow-violet-500/10" : "hover:border-violet-500/40"
              )}
              onMouseEnter={() => setHoveredCard("pro-sub")}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <Stack gap="md" className="h-full">
                <Row gap="md" align="center" className="flex-wrap">
                  <Stack gap="xs">
                    <Text size="sm" weight="semibold" className="uppercase tracking-wider text-violet-400">Pro + Support</Text>
                    <Row gap="sm" align="baseline">
                      <span className="text-3xl md:text-4xl font-bold text-white">$99</span>
                      <Text size="sm" className="text-slate-500">/month</Text>
                    </Row>
                    <Text size="xs" className="text-slate-500">+ $299 Pro Edition</Text>
                  </Stack>
                  {/* Mobile CTA inline */}
                  <Button
                    nativeButton={false}
                    size="sm"
                    className="md:hidden ml-auto bg-transparent border border-violet-500 text-white"
                    render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                  >
                    Get Support
                  </Button>
                </Row>
                
                <Text size="sm" className="text-slate-400 hidden md:block">
                  Priority support and ongoing resources for serious teams.
                </Text>
                
                {/* Mobile: simplified */}
                <Text size="sm" className="text-slate-400 md:hidden">
                  Email support, AI prompts, resources + full source
                </Text>
                
                <div className="h-px bg-slate-800 hidden md:block" />
                
                <Stack gap="sm" className="hidden md:flex">
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-violet-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">Everything in Pro</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-violet-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">Email support</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-violet-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">AI Prompt Library</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-violet-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">Resource Center + Guides</Text>
                  </Row>
                  <Row gap="sm" align="center">
                    <CheckIcon className="h-4 w-4 text-violet-400 shrink-0" />
                    <Text size="sm" className="text-slate-300">RIVER Catalyst Library (full source)</Text>
                  </Row>
                </Stack>
                
                <Button
                  nativeButton={false}
                  className="mt-auto hidden md:flex bg-transparent border border-violet-500 text-white hover:bg-violet-500/20 hover:border-violet-400"
                  render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                >
                  <ZapIcon className="mr-2 h-4 w-4" />
                  Get Pro + Support
                </Button>
              </Stack>
            </div>
          </Grid>

          {/* Managed Service - Full Width Card (simplified on mobile) */}
          <div 
            className={cn(
              "relative rounded-2xl border border-sky-500/30 bg-gradient-to-r from-sky-950/30 via-slate-900/50 to-slate-950/50 p-5 md:p-8 transition-all duration-300 overflow-hidden",
              hoveredCard === "managed" ? "border-sky-500/60 shadow-xl shadow-sky-500/10" : "hover:border-sky-500/40",
              "transition-all duration-700 delay-400",
              visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
            onMouseEnter={() => setHoveredCard("managed")}
            onMouseLeave={() => setHoveredCard(null)}
          >
            {/* Decorative gradient (hidden on mobile) */}
            <div className="hidden md:block absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-sky-500/5 to-transparent" />
            
            {/* Desktop: 3 cols */}
            <Grid cols={3} gap="md" className="relative lg:gap-lg">
              {/* Left - Info */}
              <Stack gap="sm" className="md:col-span-2">
                <Row gap="sm" align="center">
                  <Center className="h-10 w-10 md:h-12 md:w-12 rounded-xl bg-sky-500/20 text-sky-400">
                    <UsersIcon className="h-5 w-5 md:h-6 md:w-6" />
                  </Center>
                  <Stack gap="none">
                    <Text size="sm" weight="semibold" className="uppercase tracking-wider text-sky-400">Managed Service</Text>
                    <Title size="h4" className="text-white md:text-2xl">Built by {config.vendor.name}</Title>
                  </Stack>
                </Row>
                
                <Text size="sm" className="text-slate-300 leading-relaxed max-w-xl hidden md:block">
                  Don&apos;t want to DIY? We&apos;ll build your Catalyst app with you. Same methodology, same kit, 
                  but with a dedicated delivery lead from the team that built it.
                </Text>
                
                {/* Features grid - hidden on mobile */}
                <Grid cols={3} gap="md" className="pt-2 hidden md:grid">
                  <Stack gap="xs">
                    <CheckCircleIcon className="h-5 w-5 text-sky-400" />
                    <Text size="sm" className="text-white" weight="medium">Dedicated Lead</Text>
                    <Text size="xs" className="text-slate-500">Your own delivery expert</Text>
                  </Stack>
                  <Stack gap="xs">
                    <CheckCircleIcon className="h-5 w-5 text-sky-400" />
                    <Text size="sm" className="text-white" weight="medium">Stakeholder Work</Text>
                    <Text size="xs" className="text-slate-500">We handle the alignment</Text>
                  </Stack>
                  <Stack gap="xs">
                    <CheckCircleIcon className="h-5 w-5 text-sky-400" />
                    <Text size="sm" className="text-white" weight="medium">Production Support</Text>
                    <Text size="xs" className="text-slate-500">Hardened and shipped</Text>
                  </Stack>
                </Grid>
              </Stack>
              
              {/* Right - Pricing & CTA */}
              <Stack gap="sm" align="start" justify="center" className="md:items-end md:text-right">
                <Row gap="sm" align="baseline" className="md:flex-col md:items-end md:gap-0">
                  <Text size="xs" className="text-slate-500 md:text-sm">From</Text>
                  <Row gap="xs" align="baseline">
                    <span className="text-2xl md:text-4xl font-bold text-white">$1,999</span>
                    <Text size="xs" className="text-slate-500 md:text-sm">setup</Text>
                  </Row>
                </Row>
                
                <Button
                  size="default"
                  nativeButton={false}
                  className="bg-sky-500 hover:bg-sky-600 text-white md:hidden"
                  render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                >
                  Contact Us
                </Button>
                <Button
                  size="lg"
                  nativeButton={false}
                  className="hidden md:flex bg-sky-500 hover:bg-sky-600 text-white"
                  render={<a href={config.vendor.url} target="_blank" rel="noopener noreferrer" />}
                >
                  <MessageSquareIcon className="mr-2 h-4 w-4" />
                  Talk to {config.vendor.name}
                </Button>
              </Stack>
            </Grid>
          </div>

          {/* Footer Links - simplified on mobile */}
          <div className="border-t border-slate-800 pt-8 md:pt-12 mt-4">
            <Grid cols={4} gap="md" className="lg:gap-lg">
              {/* Brand */}
              <Stack gap="sm">
                <Row gap="sm" align="center">
                  <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                    <ZapIcon className="h-4 w-4 text-white" />
                  </div>
                  <Text weight="semibold" className="text-white">Catalyst</Text>
                </Row>
                <Text size="sm" className="text-slate-500 leading-relaxed hidden md:block">
                  Ship production-ready software in weeks, not months. Built by {config.vendor.name}.
                </Text>
                <Text size="xs" className="text-slate-600">
                  © {new Date().getFullYear()} {config.vendor.name} · <a href={config.vendor.url} target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors">Terms</a> · <a href={config.vendor.url} target="_blank" rel="noopener noreferrer" className="hover:text-slate-400 transition-colors">Privacy</a>
                </Text>
              </Stack>
              
              {/* Get Started */}
              <Stack gap="sm">
                <Text size="sm" weight="semibold" className="text-slate-400 uppercase tracking-wider">Get Started</Text>
                <Stack gap="xs">
                  <a href="/docs" className="text-sm text-slate-500 hover:text-white transition-colors">Documentation</a>
                  <a href="/examples" className="text-sm text-slate-500 hover:text-white transition-colors">Examples</a>
                  <a href={config.links.github} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-white transition-colors">GitHub</a>
                </Stack>
              </Stack>
              
              {/* Pro Edition - hidden on mobile */}
              <Stack gap="sm" className="hidden md:flex">
                <Text size="sm" weight="semibold" className="text-slate-400 uppercase tracking-wider">Pro Edition</Text>
                <Stack gap="xs">
                  <a href={config.vendor.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-white transition-colors">Features</a>
                  <a href={config.vendor.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-white transition-colors">Pricing</a>
                  <a href={config.vendor.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-white transition-colors">FAQ</a>
                </Stack>
              </Stack>
              
              {/* Work With Us - visible on mobile too */}
              <Stack gap="sm">
                <Text size="sm" weight="semibold" className="text-slate-400 uppercase tracking-wider">Work With Us</Text>
                <Stack gap="xs">
                  <a href={config.vendor.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-white transition-colors">Managed Service</a>
                  <a href={config.vendor.url} target="_blank" rel="noopener noreferrer" className="text-sm text-slate-500 hover:text-white transition-colors">Contact RIVER</a>
                </Stack>
              </Stack>
            </Grid>
          </div>
        </Stack>      </Container>
    </Section>
  )
}