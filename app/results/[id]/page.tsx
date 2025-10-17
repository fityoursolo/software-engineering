import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import Link from "next/link"
import { Award, Clock, Target, TrendingUp, CheckCircle2, XCircle } from "lucide-react"

export default function ResultsPage({ params }: { params: { id: string } }) {
  // Mock results data
  const results = {
    examTitle: "Business Math Fundamentals",
    score: 85,
    totalQuestions: 50,
    correctAnswers: 42,
    incorrectAnswers: 5,
    unanswered: 3,
    timeTaken: "52 minutes",
    percentile: 78,
    passingScore: 60,
    topicBreakdown: [
      { topic: "Compound Interest", correct: 8, total: 10, percentage: 80 },
      { topic: "Financial Ratios", correct: 12, total: 15, percentage: 80 },
      { topic: "Break-even Analysis", correct: 10, total: 12, percentage: 83 },
      { topic: "Profit Margins", correct: 12, total: 13, percentage: 92 },
    ],
  }

  const isPassed = results.score >= results.passingScore

  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={true} />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          {/* Header Section */}
          <div className="mb-8 text-center">
            <div className="mb-4 inline-flex items-center justify-center">
              {isPassed ? (
                <div className="rounded-full bg-success/10 p-4">
                  <Award className="h-12 w-12 text-success" />
                </div>
              ) : (
                <div className="rounded-full bg-chart-3/10 p-4">
                  <Target className="h-12 w-12 text-chart-3" />
                </div>
              )}
            </div>
            <h1 className="text-3xl font-bold mb-2">{results.examTitle}</h1>
            <p className="text-lg text-muted-foreground">
              {isPassed ? "Congratulations! You passed the exam." : "Keep practicing to improve your score."}
            </p>
          </div>

          {/* Score Card */}
          <Card className="mb-8 border-2">
            <CardContent className="pt-6">
              <div className="text-center mb-6">
                <div className="text-6xl font-bold mb-2">{results.score}%</div>
                <p className="text-muted-foreground">Your Score</p>
              </div>
              <Progress value={results.score} className="h-3 mb-2" />
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>Passing: {results.passingScore}%</span>
                <span>Perfect: 100%</span>
              </div>
            </CardContent>
          </Card>

          {/* Stats Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Correct Answers</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">{results.correctAnswers}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round((results.correctAnswers / results.totalQuestions) * 100)}% of total
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Incorrect Answers</CardTitle>
                <XCircle className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">{results.incorrectAnswers}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round((results.incorrectAnswers / results.totalQuestions) * 100)}% of total
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Time Taken</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{results.timeTaken}</div>
                <p className="text-xs text-muted-foreground mt-1">Efficient pacing</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Percentile Rank</CardTitle>
                <TrendingUp className="h-4 w-4 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-accent">{results.percentile}th</div>
                <p className="text-xs text-muted-foreground mt-1">Better than {results.percentile}% of students</p>
              </CardContent>
            </Card>
          </div>

          {/* Topic Breakdown */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Performance by Topic</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {results.topicBreakdown.map((topic, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{topic.topic}</span>
                      <span className="text-muted-foreground">
                        {topic.correct}/{topic.total} ({topic.percentage}%)
                      </span>
                    </div>
                    <Progress value={topic.percentage} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/exams">Take Another Exam</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent">
              <Link href="/analytics">View Detailed Analytics</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent">
              <Link href="/dashboard">Back to Dashboard</Link>
            </Button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
