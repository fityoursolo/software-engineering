"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { TrendingUp, Award, Clock, Target } from "lucide-react"

export default function AnalyticsPage() {
  // Mock analytics data
  const scoreHistory = [
    { date: "Week 1", score: 65 },
    { date: "Week 2", score: 72 },
    { date: "Week 3", score: 78 },
    { date: "Week 4", score: 75 },
    { date: "Week 5", score: 82 },
    { date: "Week 6", score: 85 },
  ]

  const subjectPerformance = [
    { subject: "Math", score: 85 },
    { subject: "Accounting", score: 92 },
    { subject: "Economics", score: 78 },
    { subject: "Management", score: 88 },
  ]

  const studyTime = [
    { day: "Mon", hours: 2 },
    { day: "Tue", hours: 3 },
    { day: "Wed", hours: 1.5 },
    { day: "Thu", hours: 4 },
    { day: "Fri", hours: 2.5 },
    { day: "Sat", hours: 5 },
    { day: "Sun", hours: 3 },
  ]

  const stats = {
    averageScore: 85,
    improvement: 20,
    totalTests: 12,
    studyStreak: 15,
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={true} />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Performance Analytics</h1>
              <p className="text-muted-foreground">Track your progress and identify areas for improvement</p>
            </div>
            <Badge variant="secondary" className="text-accent border-accent">
              Premium Feature
            </Badge>
          </div>

          {/* Key Metrics */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle>
                <Target className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.averageScore}%</div>
                <p className="text-xs text-success mt-1">+{stats.improvement}% from start</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Tests</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.totalTests}</div>
                <p className="text-xs text-muted-foreground mt-1">Completed this month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Study Streak</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stats.studyStreak} days</div>
                <p className="text-xs text-success mt-1">Keep it up!</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Study Time</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">21h</div>
                <p className="text-xs text-muted-foreground mt-1">This week</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <Tabs defaultValue="progress" className="space-y-6">
            <TabsList>
              <TabsTrigger value="progress">Score Progress</TabsTrigger>
              <TabsTrigger value="subjects">Subject Performance</TabsTrigger>
              <TabsTrigger value="time">Study Time</TabsTrigger>
            </TabsList>

            <TabsContent value="progress">
              <Card>
                <CardHeader>
                  <CardTitle>Score Trend Over Time</CardTitle>
                  <CardDescription>Your performance improvement across recent weeks</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={scoreHistory}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                        <XAxis dataKey="date" className="text-xs" />
                        <YAxis domain={[0, 100]} className="text-xs" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Line
                          type="monotone"
                          dataKey="score"
                          stroke="hsl(var(--accent))"
                          strokeWidth={3}
                          dot={{ fill: "hsl(var(--accent))", r: 6 }}
                          name="Score (%)"
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="subjects">
              <Card>
                <CardHeader>
                  <CardTitle>Performance by Subject</CardTitle>
                  <CardDescription>Compare your scores across different subjects</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={subjectPerformance}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                        <XAxis dataKey="subject" className="text-xs" />
                        <YAxis domain={[0, 100]} className="text-xs" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="score" fill="hsl(var(--accent))" radius={[8, 8, 0, 0]} name="Score (%)" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="time">
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Study Time</CardTitle>
                  <CardDescription>Hours spent studying each day this week</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={studyTime}>
                        <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                        <XAxis dataKey="day" className="text-xs" />
                        <YAxis className="text-xs" />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "8px",
                          }}
                        />
                        <Legend />
                        <Bar dataKey="hours" fill="hsl(var(--success))" radius={[8, 8, 0, 0]} name="Hours" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>

          {/* Insights */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Insights & Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex gap-4 p-4 rounded-lg bg-success/10 border border-success/20">
                  <TrendingUp className="h-5 w-5 text-success shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-success mb-1">Great Progress!</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Your scores have improved by 20% over the past 6 weeks. Keep up the consistent practice!
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-lg bg-accent/10 border border-accent/20">
                  <Target className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-accent mb-1">Focus Area</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Economics is your weakest subject at 78%. Consider taking more practice tests in this area.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 p-4 rounded-lg bg-chart-3/10 border border-chart-3/20">
                  <Clock className="h-5 w-5 text-chart-3 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-chart-3 mb-1">Study Consistency</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      You're on a 15-day study streak! Maintain this momentum to see continued improvement.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
