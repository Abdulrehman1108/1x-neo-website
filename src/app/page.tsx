"use client";

import { LimelightNav } from "@/components/ui/limelight-nav";
import { SplineScene } from "@/components/ui/splite";
import { Spotlight } from "@/components/ui/spotlight";
import { LiquidButton } from "@/components/ui/liquid-glass-button";
import { WebGLShader } from "@/components/ui/web-gl-shader";
import RadialOrbitalTimeline from "@/components/ui/radial-orbital-timeline";
import { PricingSection } from "@/components/ui/pricing";
import { SocialLinks } from "@/components/ui/social-links";
import { Footer } from "@/components/ui/footer";
import { ParallaxScrollFeatureSection } from "@/components/ui/parallax-scroll-feature-section";
import { Calendar, Brain, Clock, Shield } from "lucide-react";
import Head from "next/head";

// Content Setup based on WebsiteInfo.txt
const timelineData = [
  {
    id: 1,
    title: "Utility",
    date: "Current",
    content: "Automate Your Chores. Give NEO a list of chores, schedule a time, and return to a cleaner home.",
    category: "Utility",
    icon: Clock,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Design",
    date: "Current",
    content: "Soft and Safe — Designed for gentle, safe interaction. Operates below 22dB.",
    category: "Design",
    icon: Shield,
    relatedIds: [1, 3],
    status: "completed" as const,
    energy: 90,
  },
  {
    id: 3,
    title: "Companion",
    date: "Learning",
    content: "Laugh and Learn — Ask NEO questions; get knowledge, recipes, advice, or jokes.",
    category: "AI Interaction",
    icon: Calendar,
    relatedIds: [2, 4],
    status: "in-progress" as const,
    energy: 60,
  },
  {
    id: 4,
    title: "Intelligence",
    date: "Evolving",
    content: "Redwood AI — 1X's proprietary Generalist AI model for learning household tasks.",
    category: "AI & Autonomy",
    icon: Brain,
    relatedIds: [3],
    status: "pending" as const,
    energy: 30,
  },
];

const parallaxSections = [
  {
    id: 1,
    title: "Soft and Safe",
    description: "Designed for gentle, safe interaction. Fewer components make NEO lightweight without compromising performance. Operates below the noise level of a modern refrigerator.",
    imageUrl: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=1000&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Helpful Intelligence",
    description: "Built-in LLM for understanding, reasoning, and conversing. Brings useful insight into every conversation and pairs visual/spatial awareness with memory.",
    imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1000&auto=format&fit=crop",
    reverse: true,
  },
  {
    id: 3,
    title: "Fully Mobile",
    description: "AI-powered navigation to wherever it's needed. Self-Charge capability means NEO manages its own battery and plugs itself in when needed.",
    imageUrl: "https://images.unsplash.com/photo-1589254065878-42c9da997008?q=80&w=1000&auto=format&fit=crop",
  }
];

