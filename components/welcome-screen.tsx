"use client"

import { useState, useEffect } from "react"
import { Sparkles, Code, Image, FileText, Lightbulb, Zap, Brain, Wand2, MessageSquare, ArrowRight } from "lucide-react"

interface WelcomeScreenProps {
  onSuggestionClick: (suggestion: string) => void
}

const suggestions = [
  {
    icon: Code,
    title: "Write Code",
    description: "Generate, debug, or explain code",
    prompt: "Help me write a React component for a responsive navigation",
    gradient: "from-blue-500 to-cyan-500",
    shadowColor: "shadow-blue-500/20",
  },
  {
    icon: Image,
    title: "Create Images",
    description: "Describe and generate visuals",
    prompt: "Create an image of a futuristic city at sunset",
    gradient: "from-purple-500 to-pink-500",
    shadowColor: "shadow-purple-500/20",
  },
  {
    icon: FileText,
    title: "Summarize",
    description: "Condense documents to key points",
    prompt: "Summarize the key points of machine learning",
    gradient: "from-orange-500 to-red-500",
    shadowColor: "shadow-orange-500/20",
  },
  {
    icon: Lightbulb,
    title: "Brainstorm",
    description: "Generate creative ideas",
    prompt: "Give me 10 innovative startup ideas for 2024",
    gradient: "from-green-500 to-emerald-500",
    shadowColor: "shadow-green-500/20",
  },
]

const quickPrompts = [
  "Explain quantum computing simply",
  "HTTP request in JavaScript?",
  "Write a poem about AI",
  "React best practices?",
]

const features = [
  { icon: Brain, label: "Advanced AI" },
  { icon: Zap, label: "Fast" },
  { icon: Wand2, label: "Creative" },
  { icon: MessageSquare, label: "Chat" },
]

