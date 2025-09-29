"use client"

import { useState, useRef, useEffect } from "react"
import ReactMarkdown from "react-markdown"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Send, Bot, User, Sparkles, Mic, Paperclip, BarChart3, Globe, Waves, Copy, ThumbsUp, ThumbsDown, Minimize2, Maximize2 } from "lucide-react"

interface Message {
  id: string
  type: "user" | "bot"
  content: string
  timestamp: number
  suggestions?: string[]
  charts?: { type: string; data: any }[]
}

interface ChatInterfaceProps {
  onFloatQuery?: (query: string) => void
  className?: string
  minimized?: boolean
  onToggleMinimize?: () => void
}

const sampleQueries = [
  "Show me temperature anomalies in the Pacific Ocean",
  "Which floats have the most recent salinity data?", 
  "Analyze current patterns near the equator",
  "Find unusual temperature spikes this week",
  "Generate a report on ocean temperature trends",
  "Compare salinity levels: Atlantic vs Pacific",
]

const quickActions = [
  { icon: BarChart3, label: "Temperature Analysis", query: "Analyze temperature trends and identify any anomalies in the current data", color: "from-orange-500 to-red-500" },
  { icon: Waves, label: "Ocean Currents", query: "Show me unusual current patterns and movements detected recently", color: "from-blue-500 to-cyan-500" },
  { icon: Globe, label: "Global Overview", query: "Give me a comprehensive summary of global ocean conditions right now", color: "from-green-500 to-emerald-500" },
]

const botResponses = [
  {
    content: "I've detected 3 temperature anomalies in the Indian Ocean region. The Bay of Bengal shows a 1.2°C increase above seasonal average.",
    suggestions: ["Show detailed analysis", "View affected floats", "Export data"],
    charts: [{ type: "temperature-heatmap", data: {} }]
  },
  {
    content: "Found 247 floats with data from the last 24 hours. The most active regions are the Arabian Sea (89 floats) and Bay of Bengal (72 floats).",
    suggestions: ["View on map", "Filter by region", "Show data quality"],
  },
  {
    content: "Salinity analysis near the equator shows interesting mixing patterns. I've identified 2 distinct water masses with different characteristics.",
    suggestions: ["Deep dive analysis", "Compare with historical", "Generate report"],
    charts: [{ type: "salinity-profile", data: {} }]
  },
]

