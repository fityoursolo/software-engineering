import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Calendar, TrendingUp } from "lucide-react"

export default function AllResultsPage() {
  // Mock results history
  const resultsHistory = [
    {
      id: "1",
      title: "Business Math Fundamentals",
      date: "2024-01-15",
      score: 85,
      percentile: 78,
    },
    {
      id: "2",
      title: "Accounting Principles",
      date: "2024-01-10",
      score: 92,
      percentile: 88,
    },
    {
      id: "3",
      title: "Economics Basics",
      date: "2024-01-05",
      score: 78,
      percentile: 65,
    },
    {
      id: "4",
      title: "Business Management",
      date: "2023-12-28",
      score: 88,
      percentile: 82,
    },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header isAuthenticated={true} />

      <main className="flex-1 bg-muted/30">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Test Results History</h1>
            <p className="text-muted-foreground">View all your past exam results and track your progress</p>
          </div>

          <div className="space-y-4">
            {resultsHistory.map((result) => (
              <Card key={result.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-2 flex-1">
                      <h3 className="text-lg font-semibold">{result.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(result.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <TrendingUp className="h-4 w-4" />
                          <span>{result.percentile}th percentile</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div
                          className={`text-3xl font-bold ${result.score >= 80 ? "text-success" : result.score >= 60 ? "text-chart-3" : "text-destructive"}`}
                        >
                          {result.score}%
                        </div>
                        <p className="text-xs text-muted-foreground">Score</p>
                      </div>
                      <Button asChild>
                        <Link href={`/results/${result.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
