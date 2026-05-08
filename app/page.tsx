"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { MessageCircle, Lock, Zap, Users, ShieldCheck, Trash2, Loader2 } from "lucide-react"
import { supabase } from "@/lib/supabase"

export default function LandingPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession()
    
    if (session) {
      // User is logged in, redirect to dashboard
      router.push("/dashboard")
    } else {
      setLoading(false)
    }
  }

  // Show loading while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <Loader2 className="h-12 w-12 animate-spin text-indigo-600 dark:text-indigo-400" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                EphemeraChat
              </span>
            </div>
            <div className="flex items-center gap-4">
              <Link href="/about">
                <Button variant="ghost" className="hidden sm:inline-flex">
                  About
                </Button>
              </Link>
              <ThemeToggle />
              <Link href="/login">
                <Button variant="outline">Login</Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 text-sm font-medium">
              <Lock className="h-4 w-4" />
              <span>100% Private. Zero Traces.</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight">
              <span className="bg-gradient-to-r from-slate-900 via-indigo-900 to-purple-900 dark:from-slate-100 dark:via-indigo-100 dark:to-purple-100 bg-clip-text text-transparent">
                Chat Without
              </span>
              <br />
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Leaving a Trace
              </span>
            </h1>

            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
              Private group chats that disappear forever when you leave. No history, no servers, no recovery. Just pure, ephemeral conversation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Link href="/signup">
                <Button size="lg" className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg px-8 h-12 shadow-lg shadow-indigo-500/50">
                  Start Chatting Free
                </Button>
              </Link>
              <Link href="/about">
                <Button size="lg" variant="outline" className="text-lg px-8 h-12">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mt-24 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <FeatureCard
              icon={<Trash2 className="h-8 w-8" />}
              title="Truly Ephemeral"
              description="Messages exist only in memory. When anyone leaves, everything is permanently deleted. No backups, no recovery."
            />
            <FeatureCard
              icon={<Users className="h-8 w-8" />}
              title="Group Chats"
              description="Create rooms with up to 5 friends. Share a simple 6-digit code to invite anyone instantly."
            />
            <FeatureCard
              icon={<ShieldCheck className="h-8 w-8" />}
              title="Zero Storage"
              description="We don't store your messages. Ever. Not in databases, not in logs, nowhere. What you say stays between you."
            />
            <FeatureCard
              icon={<Zap className="h-8 w-8" />}
              title="Lightning Fast"
              description="Real-time messaging with WebSocket technology. Messages appear instantly across all devices."
            />
            <FeatureCard
              icon={<Lock className="h-8 w-8" />}
              title="Friends System"
              description="Add friends by username, send requests, and easily invite them to private chats."
            />
            <FeatureCard
              icon={<MessageCircle className="h-8 w-8" />}
              title="100% Free"
              description="No hidden costs, no premium tiers, no limits. Completely free forever for everyone."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 text-center shadow-2xl animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready for Private Conversations?
          </h2>
          <p className="text-indigo-100 text-lg mb-8">
            Join thousands of users who value their privacy. Start chatting in seconds.
          </p>
          <Link href="/signup">
            <Button size="lg" className="bg-white text-indigo-600 hover:bg-slate-100 text-lg px-8 h-12 shadow-xl">
              Create Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto text-center text-slate-600 dark:text-slate-400">
          <p className="mb-2">© 2024 EphemeraChat. Built with privacy in mind.</p>
          <div className="flex justify-center gap-6 text-sm">
            <Link href="/about" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              About
            </Link>
            <Link href="/privacy" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-indigo-600 dark:hover:text-indigo-400">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="group relative p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10 hover:-translate-y-1">
      <div className="text-indigo-600 dark:text-indigo-400 mb-4 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-slate-100">
        {title}
      </h3>
      <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
        {description}
      </p>
    </div>
  )
}