export default function WelcomeScreen({ onSuggestionClick }: WelcomeScreenProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [, setHoveredCard] = useState<number | null>(null)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100dvh-14rem)] sm:min-h-[calc(100dvh-16rem)] py-4 sm:py-8 md:py-12">
      {/* Glowing AI Orb */}
      <div
        className={`relative mb-6 sm:mb-8 transition-all duration-1000 ${
          isLoaded ? "opacity-100 scale-100" : "opacity-0 scale-75"
        }`}
      >
        {/* Outer glow rings */}
        <div className="absolute inset-0 -m-6 sm:-m-8 rounded-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 blur-2xl sm:blur-3xl animate-pulse" />
        <div
          className="absolute inset-0 -m-4 sm:-m-6 rounded-full bg-gradient-to-r from-cyan-500/30 via-blue-500/30 to-purple-500/30 blur-xl sm:blur-2xl"
          style={{ animation: "orbPulse 3s ease-in-out infinite" }}
        />
        <div
          className="absolute inset-0 -m-3 sm:-m-4 rounded-full bg-gradient-to-r from-blue-500/40 via-purple-500/40 to-pink-500/40 blur-lg sm:blur-xl"
          style={{ animation: "orbPulse 2s ease-in-out infinite 0.5s" }}
        />

        {/* Main orb */}
        <div className="relative w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-2xl shadow-purple-500/50 flex items-center justify-center overflow-hidden">
          {/* Inner shine */}
          <div className="absolute inset-1.5 sm:inset-2 rounded-full bg-gradient-to-br from-white/30 via-transparent to-transparent" />

          {/* Rotating ring */}
          <div
            className="absolute inset-2 sm:inset-3 rounded-full border-2 border-white/20"
            style={{ animation: "orbSpin 8s linear infinite" }}
          />
          <div
            className="absolute inset-3 sm:inset-5 rounded-full border border-white/10"
            style={{ animation: "orbSpin 6s linear infinite reverse" }}
          />

          {/* Icon */}
          <Sparkles className="w-8 h-8 sm:w-12 sm:h-12 md:w-16 md:h-16 text-white drop-shadow-lg relative z-10" />

          {/* Floating particles */}
          <div
            className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 bg-white rounded-full opacity-80"
            style={{ animation: "particle1 4s ease-in-out infinite", top: "20%", left: "20%" }}
          />
          <div
            className="absolute w-1 h-1 sm:w-1.5 sm:h-1.5 bg-white rounded-full opacity-60"
            style={{ animation: "particle2 3s ease-in-out infinite", top: "70%", right: "25%" }}
          />
          <div
            className="absolute w-1 h-1 bg-white rounded-full opacity-70"
            style={{ animation: "particle3 3.5s ease-in-out infinite", bottom: "30%", left: "30%" }}
          />
        </div>

        {/* Orbiting dots */}
        <div className="absolute inset-0 -m-4 sm:-m-6" style={{ animation: "orbSpin 10s linear infinite" }}>
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-lg shadow-cyan-500/50" />
        </div>
        <div className="absolute inset-0 -m-6 sm:-m-8" style={{ animation: "orbSpin 15s linear infinite reverse" }}>
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-pink-400 to-purple-500 rounded-full shadow-lg shadow-pink-500/50" />
        </div>
      </div>

      {/* Welcome Text */}
      <div
        className={`text-center mb-6 sm:mb-8 px-4 transition-all duration-700 delay-300 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3">
          <span className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-600 bg-clip-text text-transparent">
            Hello, I&apos;m{" "}
          </span>
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Nova
          </span>
        </h1>
        <p className="text-slate-500 text-sm sm:text-base md:text-lg max-w-xs sm:max-w-md mx-auto leading-relaxed">
          Your intelligent AI companion. Ask me anything and let&apos;s explore possibilities together.
        </p>
      </div>

      {/* Feature badges */}
      <div
        className={`flex flex-wrap justify-center gap-2 sm:gap-3 mb-6 sm:mb-10 px-4 transition-all duration-700 delay-500 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {features.map((feature, index) => (
          <div
            key={index}
            className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/40 shadow-sm hover:shadow-md hover:bg-white/80 transition-all duration-300"
          >
            <feature.icon className="w-3 h-3 sm:w-4 sm:h-4 text-purple-500" />
            <span className="text-[10px] sm:text-xs md:text-sm font-medium text-slate-600">{feature.label}</span>
          </div>
        ))}
      </div>

      {/* Suggestion Cards */}
      <div
        className={`w-full max-w-4xl px-3 sm:px-4 mb-6 sm:mb-8 transition-all duration-700 delay-700 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h2 className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 sm:mb-4 text-center">
          What can I help you with?
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick(suggestion.prompt)}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
              className={`group relative p-3 sm:p-4 md:p-5 rounded-2xl sm:rounded-3xl bg-white/60 backdrop-blur-xl border border-white/40 text-left transition-all duration-500 hover:bg-white/90 hover:shadow-2xl hover:-translate-y-1 active:scale-[0.98] touch-manipulation ${suggestion.shadowColor}`}
            >
              {/* Gradient background on hover */}
              <div
                className={`absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br ${suggestion.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
              />

              {/* Icon */}
              <div
                className={`w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-xl sm:rounded-2xl bg-gradient-to-br ${suggestion.gradient} flex items-center justify-center mb-2 sm:mb-3 md:mb-4 shadow-lg ${suggestion.shadowColor} group-hover:scale-110 transition-transform duration-300`}
              >
                <suggestion.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-semibold text-xs sm:text-sm md:text-base text-slate-700 mb-0.5 sm:mb-1 group-hover:text-slate-900 transition-colors">
                {suggestion.title}
              </h3>
              <p className="text-[10px] sm:text-xs md:text-sm text-slate-500 group-hover:text-slate-600 transition-colors line-clamp-2">
                {suggestion.description}
              </p>

              {/* Arrow indicator */}
              <div
                className={`absolute bottom-2 sm:bottom-3 md:bottom-4 right-2 sm:right-3 md:right-4 w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full bg-gradient-to-br ${suggestion.gradient} flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300`}
              >
                <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 md:w-4 md:h-4 text-white" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Prompts */}
      <div
        className={`w-full max-w-3xl px-3 sm:px-4 transition-all duration-700 delay-1000 ${
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h2 className="text-[10px] sm:text-xs md:text-sm font-semibold text-slate-400 uppercase tracking-wider mb-3 sm:mb-4 text-center">
          Try these prompts
        </h2>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {quickPrompts.map((prompt, index) => (
            <button
              key={index}
              onClick={() => onSuggestionClick(prompt)}
              className="px-3 sm:px-4 md:px-5 py-2 sm:py-2.5 rounded-full bg-white/50 backdrop-blur-sm border border-white/30 text-[10px] sm:text-xs md:text-sm text-slate-600 hover:bg-white/90 hover:shadow-lg hover:shadow-purple-500/10 hover:border-purple-200 transition-all duration-300 hover:-translate-y-0.5 active:scale-[0.98] touch-manipulation"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style jsx global>{`
        @keyframes orbPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.5;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }

        @keyframes orbSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes particle1 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.8;
          }
          50% {
            transform: translate(10px, -10px) scale(1.2);
            opacity: 0.4;
          }
        }

        @keyframes particle2 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.6;
          }
          50% {
            transform: translate(-8px, 8px) scale(0.8);
            opacity: 1;
          }
        }

        @keyframes particle3 {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: translate(6px, 6px) scale(1.1);
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  )
}
