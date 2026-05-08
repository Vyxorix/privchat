"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ThemeToggle } from "@/components/theme-toggle"
import { MessageCircle, UserPlus, LogOut, Plus, Hash, Loader2 } from "lucide-react"
import Link from "next/link"
import { supabase } from "@/lib/supabase"

// Components (we'll keep the imports for now)
import { CreateRoomModal } from "@/components/dashboard/CreateRoomModal"
import { JoinRoomModal } from "@/components/dashboard/JoinRoomModal"
import { AddFriendModal } from "@/components/dashboard/AddFriendModal"
import { FriendsList } from "@/components/dashboard/FriendsList"
import { FriendRequests } from "@/components/dashboard/FriendRequests"

export default function DashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const [profile, setProfile] = useState<any>(null)
  const [createRoomOpen, setCreateRoomOpen] = useState(false)
  const [joinRoomOpen, setJoinRoomOpen] = useState(false)
  const [addFriendOpen, setAddFriendOpen] = useState(false)

  // Mock friends data (we'll replace with real data later)
  const [friends, setFriends] = useState([
    { id: "1", username: "alice_wonder", online: true },
    { id: "2", username: "bob_builder", online: false },
    { id: "3", username: "charlie_chocolate", online: true },
  ])

  // Mock friend requests
  const [friendRequests, setFriendRequests] = useState([
    { id: "1", username: "dave_dev", timestamp: "2 hours ago" },
    { id: "2", username: "eve_hacker", timestamp: "1 day ago" },
  ])

  // Check authentication on mount
  useEffect(() => {
    checkUser()
  }, [])

  const checkUser = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession()
      
      if (!session) {
        // Not logged in, redirect to login
        router.push("/login")
        return
      }

      setUser(session.user)

      // Get user profile
      const { data: profileData } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single()

      setProfile(profileData)
      setLoading(false)
    } catch (error) {
      console.error('Error checking user:', error)
      router.push("/login")
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
  }

  // Show loading spinner while checking auth
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-indigo-600 dark:text-indigo-400 mx-auto mb-4" />
          <p className="text-slate-600 dark:text-slate-400">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/70 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center gap-2">
              <MessageCircle className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
              <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                EphemeraChat
              </span>
            </Link>
            <div className="flex items-center gap-4">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-sm">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  @{profile?.username || "user"}
                </span>
              </div>
              <ThemeToggle />
              <Button variant="ghost" size="icon" onClick={handleLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-24 pb-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Welcome Section */}
          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 to-slate-700 dark:from-slate-100 dark:to-slate-300 bg-clip-text text-transparent">
                Welcome back, 
              </span>
              <span className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                {" " + (profile?.username || "user")}!
              </span>
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-lg">
              Create a room or join your friends for a private chat
            </p>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150">
            <Card 
              className="group cursor-pointer hover:shadow-xl hover:shadow-indigo-500/20 transition-all duration-300 hover:-translate-y-1 border-2 hover:border-indigo-300 dark:hover:border-indigo-700"
              onClick={() => setCreateRoomOpen(true)}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Plus className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Create Room</CardTitle>
                <CardDescription className="text-base">
                  Start a new private chat and get a 6-digit code to share
                </CardDescription>
              </CardHeader>
            </Card>

            <Card 
              className="group cursor-pointer hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1 border-2 hover:border-purple-300 dark:hover:border-purple-700"
              onClick={() => setJoinRoomOpen(true)}
            >
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Hash className="h-6 w-6 text-white" />
                </div>
                <CardTitle className="text-2xl">Join Room</CardTitle>
                <CardDescription className="text-base">
                  Enter a 6-digit code to join an existing chat room
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Friends Section */}
          <div className="grid lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
            {/* Friends List */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl">Friends ({friends.length})</CardTitle>
                      <CardDescription>Your trusted connections</CardDescription>
                    </div>
                    <Button 
                      onClick={() => setAddFriendOpen(true)}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                    >
                      <UserPlus className="h-4 w-4 mr-2" />
                      Add Friend
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <FriendsList friends={friends} />
                </CardContent>
              </Card>
            </div>

            {/* Friend Requests */}
            <div>
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="text-xl">Friend Requests</CardTitle>
                  <CardDescription>
                    {friendRequests.length > 0 
                      ? `${friendRequests.length} pending` 
                      : "No pending requests"}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <FriendRequests 
                    requests={friendRequests}
                    onAccept={(id) => {
                      // TODO: Implement accept logic
                      setFriendRequests(prev => prev.filter(r => r.id !== id))
                    }}
                    onReject={(id) => {
                      // TODO: Implement reject logic
                      setFriendRequests(prev => prev.filter(r => r.id !== id))
                    }}
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      <CreateRoomModal open={createRoomOpen} onClose={() => setCreateRoomOpen(false)} />
      <JoinRoomModal open={joinRoomOpen} onClose={() => setJoinRoomOpen(false)} />
      <AddFriendModal open={addFriendOpen} onClose={() => setAddFriendOpen(false)} />
    </div>
  )
}