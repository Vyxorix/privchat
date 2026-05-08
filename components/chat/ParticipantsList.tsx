"use client"

import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

interface Participant {
  id: string
  username: string
  online: boolean
}

interface ParticipantsListProps {
  participants: Participant[]
  onClose: () => void
}

export function ParticipantsList({ participants, onClose }: ParticipantsListProps) {
  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-slate-100">
            Participants
          </h3>
          <p className="text-xs text-slate-500">
            {participants.length} / 5 in room
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="md:hidden"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Participants List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {participants.map((participant) => (
          <div
            key={participant.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="relative">
              <Avatar className="h-10 w-10 bg-gradient-to-br from-indigo-500 to-purple-500">
                <div className="flex items-center justify-center w-full h-full text-white font-semibold">
                  {participant.username[0].toUpperCase()}
                </div>
              </Avatar>
              {participant.online && (
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm text-slate-900 dark:text-slate-100 truncate">
                @{participant.username}
              </p>
              <p className="text-xs text-slate-500">
                {participant.online ? "Active now" : "Offline"}
              </p>
            </div>
          </div>
        ))}

        {/* Empty slots */}
        {participants.length < 5 && (
          <div className="space-y-2 pt-2">
            <p className="text-xs text-slate-500 font-medium px-1">
              Available slots
            </p>
            {Array.from({ length: 5 - participants.length }).map((_, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-lg border-2 border-dashed border-slate-200 dark:border-slate-700"
              >
                <div className="h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  <span className="text-slate-400 text-xl">+</span>
                </div>
                <p className="text-sm text-slate-400">Empty slot</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-indigo-50 dark:bg-indigo-950/30">
        <p className="text-xs text-indigo-800 dark:text-indigo-200">
          💡 Invite friends by sharing the room code above
        </p>
      </div>
    </div>
  )
}