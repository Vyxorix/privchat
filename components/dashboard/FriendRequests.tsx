"use client"

import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Check, X, UserPlus } from "lucide-react"

interface FriendRequest {
  id: string
  username: string
  timestamp: string
}

interface FriendRequestsProps {
  requests: FriendRequest[]
  onAccept: (id: string) => void
  onReject: (id: string) => void
}

export function FriendRequests({ requests, onAccept, onReject }: FriendRequestsProps) {
  if (requests.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="mx-auto w-12 h-12 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-3">
          <UserPlus className="h-6 w-6 text-slate-400" />
        </div>
        <p className="text-sm text-slate-500">No pending requests</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {requests.map((request) => (
        <div
          key={request.id}
          className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
        >
          <div className="flex items-center gap-2 mb-3">
            <Avatar className="h-8 w-8 bg-gradient-to-br from-purple-500 to-pink-500">
              <div className="flex items-center justify-center w-full h-full text-white font-semibold text-sm">
                {request.username[0].toUpperCase()}
              </div>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">
                @{request.username}
              </p>
              <p className="text-xs text-slate-500">{request.timestamp}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              onClick={() => onAccept(request.id)}
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 h-8"
            >
              <Check className="h-3.5 w-3.5 mr-1" />
              Accept
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => onReject(request.id)}
              className="flex-1 h-8"
            >
              <X className="h-3.5 w-3.5 mr-1" />
              Reject
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}