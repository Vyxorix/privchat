"use client"

import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { MessageCircle, MoreVertical } from "lucide-react"

interface Friend {
  id: string
  username: string
  online: boolean
}

interface FriendsListProps {
  friends: Friend[]
}

export function FriendsList({ friends }: FriendsListProps) {
  if (friends.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mb-4">
          <MessageCircle className="h-8 w-8 text-slate-400" />
        </div>
        <p className="text-slate-600 dark:text-slate-400 mb-2">No friends yet</p>
        <p className="text-sm text-slate-500">Add friends to start chatting!</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {friends.map((friend) => (
        <div
          key={friend.id}
          className="flex items-center justify-between p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
        >
          <div className="flex items-center gap-3">
            <div className="relative">
              <Avatar className="h-10 w-10 bg-gradient-to-br from-indigo-500 to-purple-500">
                <div className="flex items-center justify-center w-full h-full text-white font-semibold">
                  {friend.username[0].toUpperCase()}
                </div>
              </Avatar>
              {friend.online && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
              )}
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-slate-100">
                @{friend.username}
              </p>
              <p className="text-xs text-slate-500">
                {friend.online ? "Online" : "Offline"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MessageCircle className="h-4 w-4 mr-2" />
              Invite
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}