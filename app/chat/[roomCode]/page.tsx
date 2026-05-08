"use client"

import { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ChatInterface } from "@/components/chat/ChatInterface"
import { supabase } from "@/lib/supabase"
import { Loader2, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"

export default function ChatRoomPage() {
  const params = useParams()
  const router = useRouter()
  const roomCode = params.roomCode as string
  
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [needsCode, setNeedsCode] = useState(false)
  const [enteredCode, setEnteredCode] = useState("")
  const [room, setRoom] = useState<any>(null)
  const [user, setUser] = useState<any>(null)
  const [canAccess, setCanAccess] = useState(false)

  useEffect(() => {
    validateAccess()
  }, [])

  const validateAccess = async () => {
    try {
      // 1. Check if user is logged in
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      
      if (!currentUser) {
        router.push("/login")
        return
      }
      
      setUser(currentUser)

      // 2. Check if room exists
      const { data: roomData, error: roomError } = await supabase
        .from('rooms')
        .select('*')
        .eq('room_code', roomCode)
        .maybeSingle()

      if (roomError) {
        console.error('Room fetch error:', roomError)
        setError("Error loading room. Please try again.")
        setLoading(false)
        return
      }

      if (!roomData) {
        setError("Room not found. It may have been deleted.")
        setLoading(false)
        return
      }

      setRoom(roomData)

      // 3. Check if user is already a participant
      const { data: participants, error: participantError } = await supabase
        .from('room_participants')
        .select('*')
        .eq('room_id', roomData.id)
        .eq('user_id', currentUser.id)

      if (participantError) {
        console.error('Participant check error:', participantError)
      }

      const isParticipant = participants && participants.length > 0

      if (isParticipant) {
        // User is already in the room, grant access!
        setCanAccess(true)
        setLoading(false)
        return
      }

      // 4. User is NOT a participant yet
      if (roomData.is_public) {
        // Public room - ask for code confirmation
        setNeedsCode(true)
        setLoading(false)
      } else {
        // Private room - user needs invitation
        setError("This is a private room. You need an invitation to join.")
        setLoading(false)
      }

    } catch (err) {
      console.error('Error validating access:', err)
      setError("Something went wrong. Please try again.")
      setLoading(false)
    }
  }

  const handleJoinPublicRoom = async () => {
    if (enteredCode !== roomCode) {
      alert("Incorrect room code!")
      return
    }

    if (!room || !user) return

    try {
      // Check if room is full
      const { data: participants, error: countError } = await supabase
        .from('room_participants')
        .select('user_id')
        .eq('room_id', room.id)

      if (countError) {
        console.error('Error checking participants:', countError)
        alert("Failed to check room capacity")
        return
      }

      if (participants && participants.length >= room.max_participants) {
        setError("Room is full (5/5 participants)")
        setNeedsCode(false)
        return
      }

      // Add user to room participants
      const { error: insertError } = await supabase
        .from('room_participants')
        .insert({
          room_id: room.id,
          user_id: user.id
        })

      if (insertError) {
        console.error('Error joining room:', insertError)
        alert("Failed to join room. You might already be in this room.")
        return
      }

      // Success! Grant access
      setNeedsCode(false)
      setCanAccess(true)
    } catch (err) {
      console.error('Error:', err)
      alert("Something went wrong")
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-indigo-600 dark:text-indigo-400 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Validating access...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800 text-center">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-950 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="h-8 w-8 text-red-600 dark:text-red-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            Access Denied
          </h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            {error}
          </p>
          <Link href="/dashboard">
            <Button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700">
              Back to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  // Needs code verification (Public room)
  if (needsCode) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4">
        <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-200 dark:border-slate-800">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Loader2 className="h-8 w-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2">
              Verify Room Code
            </h2>
            <p className="text-slate-600 dark:text-slate-400">
              Enter the 6-digit code to join this public room
            </p>
          </div>

          <div className="space-y-4">
            <Input
              type="text"
              placeholder="000000"
              value={enteredCode}
              onChange={(e) => setEnteredCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="text-center text-3xl font-bold tracking-widest h-16"
              maxLength={6}
              autoFocus
            />
            
            <Button
              onClick={handleJoinPublicRoom}
              disabled={enteredCode.length !== 6}
              className="w-full h-12 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
            >
              Join Room
            </Button>

            <Link href="/dashboard">
              <Button variant="outline" className="w-full">
                Cancel
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  // All checks passed - show chat
  if (canAccess && room && user) {
    return <ChatInterface roomCode={roomCode} room={room} user={user} />
  }

  // Fallback
  return null
}