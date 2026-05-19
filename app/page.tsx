"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import {
  Send,
  Sparkles,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Mic,
  Plus,
  Menu,
  X,
  MessageSquare,
  Clock,
  Bookmark,
  Settings,
  ChevronRight,
  Search,
  Trash2,
  LogOut,
  User,
} from "lucide-react"
import SettingsPanel from "@/components/settings-panel"
import WelcomeScreen from "@/components/welcome-screen"

interface Message {
  id: number
  content: string
  sender: "user" | "ai"
  timestamp: Date
  liked?: boolean
  disliked?: boolean
}

interface ChatHistory {
  id: number
  title: string
  preview: string
  date: string
  saved: boolean
  messages: Message[]
}
export default function ChatScreen() {
  
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [selectedLanguage, setSelectedLanguage] = useState("English")
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isTyping, setIsTyping] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [activeTab, setActiveTab] = useState<"history" | "saved">("history")
  const [searchQuery, setSearchQuery] = useState("")
  const [showWelcome, setShowWelcome] = useState(true)
  const [chatHistory, setChatHistory] = useState<ChatHistory[]>([])
  const [currentChatId, setCurrentChatId] = useState<number | null>(null)
  


  const messagesEndRef = useRef<HTMLDivElement>(null)
  const messagesContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = useCallback(() => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight
    }
  }, [])

  useEffect(() => {
  if (messages.length > 0) {
    scrollToBottom()
  }
}, [messages, isTyping, scrollToBottom])

useEffect(() => {
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setSidebarOpen(false)
      setSettingsOpen(false)
    }
  }
  window.addEventListener("keydown", handleEscape)
  return () => window.removeEventListener("keydown", handleEscape)
}, [])

