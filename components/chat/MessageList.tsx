"use client"

import { useEffect, useRef } from "react"
import { Avatar } from "@/components/ui/avatar"

interface Message {
  id: string
  userId: string
  username: string
  text: string
  timestamp: Date
}

interface MessageListProps {
  messages: Message[]
  currentUserId: string
}

export function MessageList({ messages, currentUserId }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom when new message arrives
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="mx-auto w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <span className="text-3xl">💬</span>
          </div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
            No messages yet
          </h3>
          <p className="text-slate-600 dark:text-slate-400">
            Be the first to say something!
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((message) => {
        const isCurrentUser = message.userId === currentUserId
        
        return (
          <div
            key={message.id}
            className={`flex gap-3 ${isCurrentUser ? "flex-row-reverse" : "flex-row"} animate-in slide-in-from-bottom-2 duration-300`}
          >
            {/* Avatar */}
            {!isCurrentUser && (
              <Avatar className="h-8 w-8 bg-gradient-to-br from-purple-500 to-pink-500 flex-shrink-0">
                <div className="flex items-center justify-center w-full h-full text-white font-semibold text-sm">
                  {message.username[0].toUpperCase()}
                </div>
              </Avatar>
            )}

            {/* Message Bubble */}
            <div className={`flex flex-col ${isCurrentUser ? "items-end" : "items-start"} max-w-[70%]`}>
              {/* Username (only for others) */}
              {!isCurrentUser && (
                <span className="text-xs text-slate-600 dark:text-slate-400 mb-1 px-1">
                  @{message.username}
                </span>
              )}

              {/* Message Content */}
              <div
                className={`px-4 py-2.5 rounded-2xl ${
                  isCurrentUser
                    ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-br-sm"
                    : "bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700 rounded-bl-sm"
                }`}
              >
                <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">
                  {message.text}
                </p>
              </div>

              {/* Timestamp */}
              <span className="text-xs text-slate-500 dark:text-slate-500 mt-1 px-1">
                {formatTimestamp(message.timestamp)}
              </span>
            </div>

            {/* Avatar for current user */}
            {isCurrentUser && (
              <Avatar className="h-8 w-8 bg-gradient-to-br from-indigo-500 to-purple-500 flex-shrink-0">
                <div className="flex items-center justify-center w-full h-full text-white font-semibold text-sm">
                  {message.username[0].toUpperCase()}
                </div>
              </Avatar>
            )}
          </div>
        )
      })}
      <div ref={messagesEndRef} />
    </div>
  )
}

function formatTimestamp(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  
  // Less than 1 minute
  if (diff < 60000) {
    return "Just now"
  }
  
  // Less than 1 hour
  if (diff < 3600000) {
    const minutes = Math.floor(diff / 60000)
    return `${minutes}m ago`
  }
  
  // Less than 24 hours
  if (diff < 86400000) {
    const hours = Math.floor(diff / 3600000)
    return `${hours}h ago`
  }
  
  // Show time
  return date.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: true 
  })
}