const pricingPlans = [
  {
    name: "Standard",
    price: "499",
    yearlyPrice: "399",
    period: "month",
    features: [
      "Starter Productivity Package",
      "Standard Delivery",
      "Monthly Subscription",
      "Core Automations",
      "Over-the-air AI Updates"
    ],
    description: "Access the future of home automation through our affordable subscription plan.",
    buttonText: "Subscribe",
    href: "#",
  },
  {
    name: "Early Access",
    price: "20",
    yearlyPrice: "20", // Custom text handled implicitly below or just standard component 
    period: "k origin",
    features: [
      "Ownership with 3-Year Warranty",
      "Premium Support",
      "Priority Delivery",
      "Exclusive Beta Features",
      "Direct Line to Engineering"
    ],
    description: "Be one of the first to own a NEO and revolutionize your home.",
    buttonText: "$200 Deposit",
    href: "#",
    isPopular: true,
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 flex flex-col w-full text-foreground relative selection:bg-white selection:text-black">
      {/* Pinned Nav */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
        <LimelightNav className="bg-black/50 backdrop-blur-xl border-white/10" />
      </div>

      {/* Hero Section */}
      <section className="w-full h-screen relative bg-black flex items-center overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
        
        <div className="container mx-auto h-full flex flex-col md:flex-row relative z-10 px-8">
          <div className="flex-1 flex flex-col justify-center pt-24 md:pt-0 pb-12">
            <p className="text-neutral-400 mb-2 uppercase tracking-[0.2em] text-sm font-semibold">1X Technologies</p>
            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-bold tracking-tighter text-white leading-none">
              NEO
            </h1>
            <h2 className="text-2xl md:text-4xl text-neutral-300 mt-4 font-light">
              Home Robot
            </h2>
            <div className="mt-12 flex flex-wrap gap-3 items-center relative z-20">
              <LiquidButton className="text-white border border-white/20 rounded-full bg-white/5 hover:bg-white/10" size={'xl'}>
                $200 Deposit
              </LiquidButton>
              <a href="/login" className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-mono tracking-[0.2em] uppercase overflow-hidden transition-all duration-300"
                style={{ background: "rgba(0,255,255,0.08)", border: "1px solid rgba(0,255,255,0.3)", color: "#22d3ee", boxShadow: "0 0 20px rgba(0,255,255,0.08)" }}>
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400/0 via-cyan-400/10 to-cyan-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span>Login</span>
              </a>
              <a href="/signup" className="group relative inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-mono tracking-[0.2em] uppercase overflow-hidden transition-all duration-300"
                style={{ background: "rgba(168,85,247,0.1)", border: "1px solid rgba(168,85,247,0.35)", color: "#c084fc", boxShadow: "0 0 20px rgba(168,85,247,0.08)" }}>
                <span className="absolute inset-0 bg-gradient-to-r from-purple-400/0 via-purple-400/10 to-purple-400/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span>Sign Up</span>
              </a>
              <button className="text-white hover:text-neutral-300 transition-colors px-4 py-4 font-medium uppercase tracking-widest text-sm cursor-pointer">
                Watch Keynote
              </button>
            </div>
          </div>

          <div className="flex-1 h-3/4 md:h-full relative pointer-events-none md:pointer-events-auto">
            {/* The Spline instance acts as the hero visual */}
            <SplineScene 
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" 
              className="w-full h-full scale-[0.8] md:scale-100" 
            />
          </div>
        </div>
      </section>

      {/* Parallax Hardware Showcase Area */}
      <section className="bg-black py-24 relative z-20">
        <div className="text-center mb-20 max-w-3xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Designed For Your Life</h2>
          <p className="text-neutral-400 text-lg md:text-xl">
            Clean, minimalist, and quietly confident. We engineered NEO to perfectly complement your living space while completely reimagining home utility.
          </p>
        </div>
        <ParallaxScrollFeatureSection sections={parallaxSections} />
      </section>

      {/* Features Orbital Area */}
      <section className="bg-black relative z-10 py-10 w-full min-h-screen border-t border-white/5">
        <div className="absolute top-10 w-full text-center z-10 pt-10 pointer-events-none">
          <h2 className="text-4xl font-bold">Capabilities Matrix</h2>
          <p className="text-neutral-500 mt-4">Powered by Redwood AI</p>
        </div>
        <RadialOrbitalTimeline timelineData={timelineData} />
      </section>

      {/* Interactive Pricing */}
      <section className="relative z-20 bg-neutral-950 border-t border-white/5">
        <PricingSection 
          plans={pricingPlans} 
          title="Reserve Your NEO" 
          description="Transform your home today. Choose standard subscription for peace of mind or early access for immediate ownership." 
        />
      </section>

      {/* WebGL Shader CTA Section */}
      <section className="relative flex w-full h-[60vh] flex-col items-center justify-center overflow-hidden border-t border-white/5 bg-black">
        <WebGLShader />
        <div className="relative z-10 p-2 w-full mx-auto max-w-3xl text-center pointer-events-none">
          <h2 className="mb-4 text-white text-5xl md:text-7xl font-extrabold tracking-tighter">
            The Future is Here
          </h2>
          <p className="text-white/60 px-6 max-w-xl mx-auto text-center text-sm md:text-lg mb-8">
            Experience the next evolution of home robotics. Available for early reservation.
          </p>
          <div className="flex items-center justify-center pointer-events-auto">
             <LiquidButton className="text-white border border-white/20 rounded-full bg-black/20 backdrop-blur-sm" size={'xl'}>
                Start Your Journey
             </LiquidButton>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Socials - Fixed */}
      <SocialLinks 
        links={[
          { platform: "linkedin", href: "https://www.linkedin.com/company/1x-technologies" },
          { platform: "github", href: "https://github.com" },
          { platform: "instagram", href: "https://www.instagram.com/1x.technologies/" },
          { platform: "website", href: "https://www.1x.tech" },
        ]} 
        floatingButtonColor="bg-white"
        showOnMobile={true} 
      />
    </main>
  );
}