useEffect(() => {
  if (sidebarOpen || settingsOpen) {
    document.body.style.overflow = "hidden"
  } else {
    document.body.style.overflow = ""
  }
  return () => {
    document.body.style.overflow = ""
  }
}, [sidebarOpen, settingsOpen])


 const handleSend = async () => {
  if (!inputValue.trim()) return;

  setShowWelcome(false);

  const userMessage = inputValue;

  const newUserMessage = {
    id: Date.now(),
    content: userMessage,
    sender: "user" as const,
    timestamp: new Date(),
  };

  setMessages((prev) => [...prev, newUserMessage]);
  if (!currentChatId) {
  const newChat = {
    id: Date.now(),
    title: userMessage.slice(0, 30),
    preview: userMessage,
    date: "Today",
    saved: false,
    messages: [newUserMessage],
  };

  setChatHistory((prev) => [newChat, ...prev]);
  setCurrentChatId(newChat.id);
} else {
  setChatHistory((prev) =>
    prev.map((chat) =>
      chat.id === currentChatId
        ? {
            ...chat,
            messages: [...chat.messages, newUserMessage],
          }
        : chat
    )
  );
}

  setInputValue("");
  setIsTyping(true);

try {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
  message: userMessage,
  language: selectedLanguage,
}),
  });

  const data = await response.json();

  const aiResponse = {
    id: Date.now(),
    content: data.reply,
    sender: "ai" as const,
    timestamp: new Date(),
  };

  setMessages((prev) => [...prev, aiResponse]);

  // 🔥 ADD THIS (important fix)
  setChatHistory((prev) =>
    prev.map((chat) =>
      chat.id === currentChatId
        ? {
            ...chat,
            messages: [...chat.messages, aiResponse],
          }
        : chat
    )
  );

} catch (error) {
  console.error(error);
} finally {
  setIsTyping(false);
}

  if (window.innerWidth >= 768) {
    inputRef.current?.focus();
  }
};
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }


  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion)
    inputRef.current?.focus()
  }

  const filteredHistory = chatHistory.filter((chat) => {
  const matchesTab = activeTab === "saved" ? chat.saved : true

  const matchesSearch =
    chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.preview.toLowerCase().includes(searchQuery.toLowerCase())

  return matchesTab && matchesSearch
})

  return (
    
     <div
  className={`h-[100dvh] flex overflow-hidden transition-colors duration-500 ${
    isDarkMode
      ? "bg-slate-950 text-white"
      : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
  }`}
>
  {/* Sidebar Overlay */}
  <div
    className={`fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
      sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
    }`}
    onClick={() => setSidebarOpen(false)}
  />

      {/* Sidebar */}
      <aside
        className={`fixed lg:relative top-0 left-0 h-[100dvh] w-[85vw] max-w-[320px] lg:w-80 z-50 transform transition-all duration-500 ease-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-full bg-white/70 backdrop-blur-2xl border-r border-white/30 shadow-2xl shadow-blue-500/5 flex flex-col">
          {/* Sidebar Header */}
          <div className="p-3 sm:p-4 border-b border-slate-200/50 flex-shrink-0">
            <div className="flex items-center justify-between mb-3 sm:mb-4">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <span className="font-bold text-base sm:text-lg bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  AI Chat
                </span>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-xl hover:bg-slate-100/80 transition-colors lg:hidden active:scale-95"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {/* New Chat Button */}
            <button
  onClick={() => {
    setMessages([])
    setCurrentChatId(null)
    setShowWelcome(true)
  }}
  className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white font-medium shadow-lg shadow-purple-500/25 hover:shadow-xl hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 text-sm sm:text-base">
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
              New Chat
            </button>
          </div>

          {/* Search */}
          <div className="p-3 sm:p-4 flex-shrink-0">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/60 border border-slate-200/50 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500/30 transition-all"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="px-3 sm:px-4 flex gap-2 flex-shrink-0">
            <button
              onClick={() => setActiveTab("history")}
              className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeTab === "history"
                  ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-purple-600 shadow-sm"
                  : "text-slate-500 hover:bg-slate-100/50"
              }`}
            >
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              History
            </button>
            <button
              onClick={() => setActiveTab("saved")}
              className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeTab === "saved"
                  ? "bg-gradient-to-r from-blue-500/10 to-purple-500/10 text-purple-600 shadow-sm"
                  : "text-slate-500 hover:bg-slate-100/50"
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              Saved
            </button>
          </div>

          {/* Chat History List */}
          <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-2 overscroll-contain">
            {filteredHistory.map((chat) => (
              <div
                key={chat.id}
                 onClick={() => {
    setMessages(chat.messages)
    setCurrentChatId(chat.id)
    setShowWelcome(false)
  }}
                className="w-full group p-2.5 sm:p-3 rounded-2xl bg-white/40 hover:bg-white/70 border border-transparent hover:border-white/50 transition-all duration-300 text-left hover:shadow-lg hover:shadow-blue-500/5 active:scale-[0.98]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 flex-shrink-0" />
                      <h3 className="font-medium text-xs sm:text-sm text-slate-700 truncate">{chat.title}</h3>
                    </div>
                    <p className="text-[10px] sm:text-xs text-slate-400 mt-1 truncate pl-5 sm:pl-6">{chat.preview}</p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[9px] sm:text-[10px] text-slate-400">{chat.date}</span>
                    {chat.saved && <Bookmark className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-purple-500 fill-purple-500" />}
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-2 pl-5 sm:pl-6 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
  onClick={() => {
    setChatHistory((prev) =>
      prev.map((item) =>
        item.id === chat.id
          ? { ...item, saved: !item.saved }
          : item
      )
    )
  }}
  className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors touch-manipulation">
                    <Bookmark className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400" />
                  </button>
                  <button
  onClick={() => {
    setChatHistory((prev) =>
      prev.filter((item) => item.id !== chat.id)
    )
  }}
  className="p-1.5 rounded-lg hover:bg-red-50 transition-colors touch-manipulation">
                    <Trash2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-400 hover:text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Settings & Profile */}
          <div className="p-3 sm:p-4 border-t border-slate-200/50 space-y-2 flex-shrink-0">
            <button
              onClick={() => setSettingsOpen(true)}
              className="w-full flex items-center gap-2.5 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl hover:bg-white/60 transition-all duration-300 group active:scale-[0.98]"
            >
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-100 flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-colors">
                <Settings className="w-4 h-4 text-slate-500 group-hover:text-purple-600" />
              </div>
              <span className="flex-1 text-xs sm:text-sm font-medium text-slate-600 text-left">Settings</span>
              <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </button>

            
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Header */}
        <header className="sticky top-0 z-30 backdrop-blur-xl bg-white/70 border-b border-white/20 shadow-lg shadow-blue-500/5 flex-shrink-0">
          <div className="max-w-4xl mx-auto px-3 sm:px-4 py-3 sm:py-4 flex items-center justify-between">
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Mobile Menu Button */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-2 rounded-xl hover:bg-slate-100/80 transition-colors lg:hidden active:scale-95 touch-manipulation"
              >
                <Menu className="w-5 h-5 text-slate-600" />
              </button>
              <div className="relative lg:hidden">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                </div>
                <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-green-400 rounded-full border-2 border-white" />
              </div>
              <div>
                <h1 className="text-base sm:text-lg md:text-xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
                  AI Assistant
                </h1>
                <p className="text-[10px] sm:text-xs text-slate-500">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 sm:p-3 rounded-xl bg-white/50 backdrop-blur-sm border border-white/30 hover:bg-white/80 transition-all duration-300 shadow-sm lg:hidden active:scale-95 touch-manipulation"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600" />
            </button>
          </div>
        </header>

        {/* Chat Messages */}
        <main
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 sm:py-6 scroll-smooth overscroll-contain"
        >
          <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
            {/* Welcome Screen */}
            {showWelcome && messages.length === 0 && <WelcomeScreen onSuggestionClick={handleSuggestionClick} />}

            {/* Messages */}
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[90%] sm:max-w-[85%] md:max-w-[75%] lg:max-w-[70%] ${
                    message.sender === "user"
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-3xl rounded-br-lg shadow-lg shadow-blue-500/25"
                      : "bg-white/70 backdrop-blur-xl border border-white/40 text-slate-700 rounded-3xl rounded-bl-lg shadow-xl shadow-slate-200/50"
                  } p-3 sm:p-4 md:p-5`}
                >
                  {message.sender === "ai" && (
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                        <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                      </div>
                      <span className="text-[10px] sm:text-xs font-semibold text-slate-500">AI Assistant</span>
                    </div>
                  )}
                  <p className="text-sm sm:text-base leading-relaxed">{message.content}</p>

                  {/* AI Action Buttons */}
                  {message.sender === "ai" && (
                    <div className="flex items-center gap-1 sm:gap-2 mt-3 sm:mt-4 pt-2 sm:pt-3 border-t border-slate-200/50">
                      <button
  onClick={() => navigator.clipboard.writeText(message.content)}
  className="p-1.5 sm:p-2 rounded-xl hover:bg-slate-100/80 transition-colors group touch-manipulation active:scale-95">
                        <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 group-hover:text-blue-500" />
                      </button>
                      <button
  onClick={() => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === message.id
          ? {
              ...msg,
              liked: !msg.liked,
              disliked: false,
            }
          : msg
      )
    )
  }}
  className="p-1.5 sm:p-2 rounded-xl hover:bg-slate-100/80 transition-colors group touch-manipulation active:scale-95">
                        <ThumbsUp
  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
    message.liked
      ? "text-green-500 fill-green-500"
      : "text-slate-400 group-hover:text-green-500"
  }`}
/>
                      </button>
                      <button
  onClick={() => {
    setMessages((prev) =>
      prev.map((msg) =>
        msg.id === message.id
          ? {
              ...msg,
              disliked: !msg.disliked,
              liked: false,
            }
          : msg
      )
    )
  }}
  className="p-1.5 sm:p-2 rounded-xl hover:bg-slate-100/80 transition-colors group touch-manipulation active:scale-95">
                        <ThumbsDown
  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
    message.disliked
      ? "text-red-500 fill-red-500"
      : "text-slate-400 group-hover:text-red-500"
  }`}
/>
                      </button>
                      <button
  onClick={async () => {
    const lastUserMessage = [...messages]
      .reverse()
      .find((msg) => msg.sender === "user")

    if (!lastUserMessage) return

    setIsTyping(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: lastUserMessage.content,
        }),
      })

      const data = await response.json()

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          content: data.reply,
          sender: "ai",
          timestamp: new Date(),
        },
      ])
    } catch (error) {
      console.error(error)
    }

    setIsTyping(false)
  }}
  className="p-1.5 sm:p-2 rounded-xl hover:bg-slate-100/80 transition-colors group touch-manipulation active:scale-95">
                        <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 group-hover:text-purple-500" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/70 backdrop-blur-xl border border-white/40 rounded-3xl rounded-bl-lg p-3 sm:p-4 shadow-xl">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white" />
                    </div>
                    <div className="flex gap-1">
                      <span
                        className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "150ms" }}
                      />
                      <span
                        className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-slate-400 rounded-full animate-bounce"
                        style={{ animationDelay: "300ms" }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} className="h-1" />
          </div>
        </main>

        {/* Input Bar */}
        <div className="sticky bottom-0 z-30 p-3 sm:p-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:pb-[calc(1rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-white/95 via-white/90 to-transparent backdrop-blur-xl flex-shrink-0">
          <div className="max-w-4xl mx-auto">
            <div className="relative group">
              {/* RGB Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-50 group-hover:opacity-75 blur-lg transition-all duration-500 animate-pulse" />
              <div
                className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-2xl opacity-75 group-focus-within:opacity-100 transition-all duration-300"
                style={{ animation: "rgbRotate 3s linear infinite" }}
              />

              {/* Input Container */}
              <div className="relative flex items-center gap-1 sm:gap-2 bg-white rounded-2xl p-1.5 sm:p-2 shadow-2xl">
                <button className="p-2 sm:p-3 rounded-xl hover:bg-slate-100 transition-colors touch-manipulation active:scale-95 flex-shrink-0">
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5 text-slate-500" />
                </button>

                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyPress}
                  placeholder="Ask me anything..."
                  className="flex-1 min-w-0 bg-transparent text-slate-700 placeholder:text-slate-400 focus:outline-none text-sm sm:text-base py-2"
                />

              
                <button
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="p-2 sm:p-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40 hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 touch-manipulation active:scale-95 flex-shrink-0"
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>

            <p className="text-center text-[10px] sm:text-xs text-slate-400 mt-2 sm:mt-3">
              AI may occasionally generate incorrect information
            </p>
          </div>
        </div>
      </div>

      {/* RGB Animation Keyframes */}
      <style jsx global>{`
        @keyframes rgbRotate {
          0%,
          100% {
            filter: hue-rotate(0deg);
          }
          50% {
            filter: hue-rotate(30deg);
          }
        }

        /* Smooth scrolling for all scrollable areas */
        * {
          -webkit-overflow-scrolling: touch;
        }

        /* Hide scrollbar for cleaner look on mobile */
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Settings Panel */}
      <SettingsPanel
  isOpen={settingsOpen}
  onClose={() => setSettingsOpen(false)}
  isDarkMode={isDarkMode}
  setIsDarkMode={setIsDarkMode}
  selectedLanguage={selectedLanguage}
  setSelectedLanguage={setSelectedLanguage}
/>
    </div>
  )
}