export function ChatInterface({ onFloatQuery, className = "", minimized = false, onToggleMinimize }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "bot", 
      content: "👋 Hello! I'm your AI Ocean Assistant. I can help you analyze ocean data, understand temperature patterns, track salinity changes, and explore float measurements. What would you like to explore today?",
      timestamp: Date.now() - 30000,
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isExpanded, setIsExpanded] = useState(false)
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: Date.now(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Trigger float query if callback provided
    onFloatQuery?.(inputValue)
    
    try {
      // Prepare chat history for the model
      const history = messages.map((m) => ({
        role: m.type === "bot" ? "assistant" : "user",
        content: m.content,
      }))

      const botMessageId = (Date.now() + 1).toString()
      setStreamingMessageId(botMessageId)

      // Add empty bot message for streaming
      const emptyBotMessage: Message = {
        id: botMessageId,
        type: "bot",
        content: "",
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, emptyBotMessage])
      
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...history, { role: "user", content: userMessage.content }],
          system:
            "You are FloatChat, an AI assistant that helps analyze global ocean, float, temperature, and salinity data. Be concise, cite assumptions, and suggest next actions.",
          model: "models/gemini-2.5-flash",
          temperature: 0.6,
          stream: true,
        }),
      })

      if (!res.ok) {
        throw new Error(`Chat API error: ${res.status}`)
      }

      // Handle streaming response
      if (res.headers.get('content-type')?.includes('text/event-stream')) {
        const reader = res.body?.getReader()
        const decoder = new TextDecoder()
        let accumulatedText = ""

        if (reader) {
          while (true) {
            const { done, value } = await reader.read()
            
            if (done) break
            
            const chunk = decoder.decode(value, { stream: true })
            const lines = chunk.split('\n')
            
            for (const line of lines) {
              if (line.startsWith('data: ')) {
                try {
                  const jsonStr = line.slice(6)
                  if (jsonStr.trim()) {
                    const data = JSON.parse(jsonStr)
                    if (data.text) {
                      accumulatedText += data.text
                      // Update the streaming message
                      setMessages((prev) => 
                        prev.map((msg) => 
                          msg.id === botMessageId 
                            ? { ...msg, content: accumulatedText }
                            : msg
                        )
                      )
                    }
                  }
                } catch (e) {
                  // Skip malformed JSON
                }
              }
            }
          }
        }
      } else {
        // Fallback to non-streaming response
        const data = await res.json()
        const botText: string = data?.text || "(No response)"
        
        setMessages((prev) => 
          prev.map((msg) => 
            msg.id === botMessageId 
              ? { ...msg, content: botText }
              : msg
          )
        )
      }
    } catch (err) {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: `There was an error contacting the AI service. ${String((err as Error)?.message || err)}`,
        timestamp: Date.now(),
      }
      setMessages((prev) => [...prev, botMessage])
    } finally {
      setIsTyping(false)
      setStreamingMessageId(null)
    }
  }

  const handleSampleQuery = (query: string) => {
    setInputValue(query)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (inputRef.current && !minimized) {
      inputRef.current.focus()
    }
  }, [minimized])

  if (minimized) {
    return (
      <div className={`fixed bottom-6 right-6 ${className}`}>
        <Button
          onClick={onToggleMinimize}
          className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 shadow-lg hover:shadow-xl transition-all duration-300 border-2 border-cyan-300/30"
        >
          <Bot className="w-6 h-6 text-white" />
        </Button>
        {isTyping && (
          <div className="absolute -top-2 -left-2 w-4 h-4 bg-green-500 rounded-full animate-pulse border-2 border-white" />
        )}
      </div>
    )
  }

  return (
    <Card className={`flex flex-col h-full bg-[#0d1729]/95 backdrop-blur-xl border-cyan-900/30 shadow-2xl ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-cyan-900/30 bg-gradient-to-r from-[#0d1729] to-[#1e293b]/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-slate-100 font-semibold text-lg">AI Ocean Assistant</h3>
            <p className="text-cyan-400 text-xs">Powered by Google's ADK</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-2 py-1 bg-green-500/20 rounded-full">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            <span className="text-green-400 text-xs font-medium">Online</span>
          </div>
          {onToggleMinimize && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onToggleMinimize}
              className="text-slate-400 hover:text-white hover:bg-slate-700/50"
            >
              <Minimize2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>

      <CardContent className="flex-1 flex flex-col p-0 overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-cyan-600/30 scrollbar-track-transparent">
          {messages.map((message) => (
            <div key={message.id} className={`flex gap-3 ${message.type === "user" ? "justify-end" : "justify-start"}`}>
              {message.type === "bot" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Bot className="w-4 h-4 text-white" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                  message.type === "user" 
                    ? "bg-gradient-to-br from-cyan-600 to-blue-600 text-white shadow-lg" 
                    : "bg-slate-800/50 text-slate-100 border border-slate-700/50 shadow-lg backdrop-blur-sm"
                }`}
              >
                <div className="text-sm leading-relaxed prose prose-sm max-w-none prose-invert prose-headings:text-slate-100 prose-strong:text-white prose-em:text-slate-200 prose-code:text-cyan-300 prose-code:bg-slate-900/50 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-pre:bg-slate-900/80 prose-pre:border prose-pre:border-slate-700">
                  <ReactMarkdown>
                    {message.content}
                  </ReactMarkdown>
                  {/* Show cursor for streaming message */}
                  {streamingMessageId === message.id && (
                    <span className="inline-block w-2 h-5 bg-cyan-400 ml-1 animate-pulse" />
                  )}
                </div>
                
                <div className="flex items-center justify-between mt-2">
                  <p className={`text-xs ${message.type === "user" ? "text-cyan-100" : "text-slate-500"}`}>
                    {formatTime(message.timestamp)}
                  </p>
                  {message.type === "bot" && message.content && (
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => copyToClipboard(message.content)}
                        className="h-6 px-2 text-slate-500 hover:text-slate-300 hover:bg-slate-700/50"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-slate-500 hover:text-green-400 hover:bg-slate-700/50"
                      >
                        <ThumbsUp className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-6 px-2 text-slate-500 hover:text-red-400 hover:bg-slate-700/50"
                      >
                        <ThumbsDown className="w-3 h-3" />
                      </Button>
                    </div>
                  )}
                </div>
              </div>
              {message.type === "user" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <User className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          ))}

          {isTyping && !streamingMessageId && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div className="bg-slate-800/50 rounded-2xl px-4 py-3 border border-slate-700/50 shadow-lg backdrop-blur-sm">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0.1s" }} />
                  <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: "0.2s" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Actions */}
        {messages.length === 1 && (
          <div className="px-4 pb-4">
            <div className="space-y-3 p-3 bg-gradient-to-br from-slate-800/30 to-slate-900/30 rounded-lg border border-cyan-900/30 backdrop-blur-sm">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <h3 className="font-medium text-slate-100 text-sm">Quick Actions</h3>
              </div>
              <p className="text-xs text-slate-400">
                Get started with these ocean data tasks:
              </p>
              
              <div className="grid gap-2">
                {quickActions.map((action, index) => (
                  <button
                    key={index}
                    onClick={() => handleSampleQuery(action.query)}
                    className="group flex items-center gap-2 p-2 bg-slate-800/50 hover:bg-slate-700/50 rounded-md border border-slate-700/50 hover:border-cyan-500/30 transition-all text-left"
                  >
                    <div className={`w-7 h-7 rounded-md bg-gradient-to-br ${action.color} flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                      <action.icon className="w-3.5 h-3.5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-slate-100 group-hover:text-cyan-300 transition-colors text-sm">{action.label}</p>
                      <p className="text-xs text-slate-400 group-hover:text-slate-300 transition-colors truncate">{action.query.substring(0, 40)}...</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Sample Queries */}
        {messages.length > 1 && (
          <div className="px-4 pb-2">
            <div className="space-y-2">
              <p className="text-xs text-slate-500 font-medium">Suggested questions:</p>
              <div className="flex flex-wrap gap-2">
                {sampleQueries.slice(0, 3).map((query, index) => (
                  <button
                    key={index}
                    onClick={() => handleSampleQuery(query)}
                    className="text-xs bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-cyan-200 px-3 py-1.5 rounded-full border border-cyan-500/20 hover:border-cyan-500/40 transition-all"
                  >
                    {query}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Input Section */}
        <div className="p-4 border-t border-cyan-900/30 bg-gradient-to-r from-[#0d1729] to-[#1e293b]/80">
          <div className="flex items-end gap-3">
            <div className="flex-1 relative">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && !e.shiftKey && handleSendMessage()}
                placeholder="Ask me about ocean data, temperature patterns, or analysis..."
                disabled={isTyping}
                className="w-full px-4 py-3 text-sm bg-slate-800/50 border border-slate-700/50 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all resize-none backdrop-blur-sm"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button variant="ghost" size="sm" className="p-1 h-auto text-slate-500 hover:text-slate-300">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="sm" className="p-1 h-auto text-slate-500 hover:text-slate-300">
                  <Mic className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              className="px-4 py-3 bg-gradient-to-br from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="flex items-center justify-between mt-2 text-xs text-slate-500">
            <span>Powered by Google's ADK</span>
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full ${isTyping ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`} />
              <span>{isTyping ? 'Thinking...' : 'Ready'}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
