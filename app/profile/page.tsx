"use client"

import type React from "react"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SubscriptionCard } from "@/components/subscription-card"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { User, CreditCard, Bell, Shield } from "lucide-react"
import { Spinner } from "@/components/spinner"

export default function ProfilePage() {
  const [isLoading, setIsLoading] = useState(false)

  // Mock user data
  const [userData, setUserData] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    subscriptionTier: "free",
    memberSince: "January 2024",
  })

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleProfileUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Profile updated:", userData)
    setIsLoading(false)
    alert("Profile updated successfully!")
  }

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault()

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match!")
      return
    }

    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log("Password changed")
    setIsLoading(false)
    setCurrentPassword("")
    setNewPassword("")
    setConfirmPassword("")
    alert("Password changed successfully!")
  }

  const handleUpgrade = () => {
    console.log("Upgrade to premium")
    alert("Redirecting to payment page...")
  }

  const handleCancelSubscription = () => {
    console.log("Cancel subscription")
    alert("Are you sure you want to cancel your subscription?")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={true} />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Account Settings</h1>
            <p className="text-muted-foreground">Manage your profile and subscription</p>
          </div>

          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList>
              <TabsTrigger value="profile">
                <User className="h-4 w-4 mr-2" />
                Profile
              </TabsTrigger>
              <TabsTrigger value="subscription">
                <CreditCard className="h-4 w-4 mr-2" />
                Subscription
              </TabsTrigger>
              <TabsTrigger value="security">
                <Shield className="h-4 w-4 mr-2" />
                Security
              </TabsTrigger>
              <TabsTrigger value="notifications">
                <Bell className="h-4 w-4 mr-2" />
                Notifications
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile">
              <Card>
                <CardHeader>
                  <CardTitle>Personal Information</CardTitle>
                  <CardDescription>Update your account details</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleProfileUpdate} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        value={userData.name}
                        onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        value={userData.email}
                        onChange={(e) => setUserData({ ...userData, email: e.target.value })}
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label>Member Since</Label>
                      <Input value={userData.memberSince} disabled />
                    </div>

                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Spinner size="sm" className="mr-2" />
                          Saving...
                        </>
                      ) : (
                        "Save Changes"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Subscription Tab */}
            <TabsContent value="subscription">
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Current Plan</CardTitle>
                    <CardDescription>Manage your subscription</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-2xl font-bold capitalize">{userData.subscriptionTier}</h3>
                          {userData.subscriptionTier === "premium" && (
                            <Badge variant="secondary" className="text-accent border-accent">
                              Premium
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {userData.subscriptionTier === "free"
                            ? "5 practice tests per month"
                            : "Unlimited practice tests with advanced analytics"}
                        </p>
                      </div>
                      {userData.subscriptionTier === "premium" && (
                        <Button variant="outline" onClick={handleCancelSubscription} className="bg-transparent">
                          Cancel Plan
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {userData.subscriptionTier === "free" && (
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Upgrade Your Plan</h3>
                    <div className="grid gap-6 md:grid-cols-2">
                      <SubscriptionCard
                        title="Free"
                        price="Free"
                        description="Perfect for getting started"
                        features={[
                          "5 practice tests per month",
                          "Basic performance tracking",
                          "Instant results and scoring",
                          "Community support",
                        ]}
                        buttonText="Current Plan"
                        onButtonClick={() => {}}
                      />

                      <SubscriptionCard
                        title="Premium"
                        price="$9.99"
                        description="For serious exam preparation"
                        features={[
                          "Unlimited practice tests",
                          "Advanced analytics dashboard",
                          "Detailed performance insights",
                          "Topic-wise breakdown",
                          "Score history and trends",
                          "Priority support",
                          "Downloadable reports",
                        ]}
                        isPopular
                        buttonText="Upgrade Now"
                        onButtonClick={handleUpgrade}
                      />
                    </div>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security">
              <Card>
                <CardHeader>
                  <CardTitle>Change Password</CardTitle>
                  <CardDescription>Update your password to keep your account secure</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handlePasswordChange} className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="current-password">Current Password</Label>
                      <Input
                        id="current-password"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                        required
                        disabled={isLoading}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="new-password">New Password</Label>
                      <Input
                        id="new-password"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                        minLength={8}
                        disabled={isLoading}
                      />
                      <p className="text-xs text-muted-foreground">Must be at least 8 characters long</p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirm-password">Confirm New Password</Label>
                      <Input
                        id="confirm-password"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        minLength={8}
                        disabled={isLoading}
                      />
                    </div>

                    <Button type="submit" disabled={isLoading}>
                      {isLoading ? (
                        <>
                          <Spinner size="sm" className="mr-2" />
                          Updating...
                        </>
                      ) : (
                        "Update Password"
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications">
              <Card>
                <CardHeader>
                  <CardTitle>Notification Preferences</CardTitle>
                  <CardDescription>Choose what updates you want to receive</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="email-notifications">Email Notifications</Label>
                        <p className="text-sm text-muted-foreground">Receive updates about your test results</p>
                      </div>
                      <input type="checkbox" id="email-notifications" defaultChecked className="rounded" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="weekly-summary">Weekly Summary</Label>
                        <p className="text-sm text-muted-foreground">Get a weekly report of your progress</p>
                      </div>
                      <input type="checkbox" id="weekly-summary" defaultChecked className="rounded" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="study-reminders">Study Reminders</Label>
                        <p className="text-sm text-muted-foreground">Reminders to keep your study streak going</p>
                      </div>
                      <input type="checkbox" id="study-reminders" className="rounded" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="new-exams">New Exam Alerts</Label>
                        <p className="text-sm text-muted-foreground">Get notified when new exams are added</p>
                      </div>
                      <input type="checkbox" id="new-exams" defaultChecked className="rounded" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label htmlFor="marketing">Marketing Emails</Label>
                        <p className="text-sm text-muted-foreground">Receive tips and promotional offers</p>
                      </div>
                      <input type="checkbox" id="marketing" className="rounded" />
                    </div>

                    <Button>Save Preferences</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}
