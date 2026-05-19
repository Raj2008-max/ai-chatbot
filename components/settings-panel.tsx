"use client"

import { useState } from "react"
import {
  X,
  Sun,
  Moon,
  Sparkles,
  Globe,

  Palette,

} from "lucide-react"

interface SettingsPanelProps {
  isOpen: boolean
  onClose: () => void
  isDarkMode: boolean
  setIsDarkMode: React.Dispatch<React.SetStateAction<boolean>>
  selectedLanguage: string
  setSelectedLanguage: React.Dispatch<React.SetStateAction<string>>
}

type TabType = "general"

export default function SettingsPanel({
  isOpen,
  onClose,
  isDarkMode,
  setIsDarkMode,
  selectedLanguage,
  setSelectedLanguage,
}: SettingsPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>("general")
 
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
   
  ]

  const responseStyles = [
    { id: "concise", label: "Concise", description: "Short, direct answers" },
    { id: "balanced", label: "Balanced", description: "Detailed but focused" },
    { id: "detailed", label: "Detailed", description: "Comprehensive explanations" },
  ]

  const languages = [
  "English",
  "Hindi",
  "Marathi",
  "Spanish",
  "French",
  "German",
  "Japanese",
  "Chinese",
]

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
                        onClick={() => setSelectedLanguage(lang)}
                        
                        className={`px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 touch-manipulation active:scale-95 ${
                          selectedLanguage === lang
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

          

            

               
          </div>

          
        </div>
      </div>
    </>
  )
}
