"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { AuthModal } from "@/components/auth-modal"
import { PromptDemo } from "@/components/prompt-demo"
import { FeatureCard } from "@/components/feature-card"
import { useAuth } from "@/contexts/AuthContext"
import { Zap, Target, Sparkles, Users, ArrowRight, Chrome, Star, LogOut } from "lucide-react"

export default function HomePage() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<"signin" | "signup">("signup")
  const { user, signOut, isLoading } = useAuth()

  const openSignUp = () => {
    setAuthMode("signup")
    setIsAuthModalOpen(true)
  }

  const openSignIn = () => {
    setAuthMode("signin")
    setIsAuthModalOpen(true)
  }

  const handleSignOut = async () => {
    await signOut()
  }

  const scrollToDemo = () => {
    const demoSection = document.getElementById('demo-section')
    if (demoSection) {
      demoSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      })
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/40 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold gradient-text">AI Prompt Enhancer</span>
          </div>
          <div className="flex items-center space-x-4">
            {isLoading ? (
              <div className="text-sm text-muted-foreground">Loading...</div>
            ) : user ? (
              <>
                <span className="text-sm text-muted-foreground">
                  Welcome, {user.name}!
                </span>
                <Button variant="ghost" onClick={handleSignOut}>
                  <LogOut className="w-4 h-4 mr-2" />
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" onClick={openSignIn}>
                  Sign In
                </Button>
                <Button onClick={openSignUp} className="bg-primary hover:bg-primary/90">
                  Get Started
                </Button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-4xl">
          <Badge variant="secondary" className="mb-6 bg-primary/10 text-primary border-primary/20">
            <Chrome className="w-4 h-4 mr-2" />
            Chrome Extension
          </Badge>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
            <span className="gradient-text">Supercharge</span> Your ChatGPT Prompts
          </h1>

          <p className="text-xl text-muted-foreground mb-8 text-pretty max-w-2xl mx-auto">
            Transform mediocre prompts into powerful, precise instructions. Get better AI responses with grammar fixes,
            clarity improvements, and strategic enhancements.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            {user ? (
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 hover:cursor-default">
                Welcome back, {user.name}!
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <>
                <Button size="lg" onClick={openSignUp} className="bg-primary hover:bg-primary/90 text-lg px-8">
                  Sign Up Today
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                  Watch Demo
                </Button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Prompt Demo Section */}
      <section className="py-20 px-4 bg-card/20">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              See the <span className="gradient-text">Transformation</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Watch how AI Prompt Enhancer transforms basic prompts into detailed, effective instructions that get you
              better results.
            </p>
          </div>

          <PromptDemo />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose <span className="gradient-text">AI Prompt Enhancer</span>?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get more out of your AI conversations with our powerful enhancement features.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Instant Enhancement"
              description="Transform your prompts in seconds with AI-powered improvements that fix grammar, add clarity, and boost effectiveness."
            />
            <FeatureCard
              icon={<Target className="w-8 h-8" />}
              title="Precision Targeting"
              description="Get specific, actionable results by adding context, constraints, and formatting requirements to your prompts."
            />
            <FeatureCard
              icon={<Sparkles className="w-8 h-8" />}
              title="Power Words"
              description="Leverage proven power words and phrases that make AI responses more comprehensive and useful."
            />
            <FeatureCard
              icon={<Chrome className="w-8 h-8" />}
              title="Seamless Integration"
              description="Works directly in ChatGPT with our Chrome extension. No copy-pasting or switching between tabs."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Increased Limits"
              description="Sign up for higher daily limits and priority processing. Free users get 10 enhancements per day."
            />
            <FeatureCard
              icon={<Star className="w-8 h-8" />}
              title="Proven Results"
              description="Join others getting significantly better AI responses with our enhancement technology."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-primary/5">
        <div className="container mx-auto text-center max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="gradient-text">Supercharge</span> Your AI Experience?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Join thousands of users who are already getting better results from ChatGPT. Sign up today and transform
            your prompts instantly.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {user ? (
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8">
                Start Enhancing Prompts
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <>
                <Button size="lg" onClick={openSignUp} className="bg-primary hover:bg-primary/90 text-lg px-8">
                  Get Started Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                  Install Extension
                </Button>
              </>
            )}
          </div>

          {!user && (
            <p className="text-sm text-muted-foreground mt-4">
              Free tier includes 10 enhancements per day. No credit card required.
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-12 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold gradient-text">AI Prompt Enhancer</span>
            </div>

            <div className="flex space-x-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Support
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border/40 text-center text-sm text-muted-foreground">
            © 2024 AI Prompt Enhancer. All rights reserved.
          </div>
        </div>
      </footer>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        mode={authMode} 
        onModeChange={setAuthMode}
      />
    </div>
  )
}
