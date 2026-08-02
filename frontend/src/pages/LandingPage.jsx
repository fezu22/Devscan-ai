import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { Shield, Zap, Code2, Globe, Github, ArrowRight, Sparkles } from 'lucide-react'

const features = [
  { icon: Shield, title: 'Security Scanning', description: 'Detect vulnerabilities, SQL injection, XSS, and hardcoded secrets.' },
  { icon: Code2, title: 'Code Quality', description: 'Analyze code complexity, duplication, and best practices.' },
  { icon: Zap, title: 'Performance', description: 'Identify bottlenecks and optimization opportunities.' },
  { icon: Globe, title: 'Website Analysis', description: 'Test live websites for accessibility and SEO.' }
]

export default function LandingPage() {
  const navigate = useNavigate()
  const { user, signInWithGoogle } = useAuth()

  const handleGetStarted = async () => {
    if (user) {
      navigate('/dashboard')
    } else {
      try {
        await signInWithGoogle()
        navigate('/dashboard')
      } catch (error) {
        console.error('Login error:', error)
      }
    }
  }

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Code Analysis</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="gradient-text">DevScan AI</span>
              <br />
              <span className="text-white">Intelligent Code Analysis</span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Automatically scan, analyze, and improve your code. Detect security vulnerabilities, 
              performance issues, and quality problems with our advanced AI engine.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-xl font-semibold text-white flex items-center gap-2"
              >
                Get Started Free
                <ArrowRight className="w-5 h-5" />
              </motion.button>
              
              <motion.button className="px-8 py-4 glass-card rounded-xl font-semibold text-white flex items-center gap-2">
                <Github className="w-5 h-5" />
                View on GitHub
              </motion.button>
            </div>
          </motion.div>
          
          <motion.div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
            {[{ value: '50K+', label: 'Projects Scanned' }, { value: '1M+', label: 'Issues Found' }, { value: '99.9%', label: 'Accuracy Rate' }].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Analysis</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Our AI engine scans your code across multiple dimensions.</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div key={index} whileHover={{ scale: 1.02 }} className="glass-card p-6 rounded-2xl">
                <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
