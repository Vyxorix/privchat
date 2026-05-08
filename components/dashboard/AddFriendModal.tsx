"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Loader2, UserPlus, CheckCircle, AlertCircle } from "lucide-react"

interface AddFriendModalProps {
  open: boolean
  onClose: () => void
}

export function AddFriendModal({ open, onClose }: AddFriendModalProps) {
  const [username, setUsername] = useState("")
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleAddFriend = async () => {
    if (!username.trim()) {
      setError("Please enter a username")
      return
    }

    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
      setError("Invalid username format")
      return
    }

    setLoading(true)
    setError("")
    setSuccess(false)

    // TODO: Search user in database and send friend request
    setTimeout(() => {
      // Simulate API call
      const userExists = Math.random() > 0.2 // 80% chance user exists
      
      if (userExists) {
        setSuccess(true)
        setLoading(false)
        setTimeout(() => {
          handleClose()
        }, 2000)
      } else {
        setError("User not found. Check the username and try again.")
        setLoading(false)
      }
    }, 1000)
  }

  const handleClose = () => {
    setUsername("")
    setError("")
    setSuccess(false)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">Add Friend</DialogTitle>
          <DialogDescription>
            Search by username to send a friend request
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {!success ? (
            <>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  Username
                </label>
                <Input
                  type="text"
                  placeholder="cooluser123"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value)
                    setError("")
                  }}
                  className="h-11"
                  autoFocus
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !loading) {
                      handleAddFriend()
                    }
                  }}
                />
                <p className="text-xs text-slate-500">
                  Enter the exact username (case-sensitive)
                </p>
              </div>

              {error && (
                <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900">
                  <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                  <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
                </div>
              )}

              <Button
                onClick={handleAddFriend}
                disabled={loading || !username.trim()}
                className="w-full h-11 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-2 h-4 w-4" />
                    Send Friend Request
                  </>
                )}
              </Button>
            </>
          ) : (
            <div className="text-center py-8">
              <div className="mx-auto w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center mb-4 animate-in zoom-in duration-300">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2">
                Friend Request Sent!
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                You'll be notified when @{username} accepts your request
              </p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}