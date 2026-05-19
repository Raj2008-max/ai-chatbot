"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import {
  Send,
  Sparkles,
  Copy,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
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
      messagesContainerRef.current.scrollTop =
        messagesContainerRef.current.scrollHeight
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

  const handleSend = async () => {
    if (!inputValue.trim()) return

    setShowWelcome(false)

    const userMessage = inputValue

    const newUserMessage: Message = {
      id: Date.now(),
      content: userMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, newUserMessage])

    if (!currentChatId) {
      const newChat: ChatHistory = {
        id: Date.now(),
        title: userMessage.slice(0, 30),
        preview: userMessage,
        date: "Today",
        saved: false,
        messages: [newUserMessage],
      }

      setChatHistory((prev) => [newChat, ...prev])
      setCurrentChatId(newChat.id)
    }

    setInputValue("")
    setIsTyping(true)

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
      })

      const data = await response.json()

      const aiResponse: Message = {
        id: Date.now() + 1,
        content: data.reply,
        sender: "ai",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiResponse])

      setChatHistory((prev) =>
        prev.map((chat) =>
          chat.id === currentChatId
            ? {
                ...chat,
                messages: [...chat.messages, aiResponse],
              }
            : chat
        )
      )
    } catch (error) {
      console.error(error)
    } finally {
      setIsTyping(false)
    }
  }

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
      className={`h-screen flex overflow-hidden ${
        isDarkMode
          ? "bg-slate-950 text-white"
          : "bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
      }`}
    >
      {/* Sidebar */}
      <aside
        className={`fixed lg:relative top-0 left-0 h-full w-[85vw] max-w-[320px] lg:w-80 z-50 transform transition-all duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-full bg-white border-r flex flex-col">
          <div className="p-4 border-b">
            <button
              onClick={() => {
                setMessages([])
                setCurrentChatId(null)
                setShowWelcome(true)
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white"
            >
              <Plus className="w-4 h-4" />
              New Chat
            </button>
          </div>

          <div className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full pl-10 pr-4 py-2 rounded-xl border"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-2">
            {filteredHistory.map((chat) => (
              <div
                key={chat.id}
                onClick={() => {
                  setMessages(chat.messages)
                  setCurrentChatId(chat.id)
                  setShowWelcome(false)
                }}
                className="p-3 rounded-xl bg-white hover:bg-slate-50 border cursor-pointer"
              >
                <div className="flex justify-between">
                  <h3 className="font-medium text-sm">{chat.title}</h3>

                  {chat.saved && (
                    <Bookmark className="w-4 h-4 text-purple-500 fill-purple-500" />
                  )}
                </div>

                <p className="text-xs text-slate-500 truncate">
                  {chat.preview}
                </p>

                <div className="flex gap-2 mt-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation()

                      setChatHistory((prev) =>
                        prev.map((item) =>
                          item.id === chat.id
                            ? { ...item, saved: !item.saved }
                            : item
                        )
                      )
                    }}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation()

                      setChatHistory((prev) =>
                        prev.filter((item) => item.id !== chat.id)
                      )
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="p-4 border-b bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>

            <Sparkles className="w-5 h-5 text-purple-500" />

            <h1 className="font-bold">AI Assistant</h1>
          </div>

          <button onClick={() => setSettingsOpen(true)}>
            <Settings className="w-5 h-5" />
          </button>
        </header>

        {/* Messages */}
        <main
          ref={messagesContainerRef}
          className="flex-1 overflow-y-auto p-4"
        >
          <div className="max-w-4xl mx-auto space-y-4">
            {showWelcome && messages.length === 0 && (
              <WelcomeScreen
                onSuggestionClick={handleSuggestionClick}
              />
            )}

            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.sender === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[75%] p-4 rounded-2xl ${
                    message.sender === "user"
                      ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white"
                      : "bg-white border"
                  }`}
                >
                  <p>{message.content}</p>

                  {message.sender === "ai" && (
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={() =>
                          navigator.clipboard.writeText(message.content)
                        }
                      >
                        <Copy className="w-4 h-4" />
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
                      >
                        <ThumbsUp
                          className={`w-4 h-4 ${
                            message.liked
                              ? "text-green-500"
                              : ""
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
                      >
                        <ThumbsDown
                          className={`w-4 h-4 ${
                            message.disliked
                              ? "text-red-500"
                              : ""
                          }`}
                        />
                      </button>

                      <button>
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="text-slate-500">
                AI is typing...
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </main>

        {/* Input */}
        <div className="p-4 border-t bg-white">
          <div className="max-w-4xl mx-auto flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask me anything..."
              className="flex-1 border rounded-2xl px-4 py-3"
            />

            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="px-4 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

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