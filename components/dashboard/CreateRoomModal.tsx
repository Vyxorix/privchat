"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Copy, Check, Loader2, Users, Lock } from "lucide-react"
import { supabase } from "@/lib/supabase"

interface CreateRoomModalProps {
  open: boolean
  onClose: () => void
}

export function CreateRoomModal({ open, onClose }: CreateRoomModalProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [roomCode, setRoomCode] = useState<string | null>(null)
  const [roomType, setRoomType] = useState<"public" | "private">("public")
  const [copied, setCopied] = useState(false)
  const [step, setStep] = useState<"choose" | "created">("choose")

  const generateRoomCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()
  }

  const handleCreateRoom = async () => {
    setLoading(true)
    
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        alert("You must be logged in to create a room")
        setLoading(false)
        return
      }

      // Generate unique room code
      let code = generateRoomCode()
      
      // Check if code already exists (very unlikely but possible)
      let { data: existingRoom } = await supabase
        .from('rooms')
        .select('room_code')
        .eq('room_code', code)
        .single()
      
      // If code exists, generate a new one
      while (existingRoom) {
        code = generateRoomCode()
        const result = await supabase
          .from('rooms')
          .select('room_code')
          .eq('room_code', code)
          .single()
        existingRoom = result.data
      }

      // Create room in database
      const { data: room, error: roomError } = await supabase
        .from('rooms')
        .insert({
          room_code: code,
          creator_id: user.id,
          is_public: roomType === "public",
          max_participants: 5
        })
        .select()
        .single()

      if (roomError) {
        console.error('Error creating room:', roomError)
        alert('Failed to create room')
        setLoading(false)
        return
      }

      // Add creator as first participant
      const { error: participantError } = await supabase
        .from('room_participants')
        .insert({
          room_id: room.id,
          user_id: user.id
        })

      if (participantError) {
        console.error('Error adding participant:', participantError)
        // Don't return - room is created, just log the error
      }

      setRoomCode(code)
      setStep("created")
      setLoading(false)
    } catch (error) {
      console.error('Error:', error)
      alert('Something went wrong')
      setLoading(false)
    }
  }

  const handleCopyCode = () => {
    if (roomCode) {
      navigator.clipboard.writeText(roomCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleJoinRoom = () => {
    if (roomCode) {
      // Close modal and navigate
      handleClose()
      router.push(`/chat/${roomCode}`)
    }
  }

  const handleClose = () => {
    setRoomCode(null)
    setCopied(false)
    setStep("choose")
    setRoomType("public")
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Create Chat Room</DialogTitle>
          <DialogDescription>
            {step === "choose" 
              ? "Choose your room type and create a private space"
              : `Your ${roomType} room is ready! ${roomType === "public" ? "Share this code" : "Invite your friends"}`}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {step === "choose" ? (
            <>
              {/* Room Type Selection */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Room Type
                </label>
                
                <div 
                  onClick={() => setRoomType("public")}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    roomType === "public" 
                      ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-950/30" 
                      : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                      <Users className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                        Public Room
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Anyone with the 6-digit code can join (max 5 people)
                      </p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      roomType === "public" 
                        ? "border-indigo-500 bg-indigo-500" 
                        : "border-slate-300 dark:border-slate-600"
                    }`}>
                      {roomType === "public" && (
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      )}
                    </div>
                  </div>
                </div>

                <div 
                  onClick={() => setRoomType("private")}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    roomType === "private" 
                      ? "border-purple-500 bg-purple-50 dark:bg-purple-950/30" 
                      : "border-slate-200 dark:border-slate-700 hover:border-slate-300 dark:hover:border-slate-600"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                      <Lock className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 mb-1">
                        Private Room
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        Invite-only. Select specific friends to join
                      </p>
                    </div>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                      roomType === "private" 
                        ? "border-purple-500 bg-purple-500" 
                        : "border-slate-300 dark:border-slate-600"
                    }`}>
                      {roomType === "private" && (
                        <div className="w-2 h-2 rounded-full bg-white"></div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleCreateRoom}
                disabled={loading}
                className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-lg"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Creating room...
                  </>
                ) : (
                  `Create ${roomType === "public" ? "Public" : "Private"} Room`
                )}
              </Button>
            </>
          ) : (
            <>
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/50 dark:to-purple-950/50 rounded-xl p-6 text-center border-2 border-indigo-200 dark:border-indigo-800">
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">Room Code</p>
                <p className="text-5xl font-black tracking-wider bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                  {roomCode}
                </p>
                <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white dark:bg-slate-900 text-xs font-medium">
                  {roomType === "public" ? (
                    <>
                      <Users className="h-3 w-3 text-indigo-600 dark:text-indigo-400" />
                      <span className="text-slate-700 dark:text-slate-300">Public Room</span>
                    </>
                  ) : (
                    <>
                      <Lock className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                      <span className="text-slate-700 dark:text-slate-300">Private Room</span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={handleCopyCode}
                  variant="outline"
                  className="flex-1 h-11"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-4 w-4" />
                      Copy Code
                    </>
                  )}
                </Button>
                <Button
                  onClick={handleJoinRoom}
                  className="flex-1 h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                >
                  Join Room
                </Button>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 rounded-lg p-3">
                <p className="text-sm text-amber-800 dark:text-amber-200">
                  ⚠️ When you or anyone leaves, all messages will be permanently deleted.
                </p>
              </div>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}