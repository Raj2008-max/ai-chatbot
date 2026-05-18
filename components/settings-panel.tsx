"use client"

import { useState } from "react"
import {
  X,
  Sun,
  Moon,
  Bell,
  BellOff,
  Shield,
  Lock,
  Eye,
  EyeOff,
  Brain,
  Sparkles,
  Zap,
  MessageSquare,
  Globe,
  Volume2,
  VolumeX,
  Palette,
  Check,
  User,
  Mail,
  Camera,
} from "lucide-react"

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
}

type TabType = "general" | "notifications" | "privacy" | "ai"

export default function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>("general")
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [notifications, setNotifications] = useState({
    push: true,
    email: false,
    sound: true,
    chatUpdates: true,
    marketing: false,
  })
  const [privacy, setPrivacy] = useState({
    shareData: false,
    showOnline: true,
    readReceipts: true,
    historyEnabled: true,
  })
  const [aiSettings, setAiSettings] = useState({
    responseStyle: "balanced",
    creativity: 50,
    memory: true,
    suggestions: true,
    voiceEnabled: false,
    language: "English",
  })

  const tabs = [
    { id: "general" as TabType, label: "General", icon: Palette },
    { id: "notifications" as TabType, label: "Alerts", icon: Bell },
    { id: "privacy" as TabType, label: "Privacy", icon: Shield },
    { id: "ai" as TabType, label: "AI", icon: Brain },
  ]

  const responseStyles = [
    { id: "concise", label: "Concise", description: "Short, direct answers" },
    { id: "balanced", label: "Balanced", description: "Detailed but focused" },
    { id: "detailed", label: "Detailed", description: "Comprehensive explanations" },
  ]

  const languages = ["English", "Spanish", "French", "German", "Japanese", "Chinese"]

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Settings Panel */}
      <div
        className={`fixed inset-y-0 right-0 w-full sm:w-[90vw] sm:max-w-lg z-50 transform transition-all duration-500 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="h-[100dvh] bg-white/90 sm:bg-white/80 backdrop-blur-2xl border-l border-white/30 shadow-2xl shadow-purple-500/10 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="p-4 sm:p-6 border-b border-slate-200/50 flex-shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-800">Settings</h2>
                  <p className="text-xs sm:text-sm text-slate-500">Customize your experience</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 sm:p-2.5 rounded-xl hover:bg-slate-100/80 transition-colors touch-manipulation active:scale-95"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {/* Profile Card */}
            <div className="mt-4 sm:mt-6 p-3 sm:p-4 rounded-2xl bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 border border-white/50">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 flex items-center justify-center shadow-lg shadow-purple-500/25">
                    <User className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <button className="absolute -bottom-1 -right-1 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-white shadow-md flex items-center justify-center hover:scale-110 transition-transform active:scale-95">
                    <Camera className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500" />
                  </button>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm sm:text-base text-slate-800">John Doe</h3>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-slate-500">
                    <Mail className="w-3 h-3 sm:w-3.5 sm:h-3.5 flex-shrink-0" />
                    <span className="truncate">john@example.com</span>
                  </div>
                  <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-[10px] sm:text-xs font-medium text-purple-600">
                    <Zap className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    Pro Plan
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-slate-200/50 flex-shrink-0">
            <div className="flex gap-1.5 sm:gap-2 overflow-x-auto pb-1 scrollbar-hide -mx-1 px-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-300 touch-manipulation active:scale-95 ${
                    activeTab === tab.id
                      ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-purple-500/25"
                      : "text-slate-500 hover:bg-slate-100/70"
                  }`}
                >
                  <tab.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 sm:space-y-6 overscroll-contain">
            {/* General Tab */}
            {activeTab === "general" && (
              <div className="space-y-4 sm:space-y-6">
                {/* Day/Night Toggle */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg shadow-slate-200/30">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 sm:gap-4">
                      <div
                        className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center transition-all duration-500 flex-shrink-0 ${
                          isDarkMode
                            ? "bg-gradient-to-br from-indigo-900 to-purple-900 shadow-lg shadow-indigo-500/30"
                            : "bg-gradient-to-br from-amber-100 to-orange-200 shadow-lg shadow-orange-500/20"
                        }`}
                      >
                        {isDarkMode ? (
                          <Moon className="w-5 h-5 sm:w-6 sm:h-6 text-blue-200" />
                        ) : (
                          <Sun className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm sm:text-base text-slate-800">Appearance</h3>
                        <p className="text-xs sm:text-sm text-slate-500 truncate">
                          {isDarkMode ? "Dark mode" : "Light mode"}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => setIsDarkMode(!isDarkMode)}
                      className={`relative w-14 h-7 sm:w-16 sm:h-8 rounded-full transition-all duration-500 flex-shrink-0 touch-manipulation ${
                        isDarkMode
                          ? "bg-gradient-to-r from-indigo-600 to-purple-600"
                          : "bg-gradient-to-r from-amber-400 to-orange-400"
                      }`}
                    >
                      <div
                        className={`absolute top-0.5 sm:top-1 w-6 h-6 rounded-full bg-white shadow-md transition-all duration-500 flex items-center justify-center ${
                          isDarkMode ? "left-7 sm:left-9" : "left-0.5 sm:left-1"
                        }`}
                      >
                        {isDarkMode ? (
                          <Moon className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-600" />
                        ) : (
                          <Sun className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-orange-500" />
                        )}
                      </div>
                    </button>
                  </div>
                </div>

                {/* Language Selection */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg shadow-slate-200/30">
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-blue-100 to-cyan-100 flex items-center justify-center flex-shrink-0">
                      <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm sm:text-base text-slate-800">Language</h3>
                      <p className="text-xs sm:text-sm text-slate-500">Choose preferred language</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {languages.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setAiSettings({ ...aiSettings, language: lang })}
                        className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 touch-manipulation active:scale-95 ${
                          aiSettings.language === lang
                            ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md"
                            : "bg-slate-100/50 text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Notifications Tab */}
            {activeTab === "notifications" && (
              <div className="space-y-3 sm:space-y-4">
                {[
                  {
                    key: "push",
                    icon: notifications.push ? Bell : BellOff,
                    title: "Push Notifications",
                    description: "Receive alerts on device",
                    gradient: "from-blue-100 to-indigo-100",
                    iconColor: "text-blue-600",
                  },
                  {
                    key: "email",
                    icon: Mail,
                    title: "Email Notifications",
                    description: "Get updates via email",
                    gradient: "from-purple-100 to-pink-100",
                    iconColor: "text-purple-600",
                  },
                  {
                    key: "sound",
                    icon: notifications.sound ? Volume2 : VolumeX,
                    title: "Sound Effects",
                    description: "Play sounds for messages",
                    gradient: "from-green-100 to-emerald-100",
                    iconColor: "text-green-600",
                  },
                  {
                    key: "chatUpdates",
                    icon: MessageSquare,
                    title: "Chat Updates",
                    description: "Notify when AI responds",
                    gradient: "from-cyan-100 to-blue-100",
                    iconColor: "text-cyan-600",
                  },
                  {
                    key: "marketing",
                    icon: Sparkles,
                    title: "Marketing Updates",
                    description: "News and feature updates",
                    gradient: "from-orange-100 to-amber-100",
                    iconColor: "text-orange-600",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="p-3 sm:p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg shadow-slate-200/30"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <div
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0`}
                        >
                          <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.iconColor}`} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-medium text-xs sm:text-sm text-slate-800">{item.title}</h3>
                          <p className="text-[10px] sm:text-xs text-slate-500 truncate">{item.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          setNotifications({
                            ...notifications,
                            [item.key]: !notifications[item.key as keyof typeof notifications],
                          })
                        }
                        className={`relative w-12 h-6 sm:w-14 sm:h-7 rounded-full transition-all duration-300 flex-shrink-0 touch-manipulation ${
                          notifications[item.key as keyof typeof notifications]
                            ? "bg-gradient-to-r from-blue-500 to-purple-500"
                            : "bg-slate-200"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white shadow-md transition-all duration-300 flex items-center justify-center ${
                            notifications[item.key as keyof typeof notifications] ? "left-6 sm:left-7" : "left-0.5"
                          }`}
                        >
                          {notifications[item.key as keyof typeof notifications] && (
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-purple-500" />
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Privacy Tab */}
            {activeTab === "privacy" && (
              <div className="space-y-3 sm:space-y-4">
                {[
                  {
                    key: "shareData",
                    icon: Shield,
                    title: "Share Usage Data",
                    description: "Help improve AI responses",
                    gradient: "from-blue-100 to-indigo-100",
                    iconColor: "text-blue-600",
                  },
                  {
                    key: "showOnline",
                    icon: privacy.showOnline ? Eye : EyeOff,
                    title: "Show Online Status",
                    description: "Let others see activity",
                    gradient: "from-green-100 to-emerald-100",
                    iconColor: "text-green-600",
                  },
                  {
                    key: "readReceipts",
                    icon: Check,
                    title: "Read Receipts",
                    description: "Show when messages read",
                    gradient: "from-purple-100 to-pink-100",
                    iconColor: "text-purple-600",
                  },
                  {
                    key: "historyEnabled",
                    icon: Lock,
                    title: "Chat History",
                    description: "Store conversation history",
                    gradient: "from-amber-100 to-orange-100",
                    iconColor: "text-amber-600",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="p-3 sm:p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg shadow-slate-200/30"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <div
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0`}
                        >
                          <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.iconColor}`} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-medium text-xs sm:text-sm text-slate-800">{item.title}</h3>
                          <p className="text-[10px] sm:text-xs text-slate-500 truncate">{item.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          setPrivacy({
                            ...privacy,
                            [item.key]: !privacy[item.key as keyof typeof privacy],
                          })
                        }
                        className={`relative w-12 h-6 sm:w-14 sm:h-7 rounded-full transition-all duration-300 flex-shrink-0 touch-manipulation ${
                          privacy[item.key as keyof typeof privacy]
                            ? "bg-gradient-to-r from-blue-500 to-purple-500"
                            : "bg-slate-200"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white shadow-md transition-all duration-300 flex items-center justify-center ${
                            privacy[item.key as keyof typeof privacy] ? "left-6 sm:left-7" : "left-0.5"
                          }`}
                        >
                          {privacy[item.key as keyof typeof privacy] && (
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-purple-500" />
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                ))}

                {/* Delete Data Button */}
                <button className="w-full p-3 sm:p-4 rounded-2xl bg-red-50 border border-red-100 text-red-600 text-sm sm:text-base font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-2 touch-manipulation active:scale-[0.98]">
                  <Lock className="w-4 h-4 sm:w-5 sm:h-5" />
                  Delete All My Data
                </button>
              </div>
            )}

            {/* AI Personalization Tab */}
            {activeTab === "ai" && (
              <div className="space-y-4 sm:space-y-6">
                {/* Response Style */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg shadow-slate-200/30">
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-purple-100 to-pink-100 flex items-center justify-center flex-shrink-0">
                      <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm sm:text-base text-slate-800">Response Style</h3>
                      <p className="text-xs sm:text-sm text-slate-500">How AI should respond</p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {responseStyles.map((style) => (
                      <button
                        key={style.id}
                        onClick={() => setAiSettings({ ...aiSettings, responseStyle: style.id })}
                        className={`w-full p-3 sm:p-4 rounded-xl text-left transition-all duration-300 flex items-center justify-between gap-2 touch-manipulation active:scale-[0.98] ${
                          aiSettings.responseStyle === style.id
                            ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10 border-2 border-purple-500/30"
                            : "bg-slate-50/50 border-2 border-transparent hover:bg-slate-100/50"
                        }`}
                      >
                        <div className="min-w-0">
                          <h4 className="font-medium text-xs sm:text-sm text-slate-800">{style.label}</h4>
                          <p className="text-[10px] sm:text-xs text-slate-500 truncate">{style.description}</p>
                        </div>
                        {aiSettings.responseStyle === style.id && (
                          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                            <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Creativity Slider */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg shadow-slate-200/30">
                  <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-orange-100 to-amber-100 flex items-center justify-center flex-shrink-0">
                      <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-sm sm:text-base text-slate-800">Creativity Level</h3>
                      <p className="text-xs sm:text-sm text-slate-500">Adjust AI creativity</p>
                    </div>
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-xs sm:text-sm font-semibold text-purple-600 flex-shrink-0">
                      {aiSettings.creativity}%
                    </span>
                  </div>
                  <div className="relative">
                    <div className="h-2.5 sm:h-3 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-300"
                        style={{ width: `${aiSettings.creativity}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={aiSettings.creativity}
                      onChange={(e) => setAiSettings({ ...aiSettings, creativity: parseInt(e.target.value) })}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer touch-manipulation"
                    />
                  </div>
                  <div className="flex justify-between mt-2 text-[10px] sm:text-xs text-slate-400">
                    <span>Precise</span>
                    <span>Creative</span>
                  </div>
                </div>

                {/* AI Features */}
                {[
                  {
                    key: "memory",
                    icon: Brain,
                    title: "Remember Context",
                    description: "AI remembers conversation",
                    gradient: "from-blue-100 to-cyan-100",
                    iconColor: "text-blue-600",
                  },
                  {
                    key: "suggestions",
                    icon: Zap,
                    title: "Smart Suggestions",
                    description: "Show follow-up suggestions",
                    gradient: "from-green-100 to-emerald-100",
                    iconColor: "text-green-600",
                  },
                  {
                    key: "voiceEnabled",
                    icon: aiSettings.voiceEnabled ? Volume2 : VolumeX,
                    title: "Voice Responses",
                    description: "Enable text-to-speech",
                    gradient: "from-purple-100 to-pink-100",
                    iconColor: "text-purple-600",
                  },
                ].map((item) => (
                  <div
                    key={item.key}
                    className="p-3 sm:p-4 rounded-2xl bg-white/60 backdrop-blur-sm border border-white/50 shadow-lg shadow-slate-200/30"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                        <div
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0`}
                        >
                          <item.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${item.iconColor}`} />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-medium text-xs sm:text-sm text-slate-800">{item.title}</h3>
                          <p className="text-[10px] sm:text-xs text-slate-500 truncate">{item.description}</p>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          setAiSettings({
                            ...aiSettings,
                            [item.key]: !aiSettings[item.key as keyof typeof aiSettings],
                          })
                        }
                        className={`relative w-12 h-6 sm:w-14 sm:h-7 rounded-full transition-all duration-300 flex-shrink-0 touch-manipulation ${
                          aiSettings[item.key as keyof typeof aiSettings]
                            ? "bg-gradient-to-r from-blue-500 to-purple-500"
                            : "bg-slate-200"
                        }`}
                      >
                        <div
                          className={`absolute top-0.5 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white shadow-md transition-all duration-300 flex items-center justify-center ${
                            aiSettings[item.key as keyof typeof aiSettings] ? "left-6 sm:left-7" : "left-0.5"
                          }`}
                        >
                          {aiSettings[item.key as keyof typeof aiSettings] && (
                            <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-purple-500" />
                          )}
                        </div>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 sm:p-6 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:pb-6 border-t border-slate-200/50 bg-white/50 flex-shrink-0">
            <button className="w-full py-3 sm:py-3.5 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white text-sm sm:text-base font-semibold shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 touch-manipulation">
              <Check className="w-4 h-4 sm:w-5 sm:h-5" />
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
