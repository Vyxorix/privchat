"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, AlertCircle } from "lucide-react"

interface JoinRoomModalProps {
  open: boolean
  onClose: () => void
}

export function JoinRoomModal({ open, onClose }: JoinRoomModalProps) {
  const router = useRouter()
  const [roomCode, setRoomCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleJoinRoom = async () => {
    if (roomCode.length !== 6) {
      setError("Room code must be 6 digits")
      return
    }

    if (!/^\d{6}$/.test(roomCode)) {
      setError("Room code must be numbers only")
      return
    }

    setLoading(true)
    setError("")

    // TODO: Validate room exists in database
    setTimeout(() => {
      // Simulate room validation
      const roomExists = Math.random() > 0.3 // 70% chance room exists
      
      if (roomExists) {
        router.push(`/chat/${roomCode}`)
      } else {
        setError("Room not found. Check the code and try again.")
        setLoading(false)
      }
    }, 1000)
  }

  const handleClose = () => {
    setRoomCode("")
    setError("")
    onClose()
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, "").slice(0, 6)
    setRoomCode(value)
    setError("")
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Join Chat Room</DialogTitle>
          <DialogDescription>
            Enter the 6-digit code shared by your friend
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Input
              type="text"
              placeholder="000000"
              value={roomCode}
              onChange={handleInputChange}
              className="text-center text-3xl font-bold tracking-widest h-16"
              maxLength={6}
              autoFocus
            />
            <p className="text-xs text-center text-slate-500">
              {roomCode.length}/6 digits
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900">
              <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <Button
            onClick={handleJoinRoom}
            disabled={loading || roomCode.length !== 6}
            className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-lg"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                Joining...
              </>
            ) : (
              "Join Room"
            )}
          </Button>

          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 rounded-lg p-3">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              💡 Tip: Room codes are case-sensitive and expire when the last person leaves.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}