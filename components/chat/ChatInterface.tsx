"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { MessageCircle, LogOut, Users, AlertCircle } from "lucide-react"
import Link from "next/link"
import { MessageList } from "./MessageList"
import { MessageInput } from "./MessageInput"
import { ParticipantsList } from "./ParticipantsList"

interface Message {
  id: string
  userId: string
  username: string
  text: string
  timestamp: Date
}

interface Participant {
  id: string
  username: string
  online: boolean
}

interface ChatInterfaceProps {
  roomCode: string
  room: any
  user: any
}

export function ChatInterface({ roomCode, room, user }: ChatInterfaceProps) {
  // Rest of the code stays the same...

  // Mock current user
  const currentUser = {
    id: "1",
    username: "cooluser123"
  }

  // Add some mock messages for demo
  useEffect(() => {
    const mockMessages: Message[] = [
      {
        id: "1",
        userId: "2",
        username: "alice_wonder",
        text: "Hey! Welcome to the room 🎉",
        timestamp: new Date(Date.now() - 60000)
      },
      {
        id: "2",
        userId: "1",
        username: "cooluser123",
        text: "Thanks! This is so cool!",
        timestamp: new Date(Date.now() - 30000)
      },
    ]
    setMessages(mockMessages)
  }, [])

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      userId: currentUser.id,
      username: currentUser.username,
      text,
      timestamp: new Date()
    }
    setMessages(prev => [...prev, newMessage])

    // TODO: Send via Socket.io to all participants
  }

  const handleLeaveRoom = () => {
    setShowLeaveWarning(true)
  }

  const confirmLeave = () => {
    // TODO: Disconnect from Socket.io, delete room if last person
    router.push("/dashboard")
  }

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="flex-shrink-0 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <div className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <MessageCircle className="h-5 w-5 text-indigo-600 dark:text-indigo-400" />
                <span className="font-bold text-sm hidden sm:inline bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                  EphemeraChat
                </span>
              </div>
            </Link>
            <div className="h-6 w-px bg-slate-300 dark:bg-slate-700"></div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1.5 rounded-lg bg-indigo-100 dark:bg-indigo-950 font-mono font-bold text-indigo-700 dark:text-indigo-300">
                {roomCode}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowParticipants(!showParticipants)}
                className="gap-2"
              >
                <Users className="h-4 w-4" />
                <span className="hidden sm:inline">{participants.length}/5</span>
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button
              variant="outline"
              size="sm"
              onClick={handleLeaveRoom}
              className="text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Leave
            </Button>
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Messages */}
        <div className="flex-1 flex flex-col">
          <MessageList messages={messages} currentUserId={currentUser.id} />
          <MessageInput onSend={handleSendMessage} />
        </div>

        {/* Participants Sidebar (Mobile: Overlay, Desktop: Side panel) */}
        {showParticipants && (
          <>
            {/* Mobile backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
              onClick={() => setShowParticipants(false)}
            />
            {/* Sidebar */}
            <div className="fixed right-0 top-16 bottom-0 w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 z-50 md:relative md:top-0 animate-in slide-in-from-right duration-300">
              <ParticipantsList 
                participants={participants} 
                onClose={() => setShowParticipants(false)} 
              />
            </div>
          </>
        )}
      </div>

      {/* Leave Warning Dialog */}
      {showLeaveWarning && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200 dark:border-slate-800 animate-in zoom-in duration-200">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-950 rounded-full flex items-center justify-center flex-shrink-0">
                <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                  Leave Room?
                </h3>
                <p className="text-slate-600 dark:text-slate-400">
                  When you leave, <strong>all messages will be permanently deleted</strong> and cannot be recovered. Are you sure?
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setShowLeaveWarning(false)}
                className="flex-1"
              >
                Stay
              </Button>
              <Button
                onClick={confirmLeave}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white"
              >
                Leave Room
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}